import { Form } from '@inertiajs/react';
import { CalendarDays, Save, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import Button from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { updateDate } from '@/routes/transactions';

type EditTransactionDateDialogProps = {
    open: boolean;
    transactionId: string;
    currentDate: string;
    onClose: () => void;
};

function getDaysAgoIso(daysAgo: number): string {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function EditTransactionDateModal({
    transactionId,
    currentDate,
    onClose,
}: Omit<EditTransactionDateDialogProps, 'open'>) {
    const [selectedDate, setSelectedDate] = useState(currentDate);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    const shortcuts = [
        { label: 'Hari ini', value: getDaysAgoIso(0) },
        { label: 'Kemarin', value: getDaysAgoIso(1) },
        { label: '2 hari lalu', value: getDaysAgoIso(2) },
        { label: '3 hari lalu', value: getDaysAgoIso(3) },
        { label: '1 minggu lalu', value: getDaysAgoIso(7) },
    ];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-[var(--scrim)] p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.currentTarget === event.target) {
                    onClose();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="edit-transaction-date-title"
                className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto overscroll-contain rounded-[22px] border border-[var(--glass-border-strong)] bg-surface p-5 shadow-[var(--popup-shadow)]"
            >
                <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                        <CalendarDays className="h-5 w-5" />
                    </div>
                    <button
                        type="button"
                        aria-label="Tutup dialog"
                        onClick={onClose}
                        className="rounded-full p-2 text-muted-foreground transition hover:bg-surface-muted hover:text-foreground"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <h2
                    id="edit-transaction-date-title"
                    className="mt-4 text-lg font-medium text-foreground"
                >
                    Ubah tanggal transaksi
                </h2>
                <p className="mt-1.5 text-sm leading-6 font-light text-muted-foreground">
                    Sesuaikan tanggal pencatatan tanpa mengubah nominal, akun,
                    maupun saldo akhir Anda.
                </p>

                <Form
                    {...updateDate.form.patch(transactionId)}
                    onSuccess={onClose}
                    className="mt-5 grid gap-4"
                >
                    {({ errors, processing }) => (
                        <>
                            <div className="grid gap-2">
                                <span className="text-xs font-medium text-foreground-secondary">
                                    Pintasan tanggal cepat
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {shortcuts.map((shortcut) => (
                                        <button
                                            key={shortcut.label}
                                            type="button"
                                            onClick={() =>
                                                setSelectedDate(shortcut.value)
                                            }
                                            className={cn(
                                                'rounded-full border px-3 py-1 text-xs font-normal transition-colors',
                                                selectedDate === shortcut.value
                                                    ? 'border-primary bg-primary-soft font-medium text-primary'
                                                    : 'border-border bg-surface-muted/60 text-muted-foreground hover:border-primary/40 hover:text-foreground',
                                            )}
                                        >
                                            {shortcut.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <label className="grid gap-2 text-xs font-medium text-foreground-secondary">
                                <span>Tanggal transaksi</span>
                                <input
                                    name="transacted_on"
                                    type="date"
                                    required
                                    value={selectedDate}
                                    onChange={(event) =>
                                        setSelectedDate(event.target.value)
                                    }
                                    className="h-11 w-full rounded-[14px] border border-[var(--control-border)] bg-[var(--control-background)] px-3.5 py-2 text-sm font-normal text-foreground shadow-[var(--control-shadow)] outline-none focus:border-primary/60 focus:bg-surface-muted focus:ring-2 focus:ring-primary/15"
                                />
                                {errors.transacted_on && (
                                    <span className="text-xs font-normal text-danger">
                                        {errors.transacted_on}
                                    </span>
                                )}
                            </label>

                            <div className="flex justify-end gap-2 border-t border-border pt-4">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    disabled={processing}
                                    onClick={onClose}
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    size="sm"
                                    loading={processing}
                                    className="rounded-full px-5"
                                >
                                    <Save className="h-4 w-4" />
                                    Simpan Tanggal
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </div>
    );
}

export default function EditTransactionDateDialog({
    open,
    transactionId,
    currentDate,
    onClose,
}: EditTransactionDateDialogProps) {
    if (!open) {
        return null;
    }

    return (
        <EditTransactionDateModal
            key={`${transactionId}-${currentDate}`}
            transactionId={transactionId}
            currentDate={currentDate}
            onClose={onClose}
        />
    );
}
