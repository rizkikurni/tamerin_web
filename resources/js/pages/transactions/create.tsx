import { Head } from '@inertiajs/react';
import { ArrowLeft, ReceiptText } from 'lucide-react';

import { store } from '@/actions/App/Http/Controllers/TransactionController';
import TransactionForm from '@/components/transactions/transaction-form';
import { ButtonLink } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { index } from '@/routes/transactions';
import type {
    SelectOption,
    TransactionAccountOption,
    TransactionCategoryOption,
} from '@/types';

type CreateTransactionProps = {
    transactionTypes: SelectOption[];
    accounts: TransactionAccountOption[];
    categories: TransactionCategoryOption[];
    idempotencyKey: string;
    defaultDate: string;
};

export default function CreateTransaction({
    transactionTypes,
    accounts,
    categories,
    idempotencyKey,
    defaultDate,
}: CreateTransactionProps) {
    return (
        <AppLayout
            title="Catat Transaksi"
            description="Tambahkan pemasukan, pengeluaran, atau transfer antar akun."
            breadcrumbs={[
                { label: 'Keuangan' },
                { label: 'Transaksi', href: index.url() },
                { label: 'Tambah' },
            ]}
            currentPath={index.url()}
        >
            <Head title="Catat Transaksi" />

            <div className="grid w-full gap-4">
                <div>
                    <ButtonLink
                        href={index.url()}
                        variant="outline"
                        size="sm"
                        className="rounded-full px-3.5 shadow-[var(--control-shadow)]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Kembali ke Transaksi</span>
                    </ButtonLink>
                </div>

                <Card variant="navbar">
                    <CardHeader>
                        <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                                <ReceiptText className="h-5 w-5" />
                            </div>
                            <div>
                                <h1 className="text-base font-medium text-foreground">
                                    Informasi transaksi
                                </h1>
                                <p className="mt-1 text-sm font-light text-muted-foreground">
                                    Nominal dan akun yang tersimpan bersifat
                                    tetap, namun tanggal transaksi masih dapat
                                    disesuaikan.
                                </p>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <TransactionForm
                            form={store.form()}
                            transactionTypes={transactionTypes}
                            accounts={accounts}
                            categories={categories}
                            idempotencyKey={idempotencyKey}
                            defaultDate={defaultDate}
                            cancelUrl={index.url()}
                        />
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
