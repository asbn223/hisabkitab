'use client';

import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download, ArrowDownCircle, ArrowUpCircle, Minus } from 'lucide-react';
import { useState } from 'react';

interface CashFlowLine { name: string; amount: number; isGroup?: boolean }

const operating: CashFlowLine[] = [
    { name: 'Net Profit', amount: 378820 },
    { name: 'Adjustments for Non-Cash Items', amount: 0, isGroup: true },
    { name: 'Depreciation',                   amount: 25000 },
    { name: 'Changes in Working Capital', amount: 0, isGroup: true },
    { name: 'Decrease in Accounts Receivable', amount: -120000 },
    { name: 'Decrease in Inventory',           amount: -80000  },
    { name: 'Increase in Accounts Payable',    amount: 45000   },
    { name: 'Increase in VAT Payable',         amount: 8500    },
];

const investing: CashFlowLine[] = [
    { name: 'Purchase of Fixed Assets',     amount: -75000 },
    { name: 'Proceeds from Asset Disposal', amount: 12000  },
];

const financing: CashFlowLine[] = [
    { name: 'Repayment of Bank Loan',  amount: -50000  },
    { name: 'Capital Contribution',    amount: 200000  },
    { name: 'Dividends Paid',          amount: -100000 },
];

const fmt = (v: number, showSign = false) => {
    const sign = showSign && v > 0 ? '+' : '';
    const prefix = v < 0 ? '(' : '';
    const suffix = v < 0 ? ')' : '';
    return `${sign}${prefix}Rs ${Math.abs(v).toLocaleString('en-NP', { minimumFractionDigits: 2 })}${suffix}`;
};

function CashFlowSection({ title, lines, icon: Icon, color }: { title: string; lines: CashFlowLine[]; icon: React.ElementType; color: string }) {
    const total = lines.filter(l => !l.isGroup).reduce((s, l) => s + l.amount, 0);
    return (
        <div className="rounded-lg border border-border overflow-hidden bg-card">
            <div className={`px-4 py-3 font-bold text-white flex items-center gap-2 ${color}`}>
                <Icon className="h-4 w-4" />
                {title}
            </div>
            <table className="w-full text-sm">
                <tbody>
                {lines.map((l, i) =>
                    l.isGroup ? (
                        <tr key={i} className="bg-muted/30 border-t border-border">
                            <td colSpan={2} className="px-4 py-2 font-semibold text-xs uppercase tracking-wide text-muted-foreground">{l.name}</td>
                        </tr>
                    ) : (
                        <tr key={i} className="border-t border-border hover:bg-muted/10">
                            <td className="px-6 py-2">{l.name}</td>
                            <td className={`px-4 py-2 text-right font-mono ${l.amount < 0 ? 'text-red-600' : 'text-green-600'}`}>
                                {fmt(l.amount, true)}
                            </td>
                        </tr>
                    )
                )}
                <tr className={`border-t-2 border-border ${total >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
                    <td className="px-4 py-3 font-bold">Net Cash from {title.split(' ').slice(-1)[0]}</td>
                    <td className={`px-4 py-3 text-right font-mono font-bold ${total >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {fmt(total, true)}
                    </td>
                </tr>
                </tbody>
            </table>
        </div>
    );
}

export default function CashFlowPage() {
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate]     = useState('');

    const netOperating  = operating.filter(l => !l.isGroup).reduce((s, l) => s + l.amount, 0);
    const netInvesting  = investing.reduce((s, l) => s + l.amount, 0);
    const netFinancing  = financing.reduce((s, l) => s + l.amount, 0);
    const netCashChange = netOperating + netInvesting + netFinancing;
    const openingCash   = 710000;
    const closingCash   = openingCash + netCashChange;

    return (
        <AppLayout>
            <PageHeader
                title="Cash Flow Statement"
                description="Sources and uses of cash across operating, investing and financing activities"
                children={<Button variant="outline"><Download className="h-4 w-4 mr-2" /> Export</Button>}
            />

            <Card className="mb-6">
                <CardContent className="pt-5">
                    <div className="flex flex-wrap items-center gap-4">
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

            {/* Summary cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <Card><CardContent className="pt-5">
                    <p className="text-xs text-muted-foreground mb-1">Operating</p>
                    <p className={`text-xl font-bold ${netOperating >= 0 ? 'text-green-600' : 'text-red-600'}`}>{fmt(netOperating, true)}</p>
                </CardContent></Card>
                <Card><CardContent className="pt-5">
                    <p className="text-xs text-muted-foreground mb-1">Investing</p>
                    <p className={`text-xl font-bold ${netInvesting >= 0 ? 'text-green-600' : 'text-red-600'}`}>{fmt(netInvesting, true)}</p>
                </CardContent></Card>
                <Card><CardContent className="pt-5">
                    <p className="text-xs text-muted-foreground mb-1">Financing</p>
                    <p className={`text-xl font-bold ${netFinancing >= 0 ? 'text-green-600' : 'text-red-600'}`}>{fmt(netFinancing, true)}</p>
                </CardContent></Card>
                <Card><CardContent className="pt-5">
                    <p className="text-xs text-muted-foreground mb-1">Net Change</p>
                    <p className={`text-xl font-bold ${netCashChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>{fmt(netCashChange, true)}</p>
                </CardContent></Card>
            </div>

            <div className="space-y-6">
                <CashFlowSection title="Operating Activities"  lines={operating}  icon={ArrowUpCircle}   color="bg-blue-600"   />
                <CashFlowSection title="Investing Activities"  lines={investing}  icon={Minus}           color="bg-orange-600" />
                <CashFlowSection title="Financing Activities"  lines={financing}  icon={ArrowDownCircle} color="bg-purple-600" />

                {/* Cash reconciliation */}
                <div className="rounded-xl border-2 border-primary overflow-hidden bg-card">
                    <div className="bg-primary text-primary-foreground px-4 py-3 font-bold">Cash Position Summary</div>
                    <table className="w-full text-sm">
                        <tbody>
                        <tr className="border-b border-border"><td className="px-4 py-3">Opening Cash Balance</td><td className="px-4 py-3 text-right font-mono font-medium">Rs {openingCash.toLocaleString('en-NP')}</td></tr>
                        <tr className="border-b border-border"><td className="px-4 py-3">Net Cash from Operating</td><td className={`px-4 py-3 text-right font-mono ${netOperating >= 0 ? 'text-green-600' : 'text-red-600'}`}>{fmt(netOperating, true)}</td></tr>
                        <tr className="border-b border-border"><td className="px-4 py-3">Net Cash from Investing</td><td className={`px-4 py-3 text-right font-mono ${netInvesting >= 0 ? 'text-green-600' : 'text-red-600'}`}>{fmt(netInvesting, true)}</td></tr>
                        <tr className="border-b border-border"><td className="px-4 py-3">Net Cash from Financing</td><td className={`px-4 py-3 text-right font-mono ${netFinancing >= 0 ? 'text-green-600' : 'text-red-600'}`}>{fmt(netFinancing, true)}</td></tr>
                        <tr className="bg-primary/10 border-t-2 border-primary">
                            <td className="px-4 py-4 font-bold text-base">Closing Cash Balance</td>
                            <td className="px-4 py-4 text-right font-mono font-bold text-xl text-primary">Rs {closingCash.toLocaleString('en-NP', { minimumFractionDigits: 2 })}</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}