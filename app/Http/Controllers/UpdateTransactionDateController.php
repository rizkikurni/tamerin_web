<?php

namespace App\Http\Controllers;

use App\Actions\Transactions\UpdateTransactionDate;
use App\Http\Requests\UpdateTransactionDateRequest;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Http\RedirectResponse;

class UpdateTransactionDateController extends Controller
{
    public function __invoke(
        UpdateTransactionDateRequest $request,
        Transaction $transaction,
        UpdateTransactionDate $action,
    ): RedirectResponse {
        /** @var User $actor */
        $actor = $request->user();

        $action->handle(
            transaction: $transaction,
            actor: $actor,
            transactedOn: $request->transactedOn(),
            requestId: $request->requestId(),
        );

        return to_route('transactions.show', $transaction)
            ->with('status', 'transaction-date-updated');
    }
}
