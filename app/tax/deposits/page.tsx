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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Landmark, Plus, Receipt } from 'lucide-react';

type TaxType = 'vat' | 'tds_salary' | 'tds_other' | 'income_tax' | 'excise' | 'customs';
type PaymentMode = 'online' | 'voucher' | 'cheque' | 'cash';

interface TaxDeposit {
    id: number;
    deposit_number: string;
    tax_type: TaxType;
    date: string;
    bs_date: string;
    principal_amount: string;
    interest_amount: string;
    penalty_amount: string;
    total_amount: string;
    payment_mode: PaymentMode;
    bank_name: string;
    bank_voucher_no: string;
    ird_reference: string;
    period: string;
}

const taxTypeConfig: Record<TaxType, { label: string; color: string }> = {
    vat:        { label: 'VAT',           color: 'bg-blue-100 text-blue-700'   },
    tds_salary: { label: 'TDS - Salary',  color: 'bg-purple-100 text-purple-700' },
    tds_other:  { label: 'TDS - Other',   color: 'bg-indigo-100 text-indigo-700' },
    income_tax: { label: 'Income Tax',    color: 'bg-red-100 text-red-700'     },
    excise:     { label: 'Excise Duty',   color: 'bg-orange-100 text-orange-700' },
    customs:    { label: 'Customs Duty',  color: 'bg-amber-100 text-amber-700' },
};

const paymentModeLabels: Record<PaymentMode, string> = {
    online:  'Online Banking',
    voucher: 'Bank Voucher',
    cheque:  'Cheque',
    cash:    'Cash',
};

const mockDeposits: TaxDeposit[] = [
    { id: 1, deposit_number: 'TAXDEP-2081-001', tax_type: 'vat', date: '2024-04-25', bs_date: '2081-01-12', principal_amount: '29900.00', interest_amount: '0.00', penalty_amount: '0.00', total_amount: '29900.00', payment_mode: 'online', bank_name: 'NMB Bank', bank_voucher_no: 'NMB-20240425-001', ird_reference: 'IRD-VAT-DEP-001', period: '2081-01' },
    { id: 2, deposit_number: 'TAXDEP-2081-002', tax_type: 'tds_other', date: '2024-05-07', bs_date: '2081-01-24', principal_amount: '21050.00', interest_amount: '0.00', penalty_amount: '0.00', total_amount: '21050.00', payment_mode: 'voucher', bank_name: 'Global IME Bank', bank_voucher_no: 'GIM-20240507-003', ird_reference: 'IRD-TDS-DEP-002', period: '2081-01' },
    { id: 3, deposit_number: 'TAXDEP-2081-003', tax_type: 'tds_salary', date: '2024-05-07', bs_date: '2081-01-24', principal_amount: '8500.00', interest_amount: '0.00', penalty_amount: '0.00', total_amount: '8500.00', payment_mode: 'online', bank_name: 'NMB Bank', bank_voucher_no: 'NMB-20240507-002', ird_reference: 'IRD-TDS-DEP-003', period: '2081-01' },
    { id: 4, deposit_number: 'TAXDEP-2081-004', tax_type: 'vat', date: '2024-05-25', bs_date: '2081-02-12', principal_amount: '27300.00', interest_amount: '0.00', penalty_amount: '0.00', total_amount: '27300.00', payment_mode: 'online', bank_name: 'NMB Bank', bank_voucher_no: 'NMB-20240525-001', ird_reference: 'IRD-VAT-DEP-004', period: '2081-02' },
];

type NewDepositForm = {
    tax_type: TaxType;
    date: string;
    principal_amount: string;
    interest_amount: string;
    penalty_amount: string;
    payment_mode: PaymentMode;
    bank_name: string;
    bank_voucher_no: string;
    ird_reference: string;
    period: string;
};

const fmt = (v: string) => `Rs ${parseFloat(v).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

export default function TaxDepositsPage() {
    const [deposits, setDeposits] = useState<TaxDeposit[]>(mockDeposits);
    const [showAdd, setShowAdd] = useState(false);
    const [typeFilter, setTypeFilter] = useState<TaxType | 'all'>('all');
    const [form, setForm] = useState<NewDepositForm>({
        tax_type: 'vat', date: '', principal_amount: '', interest_amount: '0',
        penalty_amount: '0', payment_mode: 'online', bank_name: '',
        bank_voucher_no: '', ird_reference: '', period: '',
    });

    const filtered = typeFilter === 'all' ? deposits : deposits.filter(d => d.tax_type === typeFilter);
    const totalDeposited = deposits.reduce((s, d) => s + parseFloat(d.total_amount), 0);

    const handleAdd = () => {
        if (!form.principal_amount || !form.date) return;
        const principal = parseFloat(form.principal_amount);
        const interest = parseFloat(form.interest_amount || '0');
        const penalty = parseFloat(form.penalty_amount || '0');
        const next: TaxDeposit = {
            id: deposits.length + 1,
            deposit_number: `TAXDEP-2081-${String(deposits.length + 1).padStart(3, '0')}`,
            tax_type: form.tax_type,
            date: form.date,
            bs_date: '2081-01-12',
            principal_amount: principal.toFixed(2),
            interest_amount: interest.toFixed(2),
            penalty_amount: penalty.toFixed(2),
            total_amount: (principal + interest + penalty).toFixed(2),
            payment_mode: form.payment_mode,
            bank_name: form.bank_name,
            bank_voucher_no: form.bank_voucher_no,
            ird_reference: form.ird_reference,
            period: form.period,
        };
        setDeposits([next, ...deposits]);
        setShowAdd(false);
        setForm({ tax_type: 'vat', date: '', principal_amount: '', interest_amount: '0', penalty_amount: '0', payment_mode: 'online', bank_name: '', bank_voucher_no: '', ird_reference: '', period: '' });
    };

    const columns = [
        {
            key: 'deposit_number',
            header: 'Deposit #',
            render: (d: TaxDeposit) => (
                <div className="flex items-center gap-2">
                    <Landmark className="h-4 w-4 text-muted-foreground" />
                    <span className="font-mono font-medium text-sm">{d.deposit_number}</span>
                </div>
            ),
        },
        {
            key: 'tax_type',
            header: 'Tax Type',
            render: (d: TaxDeposit) => {
                const cfg = taxTypeConfig[d.tax_type];
                return <Badge className={`${cfg.color} text-xs`}>{cfg.label}</Badge>;
            },
        },
        {
            key: 'period',
            header: 'Period',
            render: (d: TaxDeposit) => <span className="text-sm font-mono">{d.period}</span>,
        },
        {
            key: 'date',
            header: 'Deposit Date',
            render: (d: TaxDeposit) => (
                <div>
                    <p className="text-sm">{d.date}</p>
                    <p className="text-xs text-muted-foreground">{d.bs_date}</p>
                </div>
            ),
        },
        {
            key: 'amounts',
            header: 'Principal / Interest / Penalty',
            render: (d: TaxDeposit) => (
                <div className="text-sm space-y-0.5">
                    <p className="font-mono">{fmt(d.principal_amount)}</p>
                    {parseFloat(d.interest_amount) > 0 && <p className="text-xs text-orange-600 font-mono">+{fmt(d.interest_amount)} interest</p>}
                    {parseFloat(d.penalty_amount) > 0 && <p className="text-xs text-red-600 font-mono">+{fmt(d.penalty_amount)} penalty</p>}
                </div>
            ),
        },
        {
            key: 'total_amount',
            header: 'Total',
            render: (d: TaxDeposit) => <span className="font-mono font-bold text-sm">{fmt(d.total_amount)}</span>,
        },
        {
            key: 'payment',
            header: 'Payment',
            render: (d: TaxDeposit) => (
                <div>
                    <p className="text-sm">{paymentModeLabels[d.payment_mode]}</p>
                    <p className="text-xs text-muted-foreground font-mono">{d.bank_voucher_no}</p>
                </div>
            ),
        },
        {
            key: 'ird_reference',
            header: 'IRD Ref.',
            render: (d: TaxDeposit) => <span className="font-mono text-xs text-muted-foreground">{d.ird_reference || '—'}</span>,
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="Tax Deposits"
                description="Tax payments made to IRD (VAT, TDS, Income Tax)"
                children={
                    <Button onClick={() => setShowAdd(true)}>
                        <Plus className="h-4 w-4 mr-2" /> Record Deposit
                    </Button>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded-lg"><Landmark className="h-5 w-5 text-blue-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Total Deposited</p><p className="text-xl font-bold">{fmt(totalDeposited.toFixed(2))}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-purple-50 rounded-lg"><Receipt className="h-5 w-5 text-purple-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Total Transactions</p><p className="text-xl font-bold">{deposits.length}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5">
                        <p className="text-xs text-muted-foreground mb-2">By Tax Type</p>
                        <div className="flex flex-wrap gap-1">
                            {Object.entries(taxTypeConfig).map(([key, cfg]) => {
                                const count = deposits.filter(d => d.tax_type === key).length;
                                return count > 0 ? (
                                    <Badge key={key} className={`${cfg.color} text-xs`}>{cfg.label}: {count}</Badge>
                                ) : null;
                            })}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="flex gap-3 mb-4">
                <Select value={typeFilter} onValueChange={v => setTypeFilter(v as TaxType | 'all')}>
                    <SelectTrigger className="w-48">
                        <SelectValue placeholder="Filter by tax type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        {Object.entries(taxTypeConfig).map(([key, cfg]) => (
                            <SelectItem key={key} value={key}>{cfg.label}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <DataTable columns={columns} data={filtered} />

            <Dialog open={showAdd} onOpenChange={setShowAdd}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Record Tax Deposit</DialogTitle>
                        <DialogDescription>Record a tax payment made to IRD.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 pt-2">
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-sm font-medium mb-1">Tax Type</label>
                                <Select value={form.tax_type} onValueChange={v => setForm({ ...form, tax_type: v as TaxType })}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        {Object.entries(taxTypeConfig).map(([k, cfg]) => (
                                            <SelectItem key={k} value={k}>{cfg.label}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Period (YYYY-MM)</label>
                                <input className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" placeholder="2081-01" value={form.period} onChange={e => setForm({ ...form, period: e.target.value })} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-sm font-medium mb-1">Deposit Date</label>
                                <input type="date" className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Payment Mode</label>
                                <Select value={form.payment_mode} onValueChange={v => setForm({ ...form, payment_mode: v as PaymentMode })}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        {Object.entries(paymentModeLabels).map(([k, l]) => (
                                            <SelectItem key={k} value={k}>{l}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            <div>
                                <label className="block text-sm font-medium mb-1">Principal (Rs)</label>
                                <input type="number" className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form.principal_amount} onChange={e => setForm({ ...form, principal_amount: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Interest (Rs)</label>
                                <input type="number" className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form.interest_amount} onChange={e => setForm({ ...form, interest_amount: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Penalty (Rs)</label>
                                <input type="number" className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form.penalty_amount} onChange={e => setForm({ ...form, penalty_amount: e.target.value })} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-sm font-medium mb-1">Bank Name</label>
                                <input className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form.bank_name} onChange={e => setForm({ ...form, bank_name: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Voucher No.</label>
                                <input className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form.bank_voucher_no} onChange={e => setForm({ ...form, bank_voucher_no: e.target.value })} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">IRD Reference</label>
                            <input className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form.ird_reference} onChange={e => setForm({ ...form, ird_reference: e.target.value })} />
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
                            <Button onClick={handleAdd}>Record Deposit</Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}