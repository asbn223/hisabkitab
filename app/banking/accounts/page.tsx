'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Plus,
    Building2,
    Wallet,
    TrendingUp,
    Star,
    MoreHorizontal,
    Edit,
    RefreshCw,
} from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {BankAccount, type BankAccountType} from "@/lib/types";
import {ACCOUNT_TYPE_COLORS, ACCOUNT_TYPE_LABELS, MOCK_ACCOUNTS, STATEMENT_FORMATS} from "@/lib/mock-data";


const formatCurrency = (amount: string, currency = 'NPR') => {
    const val = parseFloat(amount);
    if (currency === 'NPR') {
        return `Rs ${val.toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;
    }
    return `${currency} ${val.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
};

// ----- Add Account Dialog -----

function AddAccountDialog({
                              open,
                              onOpenChange,
                              onSubmit,
                          }: {
    open: boolean;
    onOpenChange: (v: boolean) => void;
    onSubmit: (data: Omit<BankAccount, 'id'>) => void;
}) {
    const [form, setForm] = useState({
        account_name: '',
        bank_name: '',
        branch: '',
        account_number: '',
        account_type: 'current' as BankAccountType,
        currency: 'NPR',
        opening_balance: '0.00',
        current_balance: '0.00',
        is_active: true,
        is_default: false,
        statement_format: 'csv',
    });

    const set = (key: string, value: string | boolean) =>
        setForm((prev) => ({ ...prev, [key]: value }));

    const handleSubmit = () => {
        if (!form.account_name || !form.bank_name || !form.account_number) return;
        onSubmit({ ...form, current_balance: form.opening_balance });
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Add Bank Account</DialogTitle>
                </DialogHeader>

                <div className="grid gap-4 py-2">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="col-span-2 space-y-1">
                            <Label>Account Name *</Label>
                            <Input
                                placeholder="e.g. Main Current Account"
                                value={form.account_name}
                                onChange={(e) => set('account_name', e.target.value)}
                            />
                        </div>
                        <div className="space-y-1">
                            <Label>Bank Name *</Label>
                            <Input
                                placeholder="e.g. Nabil Bank"
                                value={form.bank_name}
                                onChange={(e) => set('bank_name', e.target.value)}
                            />
                        </div>
                        <div className="space-y-1">
                            <Label>Branch</Label>
                            <Input
                                placeholder="e.g. New Road"
                                value={form.branch}
                                onChange={(e) => set('branch', e.target.value)}
                            />
                        </div>
                        <div className="col-span-2 space-y-1">
                            <Label>Account Number *</Label>
                            <Input
                                placeholder="Account number"
                                value={form.account_number}
                                onChange={(e) => set('account_number', e.target.value)}
                            />
                        </div>
                        <div className="space-y-1">
                            <Label>Account Type</Label>
                            <Select
                                value={form.account_type}
                                onValueChange={(v) => set('account_type', v)}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.entries(ACCOUNT_TYPE_LABELS).map(([k, v]) => (
                                        <SelectItem key={k} value={k}>
                                            {v}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1">
                            <Label>Currency</Label>
                            <Select value={form.currency} onValueChange={(v) => set('currency', v)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="NPR">NPR</SelectItem>
                                    <SelectItem value="USD">USD</SelectItem>
                                    <SelectItem value="EUR">EUR</SelectItem>
                                    <SelectItem value="INR">INR</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1">
                            <Label>Opening Balance</Label>
                            <Input
                                type="number"
                                value={form.opening_balance}
                                onChange={(e) => set('opening_balance', e.target.value)}
                            />
                        </div>
                        <div className="space-y-1">
                            <Label>Statement Import Format</Label>
                            <Select
                                value={form.statement_format}
                                onValueChange={(v) => set('statement_format', v)}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {STATEMENT_FORMATS.map((f) => (
                                        <SelectItem key={f.value} value={f.value}>
                                            {f.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        disabled={!form.account_name || !form.bank_name || !form.account_number}
                    >
                        Add Account
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

// ----- Main Page -----

export default function BankAccountsPage() {
    const [accounts, setAccounts] = useState<BankAccount[]>(MOCK_ACCOUNTS);
    const [dialogOpen, setDialogOpen] = useState(false);

    const totalBalance = accounts
        .filter((a) => a.is_active && a.currency === 'NPR')
        .reduce((sum, a) => sum + parseFloat(a.current_balance), 0);

    const handleAdd = (data: Omit<BankAccount, 'id'>) => {
        setAccounts([...accounts, { ...data, id: accounts.length + 1 }]);
    };

    const toggleDefault = (id: number) => {
        setAccounts(accounts.map((a) => ({ ...a, is_default: a.id === id })));
    };

    return (
        <AppLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Bank Accounts</h1>
                        <p className="text-muted-foreground">
                            Manage company bank accounts and digital wallets
                        </p>
                    </div>
                    <Button size="sm" className="gap-2" onClick={() => setDialogOpen(true)}>
                        <Plus className="h-4 w-4" />
                        Add Account
                    </Button>
                </div>

                {/* Total Balance Card */}
                <Card className="border-primary/20 bg-primary/5">
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Total Cash &amp; Bank (NPR)
                                </p>
                                <p className="text-3xl font-bold text-primary mt-1">
                                    {formatCurrency(totalBalance.toFixed(2))}
                                </p>
                            </div>
                            <div className="rounded-full bg-primary/10 p-4">
                                <Wallet className="h-8 w-8 text-primary" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Account Cards */}
                <div className="grid gap-4 md:grid-cols-2">
                    {accounts.map((acc) => (
                        <Card key={acc.id} className={acc.is_default ? 'border-primary/30 ring-1 ring-primary/20' : ''}>
                            <CardHeader className="pb-3">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="rounded-lg bg-muted p-2">
                                            <Building2 className="h-5 w-5 text-muted-foreground" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base flex items-center gap-2">
                                                {acc.account_name}
                                                {acc.is_default && (
                                                    <Badge variant="secondary" className="text-xs gap-1">
                                                        <Star className="h-3 w-3 fill-current" />
                                                        Default
                                                    </Badge>
                                                )}
                                            </CardTitle>
                                            <p className="text-sm text-muted-foreground">{acc.bank_name}</p>
                                        </div>
                                    </div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem className="gap-2">
                                                <Edit className="h-4 w-4" /> Edit
                                            </DropdownMenuItem>
                                            <DropdownMenuItem className="gap-2" onClick={() => toggleDefault(acc.id)}>
                                                <Star className="h-4 w-4" /> Set as Default
                                            </DropdownMenuItem>
                                            <DropdownMenuItem className="gap-2">
                                                <RefreshCw className="h-4 w-4" /> Update Balance
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-muted-foreground text-sm">Account Number</span>
                                    <span className="font-mono text-sm">
                    ••••{acc.account_number.slice(-4)}
                  </span>
                                </div>
                                {acc.branch && (
                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground text-sm">Branch</span>
                                        <span className="text-sm">{acc.branch}</span>
                                    </div>
                                )}
                                <div className="flex items-center justify-between">
                                    <span className="text-muted-foreground text-sm">Type</span>
                                    <span
                                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                                            ACCOUNT_TYPE_COLORS[acc.account_type]
                                        }`}
                                    >
                    {ACCOUNT_TYPE_LABELS[acc.account_type]}
                  </span>
                                </div>
                                <div className="border-t pt-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">Current Balance</span>
                                        <span className="text-lg font-bold text-primary">
                      {formatCurrency(acc.current_balance, acc.currency)}
                    </span>
                                    </div>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="text-xs text-muted-foreground">Opening Balance</span>
                                        <span className="text-xs text-muted-foreground">
                      {formatCurrency(acc.opening_balance, acc.currency)}
                    </span>
                                    </div>
                                    {parseFloat(acc.current_balance) > parseFloat(acc.opening_balance) && (
                                        <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
                                            <TrendingUp className="h-3 w-3" />
                                            <span>
                        +{formatCurrency(
                                                (parseFloat(acc.current_balance) - parseFloat(acc.opening_balance)).toFixed(2),
                                                acc.currency
                                            )}
                      </span>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Accounts Table Summary */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">All Accounts Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Account</TableHead>
                                    <TableHead>Bank</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Currency</TableHead>
                                    <TableHead className="text-right">Balance</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {accounts.map((acc) => (
                                    <TableRow key={acc.id}>
                                        <TableCell>
                                            <div className="font-medium">{acc.account_name}</div>
                                            <div className="text-xs text-muted-foreground font-mono">
                                                ••••{acc.account_number.slice(-4)}
                                            </div>
                                        </TableCell>
                                        <TableCell>{acc.bank_name}</TableCell>
                                        <TableCell>
                      <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                              ACCOUNT_TYPE_COLORS[acc.account_type]
                          }`}
                      >
                        {ACCOUNT_TYPE_LABELS[acc.account_type]}
                      </span>
                                        </TableCell>
                                        <TableCell>{acc.currency}</TableCell>
                                        <TableCell className="text-right font-semibold">
                                            {formatCurrency(acc.current_balance, acc.currency)}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={acc.is_active ? 'default' : 'secondary'}>
                                                {acc.is_active ? 'Active' : 'Inactive'}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            <AddAccountDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                onSubmit={handleAdd}
            />
        </AppLayout>
    );
}