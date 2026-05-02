'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, BookOpen } from 'lucide-react';

interface LedgerEntry {
    date: string;
    bs_date: string;
    reference: string;
    narration: string;
    debit: number;
    credit: number;
    balance: number;
}

const accounts = [
    { code: '10100', name: 'Cash in Hand',         type: 'asset'     },
    { code: '10200', name: 'Bank Account - NMB',   type: 'asset'     },
    { code: '11000', name: 'Accounts Receivable',  type: 'asset'     },
    { code: '20000', name: 'Accounts Payable',     type: 'liability' },
    { code: '40000', name: 'Sales Revenue',        type: 'income'    },
    { code: '50000', name: 'Cost of Goods Sold',   type: 'expense'   },
    { code: '51000', name: 'Salaries & Wages',     type: 'expense'   },
    { code: '52000', name: 'Rent Expense',         type: 'expense'   },
];

const mockEntries: LedgerEntry[] = [
    { date: '2024-04-01', bs_date: '2080-12-19', reference: 'JV-2081-00001', narration: 'Opening balance',                      debit: 500000, credit: 0,      balance: 500000 },
    { date: '2024-04-16', bs_date: '2081-01-03', reference: 'INV-2081-00001', narration: 'Sales - ABC Traders',                  debit: 113000, credit: 0,      balance: 613000 },
    { date: '2024-04-18', bs_date: '2081-01-05', reference: 'PAY-001',       narration: 'Payment received - ABC Traders',        debit: 0,      credit: 113000, balance: 500000 },
    { date: '2024-04-20', bs_date: '2081-01-07', reference: 'INV-2081-00003', narration: 'Sales - Global Tech Solutions',        debit: 230000, credit: 0,      balance: 730000 },
    { date: '2024-04-21', bs_date: '2081-01-08', reference: 'BILL-2081-00002', narration: 'Payment to Office Mart Nepal',        debit: 0,      credit: 305100, balance: 424900 },
    { date: '2024-04-22', bs_date: '2081-01-09', reference: 'JV-2081-00010', narration: 'Salary April 2081',                    debit: 0,      credit: 85000,  balance: 339900 },
    { date: '2024-04-25', bs_date: '2081-01-12', reference: 'TAXDEP-001',    narration: 'VAT deposit to IRD',                   debit: 0,      credit: 29900,  balance: 310000 },
];

const fmt = (v: number) => v === 0 ? '' : `Rs ${Math.abs(v).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

const typeColors: Record<string, string> = {
    asset:     'bg-blue-100 text-blue-700',
    liability: 'bg-red-100 text-red-700',
    equity:    'bg-purple-100 text-purple-700',
    income:    'bg-green-100 text-green-700',
    expense:   'bg-orange-100 text-orange-700',
};

export default function GeneralLedgerPage() {
    const [selectedAccount, setSelectedAccount] = useState(accounts[0].code);
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate]     = useState('');

    const account = accounts.find(a => a.code === selectedAccount)!;
    const filtered = mockEntries.filter(e => {
        if (fromDate && e.date < fromDate) return false;
        if (toDate && e.date > toDate) return false;
        return true;
    });

    const openingBalance = 0;
    const totalDebit  = filtered.reduce((s, e) => s + e.debit, 0);
    const totalCredit = filtered.reduce((s, e) => s + e.credit, 0);
    const closingBalance = openingBalance + totalDebit - totalCredit;

    return (
        <AppLayout>
            <PageHeader
                title="General Ledger"
                description="Detailed transaction history for individual accounts"
                children={<Button variant="outline"><Download className="h-4 w-4 mr-2" /> Export</Button>}
            />

            {/* Filters */}
            <Card className="mb-6">
                <CardContent className="pt-5">
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">Account:</label>
                            <select
                                className="border border-input rounded-lg px-3 py-1.5 text-sm bg-background min-w-[260px]"
                                value={selectedAccount}
                                onChange={e => setSelectedAccount(e.target.value)}
                            >
                                {accounts.map(a => (
                                    <option key={a.code} value={a.code}>{a.code} — {a.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">From:</label>
                            <input type="date" className="border border-input rounded-lg px-3 py-1.5 text-sm bg-background" value={fromDate} onChange={e => setFromDate(e.target.value)} />
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">To:</label>
                            <input type="date" className="border border-input rounded-lg px-3 py-1.5 text-sm bg-background" value={toDate} onChange={e => setToDate(e.target.value)} />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Account header */}
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg"><BookOpen className="h-5 w-5 text-primary" /></div>
                <div>
                    <div className="flex items-center gap-2">
                        <h2 className="font-bold text-lg">{account.name}</h2>
                        <Badge className={`${typeColors[account.type]} text-xs capitalize`}>{account.type}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground font-mono">Account Code: {account.code}</p>
                </div>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-3 gap-4 mb-4">
                <Card><CardContent className="pt-4">
                    <p className="text-xs text-muted-foreground mb-1">Total Debits</p>
                    <p className="text-lg font-bold text-blue-600">Rs {totalDebit.toLocaleString('en-NP')}</p>
                </CardContent></Card>
                <Card><CardContent className="pt-4">
                    <p className="text-xs text-muted-foreground mb-1">Total Credits</p>
                    <p className="text-lg font-bold text-red-600">Rs {totalCredit.toLocaleString('en-NP')}</p>
                </CardContent></Card>
                <Card><CardContent className="pt-4">
                    <p className="text-xs text-muted-foreground mb-1">Closing Balance</p>
                    <p className={`text-lg font-bold ${closingBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        Rs {Math.abs(closingBalance).toLocaleString('en-NP')}
                    </p>
                </CardContent></Card>
            </div>

            {/* Ledger table */}
            <div className="rounded-lg border border-border overflow-hidden bg-card">
                <table className="w-full text-sm">
                    <thead className="bg-muted/50">
                    <tr>
                        <th className="text-left px-4 py-3 font-semibold">Date</th>
                        <th className="text-left px-4 py-3 font-semibold">BS Date</th>
                        <th className="text-left px-4 py-3 font-semibold">Reference</th>
                        <th className="text-left px-4 py-3 font-semibold">Narration</th>
                        <th className="text-right px-4 py-3 font-semibold">Debit</th>
                        <th className="text-right px-4 py-3 font-semibold">Credit</th>
                        <th className="text-right px-4 py-3 font-semibold">Balance</th>
                    </tr>
                    </thead>
                    <tbody>
                    {/* Opening balance row */}
                    <tr className="bg-muted/30 border-b border-border">
                        <td colSpan={6} className="px-4 py-2 font-semibold text-xs text-muted-foreground">Opening Balance</td>
                        <td className="px-4 py-2 text-right font-mono font-semibold">Rs {openingBalance.toLocaleString('en-NP')}</td>
                    </tr>
                    {filtered.map((entry, i) => (
                        <tr key={i} className="border-t border-border hover:bg-muted/10">
                            <td className="px-4 py-2 text-sm">{entry.date}</td>
                            <td className="px-4 py-2 text-xs text-muted-foreground">{entry.bs_date}</td>
                            <td className="px-4 py-2 font-mono text-xs text-primary">{entry.reference}</td>
                            <td className="px-4 py-2 max-w-[200px] truncate">{entry.narration}</td>
                            <td className="px-4 py-2 text-right font-mono text-blue-600">{fmt(entry.debit)}</td>
                            <td className="px-4 py-2 text-right font-mono text-red-600">{fmt(entry.credit)}</td>
                            <td className={`px-4 py-2 text-right font-mono font-medium ${entry.balance >= 0 ? '' : 'text-red-600'}`}>
                                Rs {Math.abs(entry.balance).toLocaleString('en-NP', { minimumFractionDigits: 2 })}
                            </td>
                        </tr>
                    ))}
                    {/* Totals */}
                    <tr className="border-t-2 border-border bg-muted/50">
                        <td colSpan={4} className="px-4 py-3 font-bold">Totals</td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-blue-600">
                            Rs {totalDebit.toLocaleString('en-NP', { minimumFractionDigits: 2 })}
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-red-600">
                            Rs {totalCredit.toLocaleString('en-NP', { minimumFractionDigits: 2 })}
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-bold">
                            Rs {Math.abs(closingBalance).toLocaleString('en-NP', { minimumFractionDigits: 2 })}
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}