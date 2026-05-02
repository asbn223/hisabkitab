'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { mockAccounts, mockTransactions } from '@/lib/mock-data';
import type { Account, LedgerEntry } from '@/lib/types';
import { Download, Calendar, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const formatCurrency = (amount: string | number) => {
    const value = typeof amount === 'string' ? parseFloat(amount) : amount;
    if (value === 0) return '-';
    return `Rs ${Math.abs(value).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;
};

// Simulated ledger entries
const generateLedgerEntries = (accountId: number) => {
    const account = mockAccounts.find((a) => a.id === accountId);
    if (!account) return [];

    const entries: Array<{
        id: number;
        date: string;
        bs_date: string;
        reference: string;
        description: string;
        debit: number;
        credit: number;
        balance: number;
    }> = [];

    let runningBalance = parseFloat(account.opening_balance);

    // Opening balance
    entries.push({
        id: 0,
        date: '2024-04-14',
        bs_date: '2081-01-01',
        reference: 'Opening',
        description: 'Opening Balance',
        debit: runningBalance > 0 ? runningBalance : 0,
        credit: runningBalance < 0 ? Math.abs(runningBalance) : 0,
        balance: runningBalance,
    });

    // Find transactions that affect this account
    mockTransactions.forEach((txn) => {
        txn.entries.forEach((entry) => {
            if (entry.account_id === accountId) {
                const debit = parseFloat(entry.debit);
                const credit = parseFloat(entry.credit);
                runningBalance += debit - credit;

                entries.push({
                    id: entry.id,
                    date: txn.date,
                    bs_date: txn.bs_date,
                    reference: txn.reference_number,
                    description: txn.narration,
                    debit,
                    credit,
                    balance: runningBalance,
                });
            }
        });
    });

    return entries;
};

export default function LedgerPage() {
    const [selectedAccountId, setSelectedAccountId] = useState<number | null>(null);
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');

    const selectedAccount = selectedAccountId
        ? mockAccounts.find((a) => a.id === selectedAccountId)
        : null;

    const ledgerEntries = selectedAccountId
        ? generateLedgerEntries(selectedAccountId)
        : [];

    const totals = ledgerEntries.reduce(
        (acc, entry) => {
            acc.debit += entry.debit;
            acc.credit += entry.credit;
            return acc;
        },
        { debit: 0, credit: 0 }
    );

    const closingBalance = ledgerEntries[ledgerEntries.length - 1]?.balance || 0;

    return (
        <AppLayout>
            <div className="space-y-6">
                <PageHeader
                    title="General Ledger"
                    description="View detailed account transaction history"
                />

                {/* Filter Card */}
                <Card className="border-border">
                    <CardHeader>
                        <CardTitle className="text-base">Select Account</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-4">
                            <div className="md:col-span-2">
                                <Label htmlFor="account">Account</Label>
                                <Select
                                    value={selectedAccountId?.toString() || ''}
                                    onValueChange={(v) => setSelectedAccountId(parseInt(v))}
                                >
                                    <SelectTrigger id="account">
                                        <SelectValue placeholder="Select an account" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {mockAccounts.map((account) => (
                                            <SelectItem key={account.id} value={account.id.toString()}>
                                                <span className="font-mono text-muted-foreground">{account.code}</span>{' '}
                                                {account.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="dateFrom">From Date</Label>
                                <Input
                                    id="dateFrom"
                                    type="date"
                                    value={dateFrom}
                                    onChange={(e) => setDateFrom(e.target.value)}
                                />
                            </div>
                            <div>
                                <Label htmlFor="dateTo">To Date</Label>
                                <Input
                                    id="dateTo"
                                    type="date"
                                    value={dateTo}
                                    onChange={(e) => setDateTo(e.target.value)}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Ledger Display */}
                {selectedAccount ? (
                    <Card className="border-border">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>
                                    <span className="font-mono text-muted-foreground">{selectedAccount.code}</span>{' '}
                                    {selectedAccount.name}
                                </CardTitle>
                                {selectedAccount.name_nepali && (
                                    <p className="text-sm text-muted-foreground">{selectedAccount.name_nepali}</p>
                                )}
                            </div>
                            <Button variant="outline" className="gap-2">
                                <Download className="h-4 w-4" />
                                Export
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {/* Summary */}
                            <div className="mb-6 grid grid-cols-4 gap-4">
                                <div className="rounded-lg bg-secondary/50 p-4">
                                    <p className="text-sm text-muted-foreground">Opening Balance</p>
                                    <p className="mt-1 text-xl font-semibold">
                                        {formatCurrency(selectedAccount.opening_balance)}
                                    </p>
                                </div>
                                <div className="rounded-lg bg-secondary/50 p-4">
                                    <p className="text-sm text-muted-foreground">Total Debits</p>
                                    <p className="mt-1 text-xl font-semibold text-green-600">
                                        {formatCurrency(totals.debit)}
                                    </p>
                                </div>
                                <div className="rounded-lg bg-secondary/50 p-4">
                                    <p className="text-sm text-muted-foreground">Total Credits</p>
                                    <p className="mt-1 text-xl font-semibold text-red-600">
                                        {formatCurrency(totals.credit)}
                                    </p>
                                </div>
                                <div className="rounded-lg bg-primary/10 p-4">
                                    <p className="text-sm text-muted-foreground">Closing Balance</p>
                                    <p className="mt-1 text-xl font-semibold">
                                        {formatCurrency(closingBalance)}
                                    </p>
                                </div>
                            </div>

                            {/* Ledger Table */}
                            <div className="rounded-lg border border-border">
                                <table className="w-full">
                                    <thead>
                                    <tr className="border-b border-border bg-secondary/50">
                                        <th className="px-4 py-3 text-left text-sm font-medium">Date</th>
                                        <th className="px-4 py-3 text-left text-sm font-medium">Reference</th>
                                        <th className="px-4 py-3 text-left text-sm font-medium">Description</th>
                                        <th className="px-4 py-3 text-right text-sm font-medium">Debit</th>
                                        <th className="px-4 py-3 text-right text-sm font-medium">Credit</th>
                                        <th className="px-4 py-3 text-right text-sm font-medium">Balance</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {ledgerEntries.map((entry, index) => (
                                        <tr
                                            key={entry.id}
                                            className={`border-b border-border last:border-0 ${
                                                index === 0 ? 'bg-secondary/30' : ''
                                            }`}
                                        >
                                            <td className="px-4 py-3">
                                                <div>
                                                    <p className="text-sm font-medium">{entry.date}</p>
                                                    <p className="text-xs text-muted-foreground">{entry.bs_date}</p>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="font-mono text-sm">{entry.reference}</span>
                                            </td>
                                            <td className="max-w-xs truncate px-4 py-3 text-sm">
                                                {entry.description}
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                {entry.debit > 0 && (
                                                    <span className="flex items-center justify-end gap-1 font-mono text-green-600">
                              <ArrowUpRight className="h-3 w-3" />
                                                        {formatCurrency(entry.debit)}
                            </span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                {entry.credit > 0 && (
                                                    <span className="flex items-center justify-end gap-1 font-mono text-red-600">
                              <ArrowDownRight className="h-3 w-3" />
                                                        {formatCurrency(entry.credit)}
                            </span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3 text-right font-mono font-medium">
                                                {formatCurrency(entry.balance)}
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <Card className="border-border">
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <Calendar className="h-12 w-12 text-muted-foreground" />
                            <p className="mt-4 text-lg font-medium">Select an Account</p>
                            <p className="text-sm text-muted-foreground">
                                Choose an account to view its ledger entries
                            </p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}
