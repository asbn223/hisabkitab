'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog';
import { Calculator, CheckCircle, FileText, Send, Eye, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

type VATStatus = 'open' | 'processing' | 'filed' | 'paid' | 'closed';

interface VATReturn {
    id: number;
    return_number: string;
    year_month: string;
    fiscal_year: string;
    period_type: string;
    start_date: string;
    end_date: string;
    due_date: string;
    status: VATStatus;
    // Sales
    local_taxable_sales: string;
    local_vat_amount: string;
    local_exempt_sales: string;
    export_zero_rated: string;
    // Purchases
    local_taxable_purchases: string;
    local_vat_paid: string;
    // Calculation
    vat_output: string;
    vat_input: string;
    net_vat_payable: string;
    vat_credit_carried_forward: string;
    is_finalized: boolean;
    ird_reference: string;
}

const statusConfig: Record<VATStatus, { label: string; color: string }> = {
    open:       { label: 'Open',       color: 'bg-blue-100 text-blue-700'   },
    processing: { label: 'Processing', color: 'bg-amber-100 text-amber-700' },
    filed:      { label: 'Filed',      color: 'bg-purple-100 text-purple-700' },
    paid:       { label: 'Paid',       color: 'bg-green-100 text-green-700' },
    closed:     { label: 'Closed',     color: 'bg-gray-100 text-gray-600'   },
};

const mockReturns: VATReturn[] = [
    {
        id: 1, return_number: 'VAT-2081-001', year_month: '2081-01', fiscal_year: '2081/82',
        period_type: 'monthly', start_date: '2081-01-01', end_date: '2081-01-30',
        due_date: '2081-02-25', status: 'paid',
        local_taxable_sales: '850000.00', local_vat_amount: '110500.00', local_exempt_sales: '50000.00',
        export_zero_rated: '0.00',
        local_taxable_purchases: '620000.00', local_vat_paid: '80600.00',
        vat_output: '110500.00', vat_input: '80600.00',
        net_vat_payable: '29900.00', vat_credit_carried_forward: '0.00',
        is_finalized: true, ird_reference: 'IRD-2081-VAT-001234',
    },
    {
        id: 2, return_number: 'VAT-2081-002', year_month: '2081-02', fiscal_year: '2081/82',
        period_type: 'monthly', start_date: '2081-02-01', end_date: '2081-02-28',
        due_date: '2081-03-25', status: 'filed',
        local_taxable_sales: '920000.00', local_vat_amount: '119600.00', local_exempt_sales: '30000.00',
        export_zero_rated: '0.00',
        local_taxable_purchases: '710000.00', local_vat_paid: '92300.00',
        vat_output: '119600.00', vat_input: '92300.00',
        net_vat_payable: '27300.00', vat_credit_carried_forward: '0.00',
        is_finalized: true, ird_reference: 'IRD-2081-VAT-001567',
    },
    {
        id: 3, return_number: 'VAT-2081-003', year_month: '2081-03', fiscal_year: '2081/82',
        period_type: 'monthly', start_date: '2081-03-01', end_date: '2081-03-30',
        due_date: '2081-04-25', status: 'open',
        local_taxable_sales: '780000.00', local_vat_amount: '101400.00', local_exempt_sales: '0.00',
        export_zero_rated: '0.00',
        local_taxable_purchases: '540000.00', local_vat_paid: '70200.00',
        vat_output: '101400.00', vat_input: '70200.00',
        net_vat_payable: '31200.00', vat_credit_carried_forward: '0.00',
        is_finalized: false, ird_reference: '',
    },
];

const fmt = (v: string) => `Rs ${parseFloat(v).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

export default function VATReturnsPage() {
    const [returns, setReturns] = useState<VATReturn[]>(mockReturns);
    const [selected, setSelected] = useState<VATReturn | null>(null);
    const [finalizing, setFinalizing] = useState(false);

    const totalPayable = returns.reduce((s, r) => s + parseFloat(r.net_vat_payable), 0);
    const pendingFiling = returns.filter(r => r.status === 'open').length;
    const overdue = returns.filter(r => r.status === 'open' && new Date(r.due_date.replace(/-/g, '/')) < new Date()).length;

    const handleFinalize = (r: VATReturn) => {
        setFinalizing(true);
        setTimeout(() => {
            setReturns(prev => prev.map(x => x.id === r.id ? { ...x, is_finalized: true, status: 'filed', ird_reference: `IRD-2081-VAT-${Date.now().toString().slice(-6)}` } : x));
            setSelected(prev => prev ? { ...prev, is_finalized: true, status: 'filed' } : null);
            setFinalizing(false);
        }, 900);
    };

    const columns = [
        {
            key: 'return_number',
            header: 'Return #',
            render: (r: VATReturn) => (
                <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <button className="font-mono font-medium text-primary hover:underline" onClick={() => setSelected(r)}>
                        {r.return_number}
                    </button>
                </div>
            ),
        },
        {
            key: 'period',
            header: 'Period',
            render: (r: VATReturn) => (
                <div>
                    <p className="font-medium text-sm">{r.year_month}</p>
                    <p className="text-xs text-muted-foreground capitalize">{r.period_type}</p>
                </div>
            ),
        },
        {
            key: 'due_date',
            header: 'Due Date',
            render: (r: VATReturn) => (
                <span className={`text-sm ${r.status === 'open' && new Date(r.due_date.replace(/-/g, '/')) < new Date() ? 'text-red-600 font-medium' : ''}`}>
                    {r.due_date}
                </span>
            ),
        },
        {
            key: 'vat_output',
            header: 'VAT Output',
            render: (r: VATReturn) => <span className="font-mono text-sm">{fmt(r.vat_output)}</span>,
        },
        {
            key: 'vat_input',
            header: 'VAT Input',
            render: (r: VATReturn) => <span className="font-mono text-sm">{fmt(r.vat_input)}</span>,
        },
        {
            key: 'net_vat_payable',
            header: 'Net Payable',
            render: (r: VATReturn) => (
                <span className={`font-mono font-semibold text-sm ${parseFloat(r.net_vat_payable) > 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {fmt(r.net_vat_payable)}
                </span>
            ),
        },
        {
            key: 'status',
            header: 'Status',
            render: (r: VATReturn) => {
                const cfg = statusConfig[r.status];
                return <Badge className={`${cfg.color} text-xs`}>{cfg.label}</Badge>;
            },
        },
        {
            key: 'actions',
            header: '',
            render: (r: VATReturn) => (
                <Button size="sm" variant="ghost" onClick={() => setSelected(r)}><Eye className="h-4 w-4" /></Button>
            ),
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="VAT Returns"
                description="Monthly / Quarterly VAT return filing and management"
            />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-red-50 rounded-lg"><Calculator className="h-5 w-5 text-red-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Total VAT Payable</p><p className="text-xl font-bold text-red-600">{fmt(totalPayable.toFixed(2))}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded-lg"><FileText className="h-5 w-5 text-blue-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Pending Filing</p><p className="text-xl font-bold">{pendingFiling}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-orange-50 rounded-lg"><AlertCircle className="h-5 w-5 text-orange-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Overdue</p><p className="text-xl font-bold text-orange-600">{overdue}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-green-50 rounded-lg"><CheckCircle className="h-5 w-5 text-green-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Filed This Year</p><p className="text-xl font-bold">{returns.filter(r => r.is_finalized).length}</p></div>
                    </CardContent>
                </Card>
            </div>

            <DataTable columns={columns} data={returns} />

            {/* Detail Dialog */}
            <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>{selected?.return_number} — {selected?.year_month}</DialogTitle>
                        <DialogDescription>
                            Period: {selected?.start_date} to {selected?.end_date} | Due: {selected?.due_date}
                        </DialogDescription>
                    </DialogHeader>
                    {selected && (
                        <div className="space-y-4">
                            {selected.ird_reference && (
                                <div className="flex items-center gap-2 text-sm bg-green-50 text-green-700 rounded-lg px-3 py-2">
                                    <CheckCircle className="h-4 w-4" />
                                    IRD Reference: <span className="font-mono font-medium">{selected.ird_reference}</span>
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                                {/* Sales */}
                                <div>
                                    <h3 className="text-sm font-semibold mb-2 flex items-center gap-1">
                                        <TrendingUp className="h-4 w-4 text-green-500" /> Sales Details
                                    </h3>
                                    <div className="rounded-lg border border-border overflow-hidden text-sm">
                                        <table className="w-full">
                                            <tbody>
                                            <tr className="border-b border-border"><td className="px-3 py-1.5 text-muted-foreground">Taxable Sales</td><td className="px-3 py-1.5 text-right font-mono">{fmt(selected.local_taxable_sales)}</td></tr>
                                            <tr className="border-b border-border"><td className="px-3 py-1.5 text-muted-foreground">VAT on Sales</td><td className="px-3 py-1.5 text-right font-mono font-semibold">{fmt(selected.local_vat_amount)}</td></tr>
                                            <tr className="border-b border-border"><td className="px-3 py-1.5 text-muted-foreground">Exempt Sales</td><td className="px-3 py-1.5 text-right font-mono">{fmt(selected.local_exempt_sales)}</td></tr>
                                            <tr><td className="px-3 py-1.5 text-muted-foreground">Zero-Rated</td><td className="px-3 py-1.5 text-right font-mono">{fmt(selected.export_zero_rated)}</td></tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                {/* Purchases */}
                                <div>
                                    <h3 className="text-sm font-semibold mb-2 flex items-center gap-1">
                                        <TrendingDown className="h-4 w-4 text-red-500" /> Purchase Details
                                    </h3>
                                    <div className="rounded-lg border border-border overflow-hidden text-sm">
                                        <table className="w-full">
                                            <tbody>
                                            <tr className="border-b border-border"><td className="px-3 py-1.5 text-muted-foreground">Taxable Purchases</td><td className="px-3 py-1.5 text-right font-mono">{fmt(selected.local_taxable_purchases)}</td></tr>
                                            <tr><td className="px-3 py-1.5 text-muted-foreground">VAT on Purchases</td><td className="px-3 py-1.5 text-right font-mono font-semibold">{fmt(selected.local_vat_paid)}</td></tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            {/* Net Calculation */}
                            <div className="rounded-lg border border-border overflow-hidden text-sm">
                                <table className="w-full">
                                    <tbody>
                                    <tr className="border-b border-border"><td className="px-4 py-2 text-muted-foreground">VAT Output (Sales)</td><td className="px-4 py-2 text-right font-mono">{fmt(selected.vat_output)}</td></tr>
                                    <tr className="border-b border-border"><td className="px-4 py-2 text-muted-foreground">VAT Input (Purchases)</td><td className="px-4 py-2 text-right font-mono">-{fmt(selected.vat_input)}</td></tr>
                                    <tr className="bg-muted/30 border-t-2 border-border">
                                        <td className="px-4 py-2 font-bold">Net VAT Payable</td>
                                        <td className={`px-4 py-2 text-right font-mono font-bold ${parseFloat(selected.net_vat_payable) > 0 ? 'text-red-600' : 'text-green-600'}`}>
                                            {fmt(selected.net_vat_payable)}
                                        </td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>

                            {!selected.is_finalized && (
                                <div className="flex justify-end gap-2">
                                    <Button variant="outline" onClick={() => setSelected(null)}>Close</Button>
                                    <Button onClick={() => handleFinalize(selected)} disabled={finalizing}>
                                        <Send className="h-4 w-4 mr-2" />
                                        {finalizing ? 'Finalizing…' : 'Finalize & Submit to IRD'}
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}