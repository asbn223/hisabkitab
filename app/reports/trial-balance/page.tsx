'use client';

import {useState} from 'react';
import {AppLayout} from '@/components/layout/app-layout';
import {PageHeader} from '@/components/ui/page-header';
import {Button} from '@/components/ui/button';
import {Card, CardContent} from '@/components/ui/card';
import {Badge} from '@/components/ui/badge';
import {Download, RefreshCw, CheckCircle, AlertCircle} from 'lucide-react';
import React from "react";

interface TrialBalanceEntry {
    code: string;
    name: string;
    type: string;
    debit: number;
    credit: number;
}

const mockData: TrialBalanceEntry[] = [
    {code: '10100', name: 'Cash in Hand', type: 'asset', debit: 150000, credit: 0},
    {code: '10200', name: 'Bank Account - NMB', type: 'asset', debit: 820000, credit: 0},
    {code: '11000', name: 'Accounts Receivable', type: 'asset', debit: 456780, credit: 0},
    {code: '12000', name: 'Inventory', type: 'asset', debit: 380000, credit: 0},
    {code: '13000', name: 'Fixed Assets', type: 'asset', debit: 250000, credit: 0},
    {code: '20000', name: 'Accounts Payable', type: 'liability', debit: 0, credit: 234560},
    {code: '21000', name: 'VAT Payable', type: 'liability', debit: 0, credit: 29900},
    {code: '22000', name: 'TDS Payable', type: 'liability', debit: 0, credit: 8500},
    {code: '30000', name: 'Capital', type: 'equity', debit: 0, credit: 1000000},
    {code: '31000', name: 'Retained Earnings', type: 'equity', debit: 0, credit: 450000},
    {code: '40000', name: 'Sales Revenue', type: 'income', debit: 0, credit: 2847500},
    {code: '41000', name: 'Service Income', type: 'income', debit: 0, credit: 125000},
    {code: '50000', name: 'Cost of Goods Sold', type: 'expense', debit: 1350000, credit: 0},
    {code: '51000', name: 'Salaries & Wages', type: 'expense', debit: 320000, credit: 0},
    {code: '52000', name: 'Rent Expense', type: 'expense', debit: 105000, credit: 0},
    {code: '53000', name: 'Utilities', type: 'expense', debit: 45000, credit: 0},
    {code: '54000', name: 'Office Supplies', type: 'expense', debit: 28000, credit: 0},
    {code: '55000', name: 'Bank Charges', type: 'expense', debit: 15680, credit: 0},
];

const typeColors: Record<string, string> = {
    asset: 'text-blue-600',
    liability: 'text-red-600',
    equity: 'text-purple-600',
    income: 'text-green-600',
    expense: 'text-orange-600',
};

const fmt = (v: number) => v === 0 ? '—' : `Rs ${v.toLocaleString('en-NP', {minimumFractionDigits: 2})}`;

export default function TrialBalancePage() {
    const [asOf, setAsOf] = useState('');
    const [showZero, setShowZero] = useState(false);
    const [data] = useState<TrialBalanceEntry[]>(mockData);

    const filtered = showZero ? data : data.filter(r => r.debit !== 0 || r.credit !== 0);
    const totalDebit = filtered.reduce((s, r) => s + r.debit, 0);
    const totalCredit = filtered.reduce((s, r) => s + r.credit, 0);
    const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01;

    const groups = ['asset', 'liability', 'equity', 'income', 'expense'];

    return (
        <AppLayout>
            <PageHeader
                title="Trial Balance"
                description="Summary of all account balances to verify double-entry accuracy"
                children={
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2"/> Export</Button>
                        <Button size="sm"><RefreshCw className="h-4 w-4 mr-2"/> Refresh</Button>
                    </div>
                }
            />

            {/* Filters */}
            <Card className="mb-6">
                <CardContent className="pt-5">
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">As of Date:</label>
                            <input type="date"
                                   className="border border-input rounded-lg px-3 py-1.5 text-sm bg-background"
                                   value={asOf} onChange={e => setAsOf(e.target.value)}/>
                        </div>
                        <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input type="checkbox" checked={showZero} onChange={e => setShowZero(e.target.checked)}
                                   className="rounded"/>
                            Show zero balances
                        </label>
                        {isBalanced
                            ? <Badge className="bg-green-100 text-green-700 flex items-center gap-1"><CheckCircle
                                className="h-3 w-3"/> Balanced</Badge>
                            : <Badge className="bg-red-100 text-red-700 flex items-center gap-1"><AlertCircle
                                className="h-3 w-3"/> Out of Balance</Badge>}
                    </div>
                </CardContent>
            </Card>

            {/* Table */}
            <div className="rounded-lg border border-border overflow-hidden bg-card">
                <table className="w-full text-sm">
                    <thead className="bg-muted/50">
                    <tr>
                        <th className="text-left px-4 py-3 font-semibold w-24">Code</th>
                        <th className="text-left px-4 py-3 font-semibold">Account Name</th>
                        <th className="text-left px-4 py-3 font-semibold w-24">Type</th>
                        <th className="text-right px-4 py-3 font-semibold w-48">Debit (Rs)</th>
                        <th className="text-right px-4 py-3 font-semibold w-48">Credit (Rs)</th>
                    </tr>
                    </thead>
                    <tbody>
                    {groups.map(group => {
                        const rows = filtered.filter(r => r.type === group);
                        if (rows.length === 0) return null;
                        const gDebit = rows.reduce((s, r) => s + r.debit, 0);
                        const gCredit = rows.reduce((s, r) => s + r.credit, 0);
                        return (
                            <React.Fragment key={group}>
                                <tr key={`hdr-${group}`} className="bg-muted/30 border-t-2 border-border">
                                    <td colSpan={5}
                                        className={`px-4 py-2 font-bold uppercase text-xs tracking-wider ${typeColors[group]}`}>
                                        {group}
                                    </td>
                                </tr>
                                {rows.map(row => (
                                    <tr key={row.code} className="border-t border-border hover:bg-muted/20">
                                        <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{row.code}</td>
                                        <td className="px-4 py-2">{row.name}</td>
                                        <td className="px-4 py-2">
                                            <span
                                                className={`text-xs font-medium ${typeColors[row.type]}`}>{row.type}</span>
                                        </td>
                                        <td className="px-4 py-2 text-right font-mono">{fmt(row.debit)}</td>
                                        <td className="px-4 py-2 text-right font-mono">{fmt(row.credit)}</td>
                                    </tr>
                                ))}
                                <tr key={`sub-${group}`} className="border-t border-dashed border-border bg-muted/10">
                                    <td colSpan={3}
                                        className="px-4 py-1.5 text-xs text-muted-foreground text-right italic">Subtotal
                                    </td>
                                    <td className="px-4 py-1.5 text-right font-mono text-xs font-semibold">{gDebit > 0 ? fmt(gDebit) : '—'}</td>
                                    <td className="px-4 py-1.5 text-right font-mono text-xs font-semibold">{gCredit > 0 ? fmt(gCredit) : '—'}</td>
                                </tr>
                            </React.Fragment>
                        );
                    })}
                    <tr className="border-t-2 border-border bg-muted/50">
                        <td colSpan={3} className="px-4 py-3 font-bold">TOTAL</td>
                        <td className={`px-4 py-3 text-right font-mono font-bold text-lg ${isBalanced ? '' : 'text-red-600'}`}>{fmt(totalDebit)}</td>
                        <td className={`px-4 py-3 text-right font-mono font-bold text-lg ${isBalanced ? '' : 'text-red-600'}`}>{fmt(totalCredit)}</td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}