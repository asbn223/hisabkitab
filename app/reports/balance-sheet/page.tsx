'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download, CheckCircle, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface BSLine { name: string; amount: number; isGroup?: boolean }

const assets: BSLine[] = [
    { name: 'Current Assets', amount: 0, isGroup: true },
    { name: 'Cash in Hand',          amount: 150000  },
    { name: 'Bank Account - NMB',    amount: 820000  },
    { name: 'Accounts Receivable',   amount: 456780  },
    { name: 'Inventory',             amount: 380000  },
    { name: 'Non-Current Assets', amount: 0, isGroup: true },
    { name: 'Fixed Assets',          amount: 250000  },
    { name: 'Accumulated Depreciation', amount: -45000 },
];

const liabilitiesEquity: BSLine[] = [
    { name: 'Current Liabilities', amount: 0, isGroup: true },
    { name: 'Accounts Payable',    amount: 234560  },
    { name: 'VAT Payable',         amount: 29900   },
    { name: 'TDS Payable',         amount: 8500    },
    { name: 'Equity', amount: 0, isGroup: true },
    { name: 'Paid-up Capital',      amount: 1000000 },
    { name: 'Retained Earnings',    amount: 450000  },
    { name: 'Net Profit (Current)', amount: 378820  },
];

const fmt = (v: number) => `Rs ${Math.abs(v).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

function Section({ title, lines, total, color }: { title: string; lines: BSLine[]; total: number; color: string }) {
    return (
        <div className="rounded-lg border border-border overflow-hidden">
            <div className={`px-4 py-3 font-bold text-white ${color}`}>{title}</div>
            <table className="w-full text-sm">
                <tbody>
                {lines.map((line, i) =>
                    line.isGroup ? (
                        <tr key={i} className="bg-muted/30 border-t border-border">
                            <td colSpan={2} className="px-4 py-2 font-semibold text-xs uppercase tracking-wide text-muted-foreground">{line.name}</td>
                        </tr>
                    ) : (
                        <tr key={i} className="border-t border-border hover:bg-muted/10">
                            <td className="px-6 py-2">{line.name}</td>
                            <td className={`px-4 py-2 text-right font-mono ${line.amount < 0 ? 'text-red-600' : ''}`}>
                                {line.amount < 0 ? `(${fmt(line.amount)})` : fmt(line.amount)}
                            </td>
                        </tr>
                    )
                )}
                <tr className="border-t-2 border-border bg-muted/50">
                    <td className="px-4 py-3 font-bold">Total {title}</td>
                    <td className="px-4 py-3 text-right font-mono font-bold">{fmt(total)}</td>
                </tr>
                </tbody>
            </table>
        </div>
    );
}

export default function BalanceSheetPage() {
    const [asOf, setAsOf] = useState('');

    const totalAssets = assets.filter(a => !a.isGroup).reduce((s, a) => s + a.amount, 0);
    const totalLiabilities = liabilitiesEquity.filter(l => !l.isGroup && l.amount > 0 && ['Accounts Payable','VAT Payable','TDS Payable'].includes(l.name)).reduce((s, l) => s + l.amount, 0);
    const totalEquity = liabilitiesEquity.filter(l => !l.isGroup && !['Accounts Payable','VAT Payable','TDS Payable'].includes(l.name)).reduce((s, l) => s + l.amount, 0);
    const totalLiabEquity = totalLiabilities + totalEquity;
    const isBalanced = Math.abs(totalAssets - totalLiabEquity) < 1;

    return (
        <AppLayout>
            <PageHeader
                title="Balance Sheet"
                description="Statement of financial position at a point in time"
                children={<Button variant="outline"><Download className="h-4 w-4 mr-2" /> Export</Button>}
            />

            <Card className="mb-6">
                <CardContent className="pt-5">
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">As of Date:</label>
                            <input type="date" className="border border-input rounded-lg px-3 py-1.5 text-sm bg-background" value={asOf} onChange={e => setAsOf(e.target.value)} />
                        </div>
                        {isBalanced
                            ? <Badge className="bg-green-100 text-green-700 flex items-center gap-1"><CheckCircle className="h-3 w-3" /> Balanced</Badge>
                            : <Badge className="bg-red-100 text-red-700 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> Out of Balance</Badge>}
                    </div>
                </CardContent>
            </Card>

            {/* Summary cards */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <Card><CardContent className="pt-5 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Total Assets</p>
                    <p className="text-2xl font-bold text-blue-600">Rs {(totalAssets/1000000).toFixed(2)}M</p>
                </CardContent></Card>
                <Card><CardContent className="pt-5 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Total Liabilities</p>
                    <p className="text-2xl font-bold text-red-600">Rs {(totalLiabilities/1000).toFixed(0)}K</p>
                </CardContent></Card>
                <Card><CardContent className="pt-5 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Total Equity</p>
                    <p className="text-2xl font-bold text-green-600">Rs {(totalEquity/1000000).toFixed(2)}M</p>
                </CardContent></Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Section title="Assets" lines={assets} total={totalAssets} color="bg-blue-600" />
                <div className="space-y-6">
                    <Section title="Liabilities" lines={liabilitiesEquity.filter(l => l.isGroup ? l.name === 'Current Liabilities' : ['Accounts Payable','VAT Payable','TDS Payable'].includes(l.name))} total={totalLiabilities} color="bg-red-600" />
                    <Section title="Equity" lines={liabilitiesEquity.filter(l => l.isGroup ? l.name === 'Equity' : !['Accounts Payable','VAT Payable','TDS Payable'].includes(l.name))} total={totalEquity} color="bg-green-600" />

                    <div className="rounded-lg border-2 border-primary overflow-hidden">
                        <table className="w-full text-sm">
                            <tbody>
                            <tr className="bg-primary/10">
                                <td className="px-4 py-3 font-bold">Total Assets</td>
                                <td className="px-4 py-3 text-right font-mono font-bold">{fmt(totalAssets)}</td>
                            </tr>
                            <tr className="border-t border-border">
                                <td className="px-4 py-3 font-bold">Total Liabilities + Equity</td>
                                <td className="px-4 py-3 text-right font-mono font-bold">{fmt(totalLiabEquity)}</td>
                            </tr>
                            <tr className={`border-t-2 border-border ${isBalanced ? 'bg-green-50' : 'bg-red-50'}`}>
                                <td className="px-4 py-3 font-bold">Difference</td>
                                <td className={`px-4 py-3 text-right font-mono font-bold ${isBalanced ? 'text-green-600' : 'text-red-600'}`}>
                                    {fmt(Math.abs(totalAssets - totalLiabEquity))} {isBalanced ? '✓' : '✗'}
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}