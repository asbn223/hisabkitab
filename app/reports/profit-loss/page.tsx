'use client';

import {useState} from 'react';
import {AppLayout} from '@/components/layout/app-layout';
import {PageHeader} from '@/components/ui/page-header';
import {Button} from '@/components/ui/button';
import {Card, CardContent} from '@/components/ui/card';
import {Download, TrendingUp, TrendingDown} from 'lucide-react';

interface PLLine {
    name: string;
    amount: number;
    isGroup?: boolean;
    isSub?: boolean
}

const income: PLLine[] = [
    {name: 'Operating Revenue', amount: 0, isGroup: true},
    {name: 'Sales Revenue', amount: 2847500},
    {name: 'Service Income', amount: 125000},
    {name: 'Other Income', amount: 0, isGroup: true},
    {name: 'Interest Income', amount: 12500},
    {name: 'Other Income', amount: 8750},
];

const expenses: PLLine[] = [
    {name: 'Cost of Sales', amount: 0, isGroup: true},
    {name: 'Cost of Goods Sold', amount: 1350000},
    {name: 'Gross Profit', amount: 0, isGroup: true, isSub: true},
    {name: 'Operating Expenses', amount: 0, isGroup: true},
    {name: 'Salaries & Wages', amount: 320000},
    {name: 'Rent Expense', amount: 105000},
    {name: 'Utilities', amount: 45000},
    {name: 'Office Supplies', amount: 28000},
    {name: 'Bank Charges', amount: 15680},
    {name: 'Depreciation', amount: 25000},
    {name: 'Miscellaneous', amount: 9250},
];

const fmt = (v: number) => `Rs ${Math.abs(v).toLocaleString('en-NP', {minimumFractionDigits: 2})}`;

export default function ProfitLossPage() {
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');

    const totalIncome = income.filter(l => !l.isGroup).reduce((s, l) => s + l.amount, 0);
    const cogs = expenses.find(l => l.name === 'Cost of Goods Sold')?.amount ?? 0;
    const grossProfit = totalIncome - cogs;
    const opex = expenses.filter(l => !l.isGroup && !l.isSub && l.name !== 'Cost of Goods Sold').reduce((s, l) => s + l.amount, 0);
    const netProfit = grossProfit - opex;
    const grossMargin = totalIncome > 0 ? ((grossProfit / totalIncome) * 100).toFixed(1) : '0';
    const netMargin = totalIncome > 0 ? ((netProfit / totalIncome) * 100).toFixed(1) : '0';

    return (
        <AppLayout>
            <PageHeader
                title="Profit & Loss"
                description="Income statement showing revenue, expenses and net profit"
                children={<Button variant="outline"><Download className="h-4 w-4 mr-2"/> Export</Button>}
            />

            {/* Filter */}
            <Card className="mb-6">
                <CardContent className="pt-5">
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">From:</label>
                            <input type="date"
                                   className="border border-input rounded-lg px-3 py-1.5 text-sm bg-background"
                                   value={fromDate} onChange={e => setFromDate(e.target.value)}/>
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">To:</label>
                            <input type="date"
                                   className="border border-input rounded-lg px-3 py-1.5 text-sm bg-background"
                                   value={toDate} onChange={e => setToDate(e.target.value)}/>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* KPI cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <Card><CardContent className="pt-5">
                    <p className="text-xs text-muted-foreground mb-1">Total Revenue</p>
                    <p className="text-xl font-bold text-green-600">Rs {(totalIncome / 1000000).toFixed(2)}M</p>
                </CardContent></Card>
                <Card><CardContent className="pt-5">
                    <p className="text-xs text-muted-foreground mb-1">Gross Profit</p>
                    <p className="text-xl font-bold">Rs {(grossProfit / 1000000).toFixed(2)}M</p>
                    <p className="text-xs text-muted-foreground">{grossMargin}% margin</p>
                </CardContent></Card>
                <Card><CardContent className="pt-5">
                    <p className="text-xs text-muted-foreground mb-1">Net Profit</p>
                    <p className={`text-xl font-bold ${netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>Rs {(Math.abs(netProfit) / 1000).toFixed(0)}K</p>
                    <p className="text-xs text-muted-foreground">{netMargin}% margin</p>
                </CardContent></Card>
                <Card><CardContent className="pt-5">
                    <p className="text-xs text-muted-foreground mb-1">Total Expenses</p>
                    <p className="text-xl font-bold text-red-600">Rs {((cogs + opex) / 1000000).toFixed(2)}M</p>
                </CardContent></Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Income */}
                <div className="rounded-lg border border-border overflow-hidden bg-card">
                    <div className="bg-green-600 text-white px-4 py-3 font-bold flex items-center gap-2">
                        <TrendingUp className="h-4 w-4"/> Income
                    </div>
                    <table className="w-full text-sm">
                        <tbody>
                        {income.map((l, i) =>
                            l.isGroup ? (
                                <tr key={i} className="bg-muted/30 border-t border-border">
                                    <td colSpan={2}
                                        className="px-4 py-2 font-semibold text-xs uppercase tracking-wide text-muted-foreground">{l.name}</td>
                                </tr>
                            ) : (
                                <tr key={i} className="border-t border-border hover:bg-muted/10">
                                    <td className="px-6 py-2">{l.name}</td>
                                    <td className="px-4 py-2 text-right font-mono text-green-600">{fmt(l.amount)}</td>
                                </tr>
                            )
                        )}
                        <tr className="border-t-2 border-border bg-green-50">
                            <td className="px-4 py-3 font-bold">Total Income</td>
                            <td className="px-4 py-3 text-right font-mono font-bold text-green-600">{fmt(totalIncome)}</td>
                        </tr>
                        </tbody>
                    </table>
                </div>

                {/* Expenses */}
                <div className="rounded-lg border border-border overflow-hidden bg-card">
                    <div className="bg-red-600 text-white px-4 py-3 font-bold flex items-center gap-2">
                        <TrendingDown className="h-4 w-4"/> Expenses
                    </div>
                    <table className="w-full text-sm">
                        <tbody>
                        {expenses.map((l, i) =>
                            l.isGroup && !l.isSub ? (
                                <tr key={i} className="bg-muted/30 border-t border-border">
                                    <td colSpan={2}
                                        className="px-4 py-2 font-semibold text-xs uppercase tracking-wide text-muted-foreground">{l.name}</td>
                                </tr>
                            ) : l.isSub ? null : (
                                <tr key={i} className="border-t border-border hover:bg-muted/10">
                                    <td className="px-6 py-2">{l.name}</td>
                                    <td className="px-4 py-2 text-right font-mono text-red-600">{fmt(l.amount)}</td>
                                </tr>
                            )
                        )}
                        <tr className="border-t-2 border-border bg-red-50">
                            <td className="px-4 py-3 font-bold">Total Expenses</td>
                            <td className="px-4 py-3 text-right font-mono font-bold text-red-600">{fmt(cogs + opex)}</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Net Profit Summary */}
            <div
                className={`mt-6 rounded-xl border-2 p-6 ${netProfit >= 0 ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-lg font-bold">{netProfit >= 0 ? 'Net Profit' : 'Net Loss'}</p>
                        <p className="text-sm text-muted-foreground">Total Income − Total Expenses</p>
                    </div>
                    <div className="text-right">
                        <p className={`text-3xl font-bold ${netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>{fmt(netProfit)}</p>
                        <p className="text-sm text-muted-foreground">{netMargin}% net margin</p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}