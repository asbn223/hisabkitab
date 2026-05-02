'use client';

import {useState} from 'react';
import {AppLayout} from '@/components/layout/app-layout';
import {PageHeader} from '@/components/ui/page-header';
import {DataTable} from '@/components/ui/data-table';
import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {Card, CardContent} from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {AddTransactionForm} from '@/components/forms/add-transaction-form';
import {mockTransactions, mockAccounts} from '@/lib/mock-data';
import type {Transaction, TransactionStatus} from '@/lib/types';
import {Eye, Check, X, FileText, Calendar, Plus} from 'lucide-react';

const statusColors: Record<TransactionStatus, string> = {
    draft: 'bg-amber-100 text-amber-700',
    posted: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
};

const statusLabels: Record<TransactionStatus, string> = {
    draft: 'Draft',
    posted: 'Posted',
    cancelled: 'Cancelled',
};

const formatCurrency = (amount: string) => {
    return `Rs ${parseFloat(amount).toLocaleString('en-NP', {minimumFractionDigits: 2})}`;
};

export default function TransactionsPage() {
    const [statusFilter, setStatusFilter] = useState<TransactionStatus | 'all'>('all');
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [transactions, setTransactions] = useState(mockTransactions);

    const handleAddTransaction = (data: {
        date: string;
        reference_number: string;
        narration: string;
        entries: { account_id: string; debit: string; credit: string }[]
    }) => {
        const totalDebit = data.entries.reduce((sum, e) => sum + (parseFloat(e.debit) || 0), 0);
        const totalCredit = data.entries.reduce((sum, e) => sum + (parseFloat(e.credit) || 0), 0);

        const newTransaction: Transaction = {
            is_vat_applicable: false,
            vat_amount: "",
            id: transactions.length + 1,
            date: data.date,
            bs_date: '2081-01-15',
            reference_number: data.reference_number || `JV-${String(transactions.length + 1).padStart(4, '0')}`,
            narration: data.narration,
            total_debit: totalDebit.toFixed(2),
            total_credit: totalCredit.toFixed(2),
            status: 'draft',
            entries: data.entries.map((e, i) => ({
                id: i + 1,
                transaction_id: transactions.length + 1,
                account_id: parseInt(e.account_id),
                debit: e.debit || '0.00',
                credit: e.credit || '0.00',
                description: "",
                created_at: new Date().toISOString(),
            })),
            created_by: 1,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };
        setTransactions([newTransaction, ...transactions]);
    };

    const filteredTransactions = statusFilter === 'all'
        ? transactions
        : transactions.filter((t) => t.status === statusFilter);

    const columns = [
        {
            key: 'reference_number',
            header: 'Reference',
            render: (txn: Transaction) => (
                <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground"/>
                    <span className="font-mono font-medium">{txn.reference_number}</span>
                </div>
            ),
        },
        {
            key: 'date',
            header: 'Date',
            render: (txn: Transaction) => (
                <div>
                    <p className="font-medium">{txn.date}</p>
                    <p className="text-xs text-muted-foreground">{txn.bs_date} BS</p>
                </div>
            ),
        },
        {
            key: 'narration',
            header: 'Description',
            className: 'max-w-xs',
            render: (txn: Transaction) => (
                <p className="truncate">{txn.narration}</p>
            ),
        },
        {
            key: 'total_debit',
            header: 'Debit',
            className: 'text-right font-mono',
            render: (txn: Transaction) => formatCurrency(txn.total_debit),
        },
        {
            key: 'total_credit',
            header: 'Credit',
            className: 'text-right font-mono',
            render: (txn: Transaction) => formatCurrency(txn.total_credit),
        },
        {
            key: 'status',
            header: 'Status',
            render: (txn: Transaction) => (
                <Badge className={statusColors[txn.status]}>
                    {statusLabels[txn.status]}
                </Badge>
            ),
        },
        {
            key: 'actions',
            header: '',
            className: 'w-24',
            render: (txn: Transaction) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTransaction(txn);
                        }}
                    >
                        <Eye className="h-4 w-4"/>
                    </Button>
                    {txn.status === 'draft' && (
                        <>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600">
                                <Check className="h-4 w-4"/>
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600">
                                <X className="h-4 w-4"/>
                            </Button>
                        </>
                    )}
                </div>
            ),
        },
    ];

    // Summary stats
    const stats = {
        total: transactions.length,
        draft: transactions.filter((t) => t.status === 'draft').length,
        posted: transactions.filter((t) => t.status === 'posted').length,
        totalAmount: transactions
            .filter((t) => t.status === 'posted')
            .reduce((sum, t) => sum + parseFloat(t.total_debit), 0),
    };

    return (
        <AppLayout>
            <div className="space-y-6">
                <PageHeader
                    title="Journal Vouchers"
                    description="Manage double-entry accounting transactions"
                />
                <Button onClick={() => setShowAddForm(true)} className="gap-2">
                    <Plus className="h-4 w-4"/>
                    New Transaction
                </Button>

                {/* Summary Cards */}
                <div className="grid grid-cols-4 gap-4">
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <p className="text-sm font-medium text-muted-foreground">Total Transactions</p>
                            <p className="mt-1 text-2xl font-bold">{stats.total}</p>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <p className="text-sm font-medium text-muted-foreground">Draft</p>
                            <p className="mt-1 text-2xl font-bold text-amber-600">{stats.draft}</p>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <p className="text-sm font-medium text-muted-foreground">Posted</p>
                            <p className="mt-1 text-2xl font-bold text-green-600">{stats.posted}</p>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <p className="text-sm font-medium text-muted-foreground">Posted Amount</p>
                            <p className="mt-1 text-2xl font-bold">{formatCurrency(stats.totalAmount.toString())}</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters and Table */}
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <Select
                            value={statusFilter}
                            onValueChange={(v) => setStatusFilter(v as TransactionStatus | 'all')}
                        >
                            <SelectTrigger className="w-40">
                                <SelectValue placeholder="Status"/>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="draft">Draft</SelectItem>
                                <SelectItem value="posted">Posted</SelectItem>
                                <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <DataTable
                        data={filteredTransactions}
                        columns={columns}
                        searchPlaceholder="Search by reference or description..."
                        searchKeys={['reference_number', 'narration']}
                        pageSize={10}
                    />
                </div>

                {/* Transaction Detail Modal */}
                <Dialog open={!!selectedTransaction} onOpenChange={() => setSelectedTransaction(null)}>
                    <DialogContent className="max-w-2xl">
                        {selectedTransaction && (
                            <>
                                <DialogHeader>
                                    <DialogTitle className="flex items-center gap-2">
                                        <FileText className="h-5 w-5"/>
                                        {selectedTransaction.reference_number}
                                    </DialogTitle>
                                    <DialogDescription className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4"/>
                        {selectedTransaction.date} ({selectedTransaction.bs_date} BS)
                    </span>
                                        <Badge className={statusColors[selectedTransaction.status]}>
                                            {statusLabels[selectedTransaction.status]}
                                        </Badge>
                                    </DialogDescription>
                                </DialogHeader>

                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Narration</p>
                                        <p className="mt-1">{selectedTransaction.narration}</p>
                                    </div>

                                    <div>
                                        <p className="mb-2 text-sm font-medium text-muted-foreground">Entries</p>
                                        <div className="rounded-lg border border-border">
                                            <table className="w-full">
                                                <thead>
                                                <tr className="border-b border-border bg-secondary/50">
                                                    <th className="px-4 py-2 text-left text-sm font-medium">Account</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Debit</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Credit</th>
                                                </tr>
                                                </thead>
                                                <tbody>
                                                {selectedTransaction.entries.map((entry) => {
                                                    const account = mockAccounts.find((a) => a.id === entry.account_id);
                                                    return (
                                                        <tr key={entry.id}
                                                            className="border-b border-border last:border-0">
                                                            <td className="px-4 py-2">
                                  <span className="font-mono text-sm text-muted-foreground">
                                    {account?.code}
                                  </span>{' '}
                                                                {account?.name}
                                                            </td>
                                                            <td className="px-4 py-2 text-right font-mono">
                                                                {parseFloat(entry.debit) > 0 ? formatCurrency(entry.debit) : '-'}
                                                            </td>
                                                            <td className="px-4 py-2 text-right font-mono">
                                                                {parseFloat(entry.credit) > 0 ? formatCurrency(entry.credit) : '-'}
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                                <tr className="bg-secondary/50 font-medium">
                                                    <td className="px-4 py-2">Total</td>
                                                    <td className="px-4 py-2 text-right font-mono">
                                                        {formatCurrency(selectedTransaction.total_debit)}
                                                    </td>
                                                    <td className="px-4 py-2 text-right font-mono">
                                                        {formatCurrency(selectedTransaction.total_credit)}
                                                    </td>
                                                </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    {selectedTransaction.status === 'draft' && (
                                        <div className="flex justify-end gap-2">
                                            <Button variant="outline">Edit</Button>
                                            <Button variant="destructive">Cancel</Button>
                                            <Button>Post Transaction</Button>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </DialogContent>
                </Dialog>

                <AddTransactionForm
                    open={showAddForm}
                    onOpenChange={setShowAddForm}
                    onSubmit={handleAddTransaction}
                />
            </div>
        </AppLayout>
    );
}
