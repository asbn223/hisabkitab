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
import { FileText, Plus, Eye, CheckCircle, Send, Download } from 'lucide-react';

type TDSReturnStatus = 'draft' | 'filed' | 'paid' | 'closed';

interface TDSReturnDeductionLine {
    party_name: string;
    party_pan: string;
    section: string;
    base_amount: number;
    tds_amount: number;
}

interface TDSReturn {
    id: number;
    return_number: string;
    return_type: '92' | 'other';
    year_month: string;
    period: string;
    total_deducted: string;
    total_deposit: string;
    total_payable: string;
    status: TDSReturnStatus;
    filed_at: string | null;
    filed_by: string;
    ird_acknowledgement: string;
    lines: TDSReturnDeductionLine[];
}

const statusConfig: Record<TDSReturnStatus, string> = {
    draft:  'bg-gray-100 text-gray-600',
    filed:  'bg-blue-100 text-blue-700',
    paid:   'bg-green-100 text-green-700',
    closed: 'bg-purple-100 text-purple-700',
};

const typeLabels: Record<string, string> = {
    '92':   'Salary TDS (Sec 92)',
    'other':'Other TDS (Sec 88-95)',
};

const mockReturns: TDSReturn[] = [
    {
        id: 1, return_number: 'TDSR-2081-001', return_type: 'other',
        year_month: '2081-01', period: '2081-01-01 to 2081-01-30',
        total_deducted: '21050.00', total_deposit: '21050.00', total_payable: '21050.00',
        status: 'paid', filed_at: '2024-05-07T10:00:00Z', filed_by: 'admin',
        ird_acknowledgement: 'IRD-TDS-2081-00123',
        lines: [
            { party_name: 'Tech Supplies Pvt Ltd', party_pan: '302145678', section: 'Sec 88', base_amount: 720000, tds_amount: 10800 },
            { party_name: 'Apex Consulting Pvt Ltd', party_pan: '302999888', section: 'Sec 93', base_amount: 50000, tds_amount: 7500 },
            { party_name: 'Network Solutions Nepal', party_pan: '302111222', section: 'Sec 88', base_amount: 150000, tds_amount: 2250 },
            { party_name: 'Shree Properties', party_pan: '300876543', section: 'Sec 91', base_amount: 35000, tds_amount: 3500 },
        ],
    },
    {
        id: 2, return_number: 'TDSR-2081-002', return_type: '92',
        year_month: '2081-01', period: '2081-01-01 to 2081-01-30',
        total_deducted: '8500.00', total_deposit: '0.00', total_payable: '8500.00',
        status: 'draft', filed_at: null, filed_by: '', ird_acknowledgement: '',
        lines: [
            { party_name: 'Ramesh Kumar Sharma', party_pan: '301234567', section: 'Sec 92', base_amount: 85000, tds_amount: 8500 },
        ],
    },
];

const fmt = (v: string | number) => {
    const n = typeof v === 'string' ? parseFloat(v) : v;
    return `Rs ${n.toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;
};

export default function TDSReturnsPage() {
    const [returns, setReturns] = useState<TDSReturn[]>(mockReturns);
    const [selected, setSelected] = useState<TDSReturn | null>(null);
    const [filing, setFiling] = useState(false);

    const handleFile = (r: TDSReturn) => {
        setFiling(true);
        setTimeout(() => {
            const ack = `IRD-TDS-2081-${String(Date.now()).slice(-5)}`;
            setReturns(prev => prev.map(x => x.id === r.id
                ? { ...x, status: 'filed', filed_at: new Date().toISOString(), filed_by: 'admin', ird_acknowledgement: ack }
                : x
            ));
            setSelected(prev => prev ? { ...prev, status: 'filed', ird_acknowledgement: ack } : null);
            setFiling(false);
        }, 900);
    };

    const totalPayable = returns.reduce((s, r) => s + parseFloat(r.total_payable), 0);

    const columns = [
        {
            key: 'return_number',
            header: 'Return #',
            render: (r: TDSReturn) => (
                <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <button className="font-mono font-medium text-primary hover:underline" onClick={() => setSelected(r)}>
                        {r.return_number}
                    </button>
                </div>
            ),
        },
        {
            key: 'type',
            header: 'Type',
            render: (r: TDSReturn) => (
                <Badge className="bg-indigo-100 text-indigo-700 text-xs">{typeLabels[r.return_type]}</Badge>
            ),
        },
        {
            key: 'period',
            header: 'Period',
            render: (r: TDSReturn) => <span className="text-sm">{r.year_month}</span>,
        },
        {
            key: 'total_deducted',
            header: 'Total Deducted',
            render: (r: TDSReturn) => <span className="font-mono text-sm">{fmt(r.total_deducted)}</span>,
        },
        {
            key: 'total_payable',
            header: 'Payable',
            render: (r: TDSReturn) => (
                <span className={`font-mono font-semibold text-sm ${parseFloat(r.total_payable) > 0 && r.status !== 'paid' ? 'text-red-600' : 'text-green-600'}`}>
                    {fmt(r.total_payable)}
                </span>
            ),
        },
        {
            key: 'status',
            header: 'Status',
            render: (r: TDSReturn) => <Badge className={`${statusConfig[r.status]} text-xs capitalize`}>{r.status}</Badge>,
        },
        {
            key: 'ird',
            header: 'IRD Ref.',
            render: (r: TDSReturn) => (
                <span className="font-mono text-xs text-muted-foreground">{r.ird_acknowledgement || '—'}</span>
            ),
        },
        {
            key: 'actions',
            header: '',
            render: (r: TDSReturn) => (
                <Button size="sm" variant="ghost" onClick={() => setSelected(r)}><Eye className="h-4 w-4" /></Button>
            ),
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="TDS Returns"
                description="Quarterly TDS return filing for salary and other deductions"
                children={<Button><Plus className="h-4 w-4 mr-2" /> Generate Return</Button>}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                    <CardContent className="pt-5">
                        <p className="text-xs text-muted-foreground mb-1">Total TDS Payable</p>
                        <p className="text-2xl font-bold text-red-600">{fmt(totalPayable.toFixed(2))}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5">
                        <p className="text-xs text-muted-foreground mb-1">Pending Filing</p>
                        <p className="text-2xl font-bold">{returns.filter(r => r.status === 'draft').length}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5">
                        <p className="text-xs text-muted-foreground mb-1">Filed Returns</p>
                        <p className="text-2xl font-bold text-green-600">{returns.filter(r => ['filed', 'paid', 'closed'].includes(r.status)).length}</p>
                    </CardContent>
                </Card>
            </div>

            <DataTable columns={columns} data={returns} />

            <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>{selected?.return_number} — {typeLabels[selected?.return_type ?? 'other']}</DialogTitle>
                        <DialogDescription>Period: {selected?.period}</DialogDescription>
                    </DialogHeader>
                    {selected && (
                        <div className="space-y-4">
                            {selected.ird_acknowledgement && (
                                <div className="flex items-center gap-2 bg-green-50 text-green-700 rounded-lg px-3 py-2 text-sm">
                                    <CheckCircle className="h-4 w-4" />
                                    IRD Acknowledgement: <span className="font-mono font-medium">{selected.ird_acknowledgement}</span>
                                </div>
                            )}

                            {/* Deduction lines */}
                            <div className="rounded-lg border border-border overflow-hidden">
                                <table className="w-full text-sm">
                                    <thead className="bg-muted/50">
                                    <tr>
                                        <th className="text-left px-4 py-2 font-medium">Party</th>
                                        <th className="text-left px-4 py-2 font-medium">PAN</th>
                                        <th className="text-left px-4 py-2 font-medium">Section</th>
                                        <th className="text-right px-4 py-2 font-medium">Base Amount</th>
                                        <th className="text-right px-4 py-2 font-medium">TDS</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {selected.lines.map((line, i) => (
                                        <tr key={i} className="border-t border-border">
                                            <td className="px-4 py-2 font-medium">{line.party_name}</td>
                                            <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{line.party_pan}</td>
                                            <td className="px-4 py-2"><Badge className="bg-purple-100 text-purple-700 text-xs">{line.section}</Badge></td>
                                            <td className="px-4 py-2 text-right font-mono">{fmt(line.base_amount)}</td>
                                            <td className="px-4 py-2 text-right font-mono font-semibold text-red-600">{fmt(line.tds_amount)}</td>
                                        </tr>
                                    ))}
                                    <tr className="border-t-2 border-border bg-muted/30">
                                        <td colSpan={4} className="px-4 py-2 font-bold">Total TDS</td>
                                        <td className="px-4 py-2 text-right font-mono font-bold text-red-600">{fmt(selected.total_payable)}</td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div className="flex justify-end gap-2">
                                <Button variant="outline" size="sm">
                                    <Download className="h-4 w-4 mr-2" /> Download
                                </Button>
                                {selected.status === 'draft' && (
                                    <Button onClick={() => handleFile(selected)} disabled={filing}>
                                        <Send className="h-4 w-4 mr-2" />
                                        {filing ? 'Filing…' : 'File Return'}
                                    </Button>
                                )}
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}