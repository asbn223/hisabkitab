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
import { FileMinus, Plus, Eye } from 'lucide-react';

type CreditNoteStatus = 'draft' | 'applied' | 'cancelled';
type CreditNoteReason = 'return' | 'discount' | 'error' | 'damage' | 'other';

interface CreditNote {
    id: number;
    credit_number: string;
    invoice_number: string;
    customer_name: string;
    date: string;
    bs_date: string;
    subtotal: string;
    vat_amount: string;
    total_amount: string;
    reason: CreditNoteReason;
    reason_notes: string;
    status: CreditNoteStatus;
    ird_synced: boolean;
}

const statusConfig: Record<CreditNoteStatus, string> = {
    draft: 'bg-amber-100 text-amber-700',
    applied: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
};

const reasonLabels: Record<CreditNoteReason, string> = {
    return: 'Goods Return',
    discount: 'Post-sale Discount',
    error: 'Invoice Error',
    damage: 'Damaged Goods',
    other: 'Other',
};

const mockCreditNotes: CreditNote[] = [
    { id: 1, credit_number: 'CN-2081-00001', invoice_number: 'INV-2081-00003', customer_name: 'Global Tech Solutions', date: '2024-04-20', bs_date: '2081-01-07', subtotal: '50000.00', vat_amount: '6500.00', total_amount: '56500.00', reason: 'return', reason_notes: 'Customer returned 2 laptops - defective display', status: 'applied', ird_synced: true },
    { id: 2, credit_number: 'CN-2081-00002', invoice_number: 'INV-2081-00007', customer_name: 'Mountain Enterprises', date: '2024-04-21', bs_date: '2081-01-08', subtotal: '10000.00', vat_amount: '1300.00', total_amount: '11300.00', reason: 'discount', reason_notes: 'Loyalty discount on bulk order', status: 'draft', ird_synced: false },
    { id: 3, credit_number: 'CN-2081-00003', invoice_number: 'INV-2081-00005', customer_name: 'Sunrise Trading', date: '2024-04-22', bs_date: '2081-01-09', subtotal: '5000.00', vat_amount: '650.00', total_amount: '5650.00', reason: 'error', reason_notes: 'Incorrect quantity billed - overbilled by 5 units', status: 'applied', ird_synced: false },
];

type NewCNForm = {
    invoice_number: string;
    customer_name: string;
    date: string;
    subtotal: string;
    vat_amount: string;
    reason: CreditNoteReason;
    reason_notes: string;
};

const formatCurrency = (val: string) =>
    `Rs ${parseFloat(val).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

export default function CreditNotesPage() {
    const [creditNotes, setCreditNotes] = useState<CreditNote[]>(mockCreditNotes);
    const [showAdd, setShowAdd] = useState(false);
    const [selected, setSelected] = useState<CreditNote | null>(null);
    const [form, setForm] = useState<NewCNForm>({
        invoice_number: '',
        customer_name: '',
        date: '',
        subtotal: '',
        vat_amount: '',
        reason: 'return',
        reason_notes: '',
    });

    const totalValue = creditNotes.reduce((s, c) => s + parseFloat(c.total_amount), 0);
    const applied = creditNotes.filter(c => c.status === 'applied').length;

    const handleAdd = () => {
        if (!form.invoice_number || !form.subtotal) return;
        const sub = parseFloat(form.subtotal);
        const vat = parseFloat(form.vat_amount || '0');
        const next: CreditNote = {
            id: creditNotes.length + 1,
            credit_number: `CN-2081-${String(creditNotes.length + 1).padStart(5, '0')}`,
            invoice_number: form.invoice_number,
            customer_name: form.customer_name,
            date: form.date || new Date().toISOString().split('T')[0],
            bs_date: '2081-01-09',
            subtotal: sub.toFixed(2),
            vat_amount: vat.toFixed(2),
            total_amount: (sub + vat).toFixed(2),
            reason: form.reason,
            reason_notes: form.reason_notes,
            status: 'draft',
            ird_synced: false,
        };
        setCreditNotes([next, ...creditNotes]);
        setForm({ invoice_number: '', customer_name: '', date: '', subtotal: '', vat_amount: '', reason: 'return', reason_notes: '' });
        setShowAdd(false);
    };

    const handleApply = (cn: CreditNote) => {
        setCreditNotes(prev => prev.map(c => c.id === cn.id ? { ...c, status: 'applied' } : c));
        setSelected(null);
    };

    const columns = [
        {
            key: 'credit_number',
            header: 'Credit Note #',
            render: (cn: CreditNote) => (
                <div className="flex items-center gap-2">
                    <FileMinus className="h-4 w-4 text-muted-foreground" />
                    <button className="font-mono font-medium text-primary hover:underline" onClick={() => setSelected(cn)}>
                        {cn.credit_number}
                    </button>
                </div>
            ),
        },
        {
            key: 'invoice',
            header: 'Against Invoice',
            render: (cn: CreditNote) => <span className="font-mono text-sm">{cn.invoice_number}</span>,
        },
        {
            key: 'customer',
            header: 'Customer',
            render: (cn: CreditNote) => <span className="text-sm font-medium">{cn.customer_name}</span>,
        },
        {
            key: 'date',
            header: 'Date',
            render: (cn: CreditNote) => (
                <div>
                    <p className="text-sm">{cn.date}</p>
                    <p className="text-xs text-muted-foreground">{cn.bs_date}</p>
                </div>
            ),
        },
        {
            key: 'reason',
            header: 'Reason',
            render: (cn: CreditNote) => (
                <div>
                    <p className="text-sm">{reasonLabels[cn.reason]}</p>
                    {cn.reason_notes && <p className="text-xs text-muted-foreground truncate max-w-[160px]">{cn.reason_notes}</p>}
                </div>
            ),
        },
        {
            key: 'total',
            header: 'Total Amount',
            render: (cn: CreditNote) => (
                <span className="font-mono font-semibold text-red-600">{formatCurrency(cn.total_amount)}</span>
            ),
        },
        {
            key: 'status',
            header: 'Status',
            render: (cn: CreditNote) => (
                <div className="flex flex-col gap-1">
                    <Badge className={`${statusConfig[cn.status]} text-xs w-fit`}>
                        {cn.status.charAt(0).toUpperCase() + cn.status.slice(1)}
                    </Badge>
                    {cn.ird_synced && <span className="text-xs text-green-600">IRD Synced</span>}
                </div>
            ),
        },
        {
            key: 'actions',
            header: '',
            render: (cn: CreditNote) => (
                <Button size="sm" variant="ghost" onClick={() => setSelected(cn)}>
                    <Eye className="h-4 w-4" />
                </Button>
            ),
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="Credit Notes"
                description="Sales returns and post-invoice adjustments"
                children={
                    <Button onClick={() => setShowAdd(true)}>
                        <Plus className="h-4 w-4 mr-2" /> New Credit Note
                    </Button>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                    <CardContent className="pt-5">
                        <p className="text-xs text-muted-foreground mb-1">Total Credit Notes</p>
                        <p className="text-2xl font-bold">{creditNotes.length}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5">
                        <p className="text-xs text-muted-foreground mb-1">Applied</p>
                        <p className="text-2xl font-bold text-green-600">{applied}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5">
                        <p className="text-xs text-muted-foreground mb-1">Total Value</p>
                        <p className="text-2xl font-bold text-red-600">{formatCurrency(totalValue.toFixed(2))}</p>
                    </CardContent>
                </Card>
            </div>

            <DataTable columns={columns} data={creditNotes} />

            {/* View Dialog */}
            <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{selected?.credit_number}</DialogTitle>
                        <DialogDescription>Against {selected?.invoice_number} — {selected?.customer_name}</DialogDescription>
                    </DialogHeader>
                    {selected && (
                        <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-2 text-sm">
                                <div><span className="text-muted-foreground">Date:</span> {selected.date}</div>
                                <div><span className="text-muted-foreground">BS Date:</span> {selected.bs_date}</div>
                                <div><span className="text-muted-foreground">Reason:</span> {reasonLabels[selected.reason]}</div>
                                <div><span className="text-muted-foreground">Status:</span> <Badge className={`${statusConfig[selected.status]} text-xs`}>{selected.status}</Badge></div>
                            </div>
                            {selected.reason_notes && (
                                <p className="text-sm text-muted-foreground border rounded-lg p-3">{selected.reason_notes}</p>
                            )}
                            <div className="rounded-lg border border-border overflow-hidden">
                                <table className="w-full text-sm">
                                    <tbody>
                                    <tr className="border-b border-border"><td className="px-4 py-2 text-muted-foreground">Subtotal</td><td className="px-4 py-2 text-right font-mono">{formatCurrency(selected.subtotal)}</td></tr>
                                    <tr className="border-b border-border"><td className="px-4 py-2 text-muted-foreground">VAT (13%)</td><td className="px-4 py-2 text-right font-mono">{formatCurrency(selected.vat_amount)}</td></tr>
                                    <tr className="bg-muted/30"><td className="px-4 py-2 font-semibold">Total</td><td className="px-4 py-2 text-right font-mono font-bold text-red-600">{formatCurrency(selected.total_amount)}</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            {selected.status === 'draft' && (
                                <div className="flex justify-end gap-2">
                                    <Button variant="outline" onClick={() => setSelected(null)}>Close</Button>
                                    <Button onClick={() => handleApply(selected)}>Apply Credit Note</Button>
                                </div>
                            )}
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            {/* Add Dialog */}
            <Dialog open={showAdd} onOpenChange={setShowAdd}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>New Credit Note</DialogTitle>
                        <DialogDescription>Issue a credit note against an existing invoice.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 pt-2">
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-sm font-medium mb-1">Invoice Number</label>
                                <input className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" placeholder="INV-2081-00001" value={form.invoice_number} onChange={e => setForm({ ...form, invoice_number: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Customer Name</label>
                                <input className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form.customer_name} onChange={e => setForm({ ...form, customer_name: e.target.value })} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-sm font-medium mb-1">Subtotal (Rs)</label>
                                <input type="number" className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form.subtotal} onChange={e => setForm({ ...form, subtotal: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">VAT Amount (Rs)</label>
                                <input type="number" className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={form.vat_amount} onChange={e => setForm({ ...form, vat_amount: e.target.value })} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Reason</label>
                            <Select value={form.reason} onValueChange={v => setForm({ ...form, reason: v as CreditNoteReason })}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    {Object.entries(reasonLabels).map(([key, label]) => (
                                        <SelectItem key={key} value={key}>{label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Notes</label>
                            <textarea className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" rows={2} value={form.reason_notes} onChange={e => setForm({ ...form, reason_notes: e.target.value })} />
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
                            <Button onClick={handleAdd}>Create Credit Note</Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}