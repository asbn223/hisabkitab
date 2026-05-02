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
import { CreditCard, Plus, Banknote, Smartphone, Building2, TrendingUp } from 'lucide-react';

type PaymentMethod = 'cash' | 'bank_transfer' | 'cheque' | 'esewa' | 'khalti' | 'connectips' | 'card';

interface InvoicePayment {
    id: number;
    invoice_number: string;
    customer_name: string;
    date: string;
    bs_date: string;
    amount: string;
    method: PaymentMethod;
    reference_number: string;
    notes: string;
}

const methodConfig: Record<PaymentMethod, { label: string; color: string; icon: React.ElementType }> = {
    cash: { label: 'Cash', color: 'bg-green-100 text-green-700', icon: Banknote },
    bank_transfer: { label: 'Bank Transfer', color: 'bg-blue-100 text-blue-700', icon: Building2 },
    cheque: { label: 'Cheque', color: 'bg-purple-100 text-purple-700', icon: CreditCard },
    esewa: { label: 'eSewa', color: 'bg-teal-100 text-teal-700', icon: Smartphone },
    khalti: { label: 'Khalti', color: 'bg-indigo-100 text-indigo-700', icon: Smartphone },
    connectips: { label: 'ConnectIPS', color: 'bg-cyan-100 text-cyan-700', icon: Building2 },
    card: { label: 'Card/POS', color: 'bg-orange-100 text-orange-700', icon: CreditCard },
};

const mockPayments: InvoicePayment[] = [
    { id: 1, invoice_number: 'INV-2081-00001', customer_name: 'ABC Traders Pvt Ltd', date: '2024-04-16', bs_date: '2081-01-03', amount: '113000.00', method: 'bank_transfer', reference_number: 'TXN-20240416-001', notes: '' },
    { id: 2, invoice_number: 'INV-2081-00002', customer_name: 'XYZ Electronics', date: '2024-04-18', bs_date: '2081-01-05', amount: '45000.00', method: 'esewa', reference_number: 'ESEWA-20240418-001', notes: 'Online payment' },
    { id: 3, invoice_number: 'INV-2081-00003', customer_name: 'Global Tech Solutions', date: '2024-04-19', bs_date: '2081-01-06', amount: '230000.00', method: 'cheque', reference_number: 'CHQ-004521', notes: 'NIBL Bank cheque' },
    { id: 4, invoice_number: 'INV-2081-00005', customer_name: 'Sunrise Trading', date: '2024-04-20', bs_date: '2081-01-07', amount: '15000.00', method: 'cash', reference_number: '', notes: 'Cash received at office' },
    { id: 5, invoice_number: 'INV-2081-00007', customer_name: 'Mountain Enterprises', date: '2024-04-21', bs_date: '2081-01-08', amount: '67500.00', method: 'khalti', reference_number: 'KHALTI-20240421-003', notes: '' },
];

type NewPaymentForm = {
    invoice_number: string;
    customer_name: string;
    date: string;
    amount: string;
    method: PaymentMethod;
    reference_number: string;
    notes: string;
};

const formatCurrency = (val: string) =>
    `Rs ${parseFloat(val).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

export default function PaymentsReceivedPage() {
    const [payments, setPayments] = useState<InvoicePayment[]>(mockPayments);
    const [showAdd, setShowAdd] = useState(false);
    const [methodFilter, setMethodFilter] = useState<PaymentMethod | 'all'>('all');
    const [form, setForm] = useState<NewPaymentForm>({
        invoice_number: '',
        customer_name: '',
        date: '',
        amount: '',
        method: 'cash',
        reference_number: '',
        notes: '',
    });

    const filtered = methodFilter === 'all' ? payments : payments.filter(p => p.method === methodFilter);

    const totalAmount = payments.reduce((s, p) => s + parseFloat(p.amount), 0);
    const todayTotal = payments
        .filter(p => p.date === new Date().toISOString().split('T')[0])
        .reduce((s, p) => s + parseFloat(p.amount), 0);

    const handleAdd = () => {
        if (!form.invoice_number || !form.amount) return;
        const next: InvoicePayment = {
            id: payments.length + 1,
            invoice_number: form.invoice_number,
            customer_name: form.customer_name,
            date: form.date || new Date().toISOString().split('T')[0],
            bs_date: '2081-01-08',
            amount: parseFloat(form.amount).toFixed(2),
            method: form.method,
            reference_number: form.reference_number,
            notes: form.notes,
        };
        setPayments([next, ...payments]);
        setForm({ invoice_number: '', customer_name: '', date: '', amount: '', method: 'cash', reference_number: '', notes: '' });
        setShowAdd(false);
    };

    const columns = [
        {
            key: 'date',
            header: 'Date',
            render: (p: InvoicePayment) => (
                <div>
                    <p className="text-sm font-medium">{p.date}</p>
                    <p className="text-xs text-muted-foreground">{p.bs_date}</p>
                </div>
            ),
        },
        {
            key: 'invoice',
            header: 'Invoice',
            render: (p: InvoicePayment) => (
                <span className="font-mono text-sm text-primary">{p.invoice_number}</span>
            ),
        },
        {
            key: 'customer',
            header: 'Customer',
            render: (p: InvoicePayment) => <span className="text-sm font-medium">{p.customer_name}</span>,
        },
        {
            key: 'method',
            header: 'Method',
            render: (p: InvoicePayment) => {
                const cfg = methodConfig[p.method];
                const Icon = cfg.icon;
                return (
                    <Badge className={`${cfg.color} text-xs flex items-center gap-1 w-fit`}>
                        <Icon className="h-3 w-3" /> {cfg.label}
                    </Badge>
                );
            },
        },
        {
            key: 'reference',
            header: 'Reference',
            render: (p: InvoicePayment) => (
                <span className="font-mono text-xs text-muted-foreground">{p.reference_number || '—'}</span>
            ),
        },
        {
            key: 'amount',
            header: 'Amount',
            render: (p: InvoicePayment) => (
                <span className="font-mono font-semibold text-green-600">{formatCurrency(p.amount)}</span>
            ),
        },
        {
            key: 'notes',
            header: 'Notes',
            render: (p: InvoicePayment) => (
                <span className="text-xs text-muted-foreground">{p.notes || '—'}</span>
            ),
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="Payments Received"
                description="All payments collected from customers against invoices"
                children={
                    <Button onClick={() => setShowAdd(true)}>
                        <Plus className="h-4 w-4 mr-2" /> Record Payment
                    </Button>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-50"><TrendingUp className="h-5 w-5 text-green-600" /></div>
                        <div>
                            <p className="text-xs text-muted-foreground">Total Collected</p>
                            <p className="text-xl font-bold text-green-600">{formatCurrency(totalAmount.toFixed(2))}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-50"><CreditCard className="h-5 w-5 text-blue-600" /></div>
                        <div>
                            <p className="text-xs text-muted-foreground">Today&apos;s Collection</p>
                            <p className="text-xl font-bold">{formatCurrency(todayTotal.toFixed(2))}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-purple-50"><Banknote className="h-5 w-5 text-purple-600" /></div>
                        <div>
                            <p className="text-xs text-muted-foreground">Total Transactions</p>
                            <p className="text-xl font-bold">{payments.length}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="flex gap-3 mb-4">
                <Select value={methodFilter} onValueChange={v => setMethodFilter(v as PaymentMethod | 'all')}>
                    <SelectTrigger className="w-48">
                        <SelectValue placeholder="Filter by method" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Methods</SelectItem>
                        {Object.entries(methodConfig).map(([key, cfg]) => (
                            <SelectItem key={key} value={key}>{cfg.label}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <DataTable columns={columns} data={filtered} />

            <Dialog open={showAdd} onOpenChange={setShowAdd}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Record Payment</DialogTitle>
                        <DialogDescription>Record a payment received from a customer.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 pt-2">
                        {(['invoice_number', 'customer_name'] as const).map(field => (
                            <div key={field}>
                                <label className="block text-sm font-medium mb-1 capitalize">{field.replace('_', ' ')}</label>
                                <input className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })} />
                            </div>
                        ))}
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-sm font-medium mb-1">Date</label>
                                <input type="date" className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Amount (Rs)</label>
                                <input type="number" className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Payment Method</label>
                            <Select value={form.method} onValueChange={v => setForm({ ...form, method: v as PaymentMethod })}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    {Object.entries(methodConfig).map(([key, cfg]) => (
                                        <SelectItem key={key} value={key}>{cfg.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Reference Number</label>
                            <input className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" placeholder="Cheque no., txn ID, etc." value={form.reference_number} onChange={e => setForm({ ...form, reference_number: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Notes</label>
                            <textarea className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
                            <Button onClick={handleAdd}>Record Payment</Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}