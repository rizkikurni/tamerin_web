<?php

namespace App\Actions\Transactions;

use App\Actions\Audit\RecordAuditEvent;
use App\Enums\TransactionStatus;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class UpdateTransactionDate
{
    public function __construct(private RecordAuditEvent $recordAuditEvent) {}

    public function handle(
        Transaction $transaction,
        User $actor,
        string $transactedOn,
        string $requestId,
    ): Transaction {
        return DB::transaction(function () use ($transaction, $actor, $transactedOn, $requestId): Transaction {
            $lockedTransaction = Transaction::query()
                ->whereKey($transaction->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($lockedTransaction->status === TransactionStatus::Voided) {
                throw ValidationException::withMessages([
                    'transacted_on' => 'Tanggal transaksi yang sudah dibatalkan tidak dapat diubah.',
                ]);
            }

            if ($lockedTransaction->obligationSettlement()->exists()) {
                throw ValidationException::withMessages([
                    'transacted_on' => 'Tanggal transaksi pelunasan utang/piutang tidak dapat diubah langsung.',
                ]);
            }

            $oldDate = $lockedTransaction->transacted_on->toDateString();

            if ($oldDate === $transactedOn) {
                return $lockedTransaction;
            }

            $lockedTransaction->update([
                'transacted_on' => $transactedOn,
            ]);

            /** @var User $owner */
            $owner = $lockedTransaction->user()->firstOrFail();

            $this->recordAuditEvent->handle(
                owner: $owner,
                actor: $actor,
                auditable: $lockedTransaction,
                action: 'transaction.date_updated',
                oldValues: [
                    'transacted_on' => $oldDate,
                ],
                newValues: [
                    'transacted_on' => $lockedTransaction->transacted_on->toDateString(),
                ],
                requestId: $requestId,
            );

            return $lockedTransaction->refresh();
        });
    }
}
