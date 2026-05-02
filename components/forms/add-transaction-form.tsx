'use client';

import {useState} from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {Textarea} from '@/components/ui/textarea';
import {mockAccounts} from '@/lib/mock-data';
import {Plus, Trash2} from 'lucide-react';

interface TransactionEntry {
    id: string;
    account_id: string;
    debit: string;
    credit: string;
}

interface AddTransactionFormProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: {
        date: string;
        reference_number: string;
        narration: string;
        entries: TransactionEntry[];
    }) => void;
}

export function AddTransactionForm({open, onOpenChange, onSubmit}: AddTransactionFormProps) {
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        reference_number: '',
        narration: '',
    });

    const [entries, setEntries] = useState<TransactionEntry[]>([
        {id: '1', account_id: '', debit: '', credit: ''},
        {id: '2', account_id: '', debit: '', credit: ''},
    ]);

    const [errors, setErrors] = useState<Record<string, string>>({});

    const addEntry = () => {
        setEntries([
            ...entries,
            {id: Date.now().toString(), account_id: '', debit: '', credit: ''},
        ]);
    };

    const removeEntry = (id: string) => {
        if (entries.length > 2) {
            setEntries(entries.filter((e) => e.id !== id));
        }
    };

    const updateEntry = (id: string, field: keyof TransactionEntry, value: string) => {
        setEntries(
            entries.map((e) => {
                if (e.id === id) {
                    // If entering debit, clear credit and vice versa
                    if (field === 'debit' && value) {
                        return {...e, debit: value, credit: ''};
                    }
                    if (field === 'credit' && value) {
                        return {...e, credit: value, debit: ''};
                    }
                    return {...e, [field]: value};
                }
                return e;
            })
        );
    };

    const totalDebit = entries.reduce((sum, e) => sum + (parseFloat(e.debit) || 0), 0);
    const totalCredit = entries.reduce((sum, e) => sum + (parseFloat(e.credit) || 0), 0);
    const isBalanced = totalDebit === totalCredit && totalDebit > 0;

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.date) newErrors.date = 'Date is required';
        if (!formData.narration.trim()) newErrors.narration = 'Description is required';
        if (!isBalanced) newErrors.balance = 'Debits and credits must be equal';

        const hasEmptyAccount = entries.some((e) => !e.account_id);
        if (hasEmptyAccount) newErrors.entries = 'All entries must have an account';

        const hasNoAmount = entries.some((e) => !e.debit && !e.credit);
        if (hasNoAmount) newErrors.amounts = 'All entries must have a debit or credit amount';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onSubmit({
                ...formData,
                entries,
            });
            resetForm();
            onOpenChange(false);
        }
    };

    const resetForm = () => {
        setFormData({
            date: new Date().toISOString().split('T')[0],
            reference_number: '',
            narration: '',
        });
        setEntries([
            {id: '1', account_id: '', debit: '', credit: ''},
            {id: '2', account_id: '', debit: '', credit: ''},
        ]);
        setErrors({});
    };

    const formatCurrency = (amount: number) => {
        return `Rs ${amount.toLocaleString('en-NP', {minimumFractionDigits: 2})}`;
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>New Journal Entry</DialogTitle>
                    <DialogDescription>
                        Create a new double-entry transaction
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="date">Date *</Label>
                            <Input
                                id="date"
                                type="date"
                                value={formData.date}
                                onChange={(e) => setFormData({...formData, date: e.target.value})}
                                className={errors.date ? 'border-red-500' : ''}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="reference">Reference Number</Label>
                            <Input
                                id="reference"
                                placeholder="Auto-generated"
                                value={formData.reference_number}
                                onChange={(e) => setFormData({...formData, reference_number: e.target.value})}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Status</Label>
                            <div
                                className="flex h-10 items-center rounded-md border border-border bg-secondary/50 px-3 text-sm">
                                Draft
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="narration">Description / Narration *</Label>
                        <Textarea
                            id="narration"
                            placeholder="Enter transaction description"
                            value={formData.narration}
                            onChange={(e) => setFormData({...formData, narration: e.target.value})}
                            className={errors.narration ? 'border-red-500' : ''}
                            rows={2}
                        />
                        {errors.narration && <p className="text-xs text-red-500">{errors.narration}</p>}
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <Label>Journal Entries</Label>
                            <Button type="button" variant="outline" size="sm" onClick={addEntry} className="gap-1">
                                <Plus className="h-4 w-4"/>
                                Add Line
                            </Button>
                        </div>

                        <div className="rounded-lg border border-border">
                            <table className="w-full table-fixed">
                                <thead>
                                <tr className="border-b border-border bg-secondary/50">
                                    <th className="whitespace-nowrap px-3 py-2 text-left text-sm font-medium w-[55%]">Account</th>
                                    <th className="whitespace-nowrap px-3 py-2 text-right text-sm font-medium w-[20%]">Debit (Rs)</th>
                                    <th className="whitespace-nowrap px-3 py-2 text-right text-sm font-medium w-[20%]">Credit (Rs)</th>
                                    <th className="w-[5%]"></th>
                                </tr>
                                </thead>
                                <tbody>
                                {entries.map((entry, index) => (
                                    <tr key={entry.id} className="border-b border-border last:border-0">
                                        <td className="px-3 py-2">
                                            <Select
                                                value={entry.account_id}
                                                onValueChange={(v) => updateEntry(entry.id, 'account_id', v)}
                                            >
                                                <SelectTrigger className="w-full">
                                                    <SelectValue placeholder="Select account"/>
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {mockAccounts.map((account) => (
                                                        <SelectItem key={account.id} value={account.id.toString()}>
                                                            {account.code} - {account.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </td>
                                        <td className="px-3 py-2">
                                            <Input
                                                type="number"
                                                step="0.01"
                                                min="0"
                                                placeholder="0.00"
                                                value={entry.debit}
                                                onChange={(e) => updateEntry(entry.id, 'debit', e.target.value)}
                                                className="text-right font-mono"
                                            />
                                        </td>
                                        <td className="px-3 py-2">
                                            <Input
                                                type="number"
                                                step="0.01"
                                                min="0"
                                                placeholder="0.00"
                                                value={entry.credit}
                                                onChange={(e) => updateEntry(entry.id, 'credit', e.target.value)}
                                                className="text-right font-mono"
                                            />
                                        </td>
                                        <td className="px-2">
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-muted-foreground hover:text-red-500"
                                                onClick={() => removeEntry(entry.id)}
                                                disabled={entries.length <= 2}
                                            >
                                                <Trash2 className="h-4 w-4"/>
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                                <tr className="bg-secondary/50 font-medium">
                                    <td className="px-3 py-2 text-right">Total</td>
                                    <td className="px-3 py-2 text-right font-mono">{formatCurrency(totalDebit)}</td>
                                    <td className="px-3 py-2 text-right font-mono">{formatCurrency(totalCredit)}</td>
                                    <td></td>
                                </tr>
                                </tbody>
                            </table>
                        </div>

                        {!isBalanced && totalDebit + totalCredit > 0 && (
                            <p className="text-sm text-red-500">
                                Difference: {formatCurrency(Math.abs(totalDebit - totalCredit))}
                                ({totalDebit > totalCredit ? 'Dr' : 'Cr'} is higher)
                            </p>
                        )}
                        {errors.balance && <p className="text-xs text-red-500">{errors.balance}</p>}
                        {errors.entries && <p className="text-xs text-red-500">{errors.entries}</p>}
                        {errors.amounts && <p className="text-xs text-red-500">{errors.amounts}</p>}
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="outline">
                            Save as Draft
                        </Button>
                        <Button type="submit" disabled={!isBalanced}>
                            Save & Post
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}