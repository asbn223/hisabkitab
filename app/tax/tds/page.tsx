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
import { Plus, CheckCircle, Clock, AlertCircle, Percent, Eye } from 'lucide-react';

interface TDSDeduction {
    id: number;
    document_number: string;
    source_type: string;
    party_name: string;
    party_pan: string;
    section_code: string;
    section_label: string;
    date: string;
    bs_date: string;
    base_amount: string;
    tds_rate: string;
    tds_amount: string;
    net_amount: string;
    is_deposited: boolean;
    deposited_date: string | null;
    deposit_voucher_no: string;
}

const sectionLabels: Record<string, string> = {
    '88': 'Sec 88 - Contract',
    '89': 'Sec 89 - Service',
    '90': 'Sec 90 - Interest/Dividend',
    '91': 'Sec 91 - Rent',
    '92': 'Sec 92 - Salary',
    '93': 'Sec 93 - Consultation',
    '94': 'Sec 94 - Commission',
    '95': 'Sec 95 - Royalty',
};

const mockDeductions: TDSDeduction[] = [
    { id: 1, document_number: 'BILL-2081-00001', source_type: 'supplier_bill', party_name: 'Tech Supplies Pvt Ltd', party_pan: '302145678', section_code: '88', section_label: sectionLabels['88'], date: '2024-04-16', bs_date: '2081-01-03', base_amount: '720000.00', tds_rate: '1.50', tds_amount: '10800.00', net_amount: '709200.00', is_deposited: true, deposited_date: '2024-04-25', deposit_voucher_no: 'VCH-001' },
    { id: 2, document_number: 'SAL-2081-04', source_type: 'salary', party_name: 'Ramesh Kumar Sharma', party_pan: '301234567', section_code: '92', section_label: sectionLabels['92'], date: '2024-04-30', bs_date: '2081-01-17', base_amount: '85000.00', tds_rate: '10.00', tds_amount: '8500.00', net_amount: '76500.00', is_deposited: true, deposited_date: '2024-05-07', deposit_voucher_no: 'VCH-002' },
    { id: 3, document_number: 'CONSULT-2024-05', source_type: 'supplier_bill', party_name: 'Apex Consulting Pvt Ltd', party_pan: '302999888', section_code: '93', section_label: sectionLabels['93'], date: '2024-04-20', bs_date: '2081-01-07', base_amount: '50000.00', tds_rate: '15.00', tds_amount: '7500.00', net_amount: '42500.00', is_deposited: false, deposited_date: null, deposit_voucher_no: '' },
    { id: 4, document_number: 'RENT-2024-04', source_type: 'expense', party_name: 'Shree Properties', party_pan: '300876543', section_code: '91', section_label: sectionLabels['91'], date: '2024-04-01', bs_date: '2080-12-19', base_amount: '35000.00', tds_rate: '10.00', tds_amount: '3500.00', net_amount: '31500.00', is_deposited: false, deposited_date: null, deposit_voucher_no: '' },
    { id: 5, document_number: 'BILL-2081-00003', source_type: 'supplier_bill', party_name: 'Network Solutions Nepal', party_pan: '302111222', section_code: '88', section_label: sectionLabels['88'], date: '2024-04-20', bs_date: '2081-01-07', base_amount: '150000.00', tds_rate: '1.50', tds_amount: '2250.00', net_amount: '147750.00', is_deposited: false, deposited_date: null, deposit_voucher_no: '' },
];

const fmt = (v: string) => `Rs ${parseFloat(v).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

export default function TDSDeductionsPage() {
    const [deductions, setDeductions] = useState<TDSDeduction[]>(mockDeductions);
    const [selected, setSelected] = useState<TDSDeduction | null>(null);
    const [depositForm, setDepositForm] = useState({ date: '', voucher_no: '' });
    const [depositing, setDepositing] = useState(false);

    const pending = deductions.filter(d => !d.is_deposited);
    const pendingAmount = pending.reduce((s, d) => s + parseFloat(d.tds_amount), 0);
    const totalDeducted = deductions.reduce((s, d) => s + parseFloat(d.tds_amount), 0);

    const handleMarkDeposited = (d: TDSDeduction) => {
        if (!depositForm.date) return;
        setDepositing(true);
        setTimeout(() => {
            setDeductions(prev => prev.map(x => x.id === d.id
                ? { ...x, is_deposited: true, deposited_date: depositForm.date, deposit_voucher_no: depositForm.voucher_no }
                : x
            ));
            setSelected(null);
            setDepositForm({ date: '', voucher_no: '' });
            setDepositing(false);
        }, 700);
    };

    const columns = [
        {
            key: 'document_number',
            header: 'Document',
            render: (d: TDSDeduction) => (
                <div>
                    <button className="font-mono text-sm text-primary hover:underline" onClick={() => setSelected(d)}>
                        {d.document_number}
                    </button>
                    <p className="text-xs text-muted-foreground capitalize">{d.source_type.replace('_', ' ')}</p>
                </div>
            ),
        },
        {
            key: 'party',
            header: 'Party',
            render: (d: TDSDeduction) => (
                <div>
                    <p className="text-sm font-medium">{d.party_name}</p>
                    <p className="text-xs text-muted-foreground font-mono">PAN: {d.party_pan}</p>
                </div>
            ),
        },
        {
            key: 'section',
            header: 'Section',
            render: (d: TDSDeduction) => (
                <Badge className="bg-purple-100 text-purple-700 text-xs">{d.section_label}</Badge>
            ),
        },
        {
            key: 'date',
            header: 'Date',
            render: (d: TDSDeduction) => <span className="text-sm">{d.date}</span>,
        },
        {
            key: 'base_amount',
            header: 'Base Amount',
            render: (d: TDSDeduction) => <span className="font-mono text-sm">{fmt(d.base_amount)}</span>,
        },
        {
            key: 'tds',
            header: 'TDS',
            render: (d: TDSDeduction) => (
                <div>
                    <span className="font-mono font-semibold text-sm text-red-600">{fmt(d.tds_amount)}</span>
                    <p className="text-xs text-muted-foreground">{d.tds_rate}%</p>
                </div>
            ),
        },
        {
            key: 'status',
            header: 'Deposited',
            render: (d: TDSDeduction) => d.is_deposited
                ? <Badge className="bg-green-100 text-green-700 text-xs flex items-center gap-1 w-fit"><CheckCircle className="h-3 w-3" /> Yes</Badge>
                : <Badge className="bg-red-100 text-red-700 text-xs flex items-center gap-1 w-fit"><Clock className="h-3 w-3" /> Pending</Badge>,
        },
        {
            key: 'actions',
            header: '',
            render: (d: TDSDeduction) => (
                <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => setSelected(d)}><Eye className="h-4 w-4" /></Button>
                    {!d.is_deposited && (
                        <Button size="sm" variant="outline" className="text-xs" onClick={() => setSelected(d)}>
                            Deposit
                        </Button>
                    )}
                </div>
            ),
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="TDS Deductions"
                description="Tax Deducted at Source records and deposit tracking"
                children={<Button><Plus className="h-4 w-4 mr-2" /> Record TDS</Button>}
            />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-purple-50 rounded-lg"><Percent className="h-5 w-5 text-purple-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Total Deducted</p><p className="text-xl font-bold">{fmt(totalDeducted.toFixed(2))}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-red-50 rounded-lg"><AlertCircle className="h-5 w-5 text-red-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Pending Deposit</p><p className="text-xl font-bold text-red-600">{fmt(pendingAmount.toFixed(2))}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-orange-50 rounded-lg"><Clock className="h-5 w-5 text-orange-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Undeposited</p><p className="text-xl font-bold text-orange-600">{pending.length}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-green-50 rounded-lg"><CheckCircle className="h-5 w-5 text-green-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Deposited</p><p className="text-xl font-bold text-green-600">{deductions.length - pending.length}</p></div>
                    </CardContent>
                </Card>
            </div>

            <DataTable columns={columns} data={deductions} />

            <Dialog open={!!selected} onOpenChange={() => { setSelected(null); setDepositForm({ date: '', voucher_no: '' }); }}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>TDS Deduction — {selected?.document_number}</DialogTitle>
                        <DialogDescription>{selected?.party_name} | PAN: {selected?.party_pan}</DialogDescription>
                    </DialogHeader>
                    {selected && (
                        <div className="space-y-4">
                            <div className="rounded-lg border border-border overflow-hidden text-sm">
                                <table className="w-full">
                                    <tbody>
                                    <tr className="border-b border-border"><td className="px-4 py-2 text-muted-foreground">Section</td><td className="px-4 py-2 text-right">{selected.section_label}</td></tr>
                                    <tr className="border-b border-border"><td className="px-4 py-2 text-muted-foreground">Base Amount</td><td className="px-4 py-2 text-right font-mono">{fmt(selected.base_amount)}</td></tr>
                                    <tr className="border-b border-border"><td className="px-4 py-2 text-muted-foreground">TDS Rate</td><td className="px-4 py-2 text-right">{selected.tds_rate}%</td></tr>
                                    <tr className="border-b border-border bg-muted/30"><td className="px-4 py-2 font-semibold">TDS Amount</td><td className="px-4 py-2 text-right font-mono font-bold text-red-600">{fmt(selected.tds_amount)}</td></tr>
                                    <tr><td className="px-4 py-2 text-muted-foreground">Net Paid</td><td className="px-4 py-2 text-right font-mono">{fmt(selected.net_amount)}</td></tr>
                                    </tbody>
                                </table>
                            </div>

                            {selected.is_deposited ? (
                                <div className="flex items-center gap-2 bg-green-50 text-green-700 rounded-lg px-3 py-2 text-sm">
                                    <CheckCircle className="h-4 w-4" />
                                    Deposited on {selected.deposited_date} | Voucher: {selected.deposit_voucher_no || '—'}
                                </div>
                            ) : (
                                <div className="space-y-3 border border-orange-200 rounded-lg p-3 bg-orange-50/50">
                                    <p className="text-sm font-medium text-orange-700">Mark as Deposited to IRD</p>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-xs font-medium mb-1">Deposit Date</label>
                                            <input type="date" className="w-full border border-input rounded px-2 py-1.5 text-sm bg-background" value={depositForm.date} onChange={e => setDepositForm(f => ({ ...f, date: e.target.value }))} />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium mb-1">Voucher No.</label>
                                            <input className="w-full border border-input rounded px-2 py-1.5 text-sm bg-background" placeholder="VCH-XXX" value={depositForm.voucher_no} onChange={e => setDepositForm(f => ({ ...f, voucher_no: e.target.value }))} />
                                        </div>
                                    </div>
                                    <Button size="sm" className="w-full" onClick={() => handleMarkDeposited(selected)} disabled={depositing || !depositForm.date}>
                                        {depositing ? 'Saving…' : 'Mark as Deposited'}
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