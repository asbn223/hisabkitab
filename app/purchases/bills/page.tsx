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
import { FileText, CheckCircle, AlertCircle, Clock, Eye, Plus } from 'lucide-react';

type BillStatus = 'draft' | 'confirmed' | 'partial' | 'paid' | 'cancelled';

interface SupplierBill {
    id: number;
    bill_number: string;
    supplier_name: string;
    supplier_bill_number: string;
    date: string;
    bs_date: string;
    due_date: string;
    status: BillStatus;
    subtotal: string;
    vat_amount: string;
    tds_amount: string;
    total_amount: string;
    amount_paid: string;
    amount_due: string;
    po_number: string;
}

const statusConfig: Record<BillStatus, { label: string; color: string }> = {
    draft: { label: 'Draft', color: 'bg-gray-100 text-gray-600' },
    confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-700' },
    partial: { label: 'Partially Paid', color: 'bg-amber-100 text-amber-700' },
    paid: { label: 'Paid', color: 'bg-green-100 text-green-700' },
    cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700' },
};

const mockBills: SupplierBill[] = [
    { id: 1, bill_number: 'BILL-2081-00001', supplier_name: 'Tech Supplies Pvt Ltd', supplier_bill_number: 'TS-INV-2024-001', date: '2024-04-16', bs_date: '2081-01-03', due_date: '2024-05-16', status: 'paid', subtotal: '720000.00', vat_amount: '93600.00', tds_amount: '0.00', total_amount: '813600.00', amount_paid: '813600.00', amount_due: '0.00', po_number: 'PO-2081-00001' },
    { id: 2, bill_number: 'BILL-2081-00002', supplier_name: 'Office Mart Nepal', supplier_bill_number: 'OM-2024-056', date: '2024-04-18', bs_date: '2081-01-05', due_date: '2024-05-18', status: 'confirmed', subtotal: '270000.00', vat_amount: '35100.00', tds_amount: '0.00', total_amount: '305100.00', amount_paid: '0.00', amount_due: '305100.00', po_number: 'PO-2081-00002' },
    { id: 3, bill_number: 'BILL-2081-00003', supplier_name: 'Network Solutions Nepal', supplier_bill_number: 'NSN-24-089', date: '2024-04-20', bs_date: '2081-01-07', due_date: '2024-04-30', status: 'partial', subtotal: '150000.00', vat_amount: '19500.00', tds_amount: '7500.00', total_amount: '162000.00', amount_paid: '80000.00', amount_due: '82000.00', po_number: 'PO-2081-00004' },
    { id: 4, bill_number: 'BILL-2081-00004', supplier_name: 'Stationery House', supplier_bill_number: 'SH-04-2024-234', date: '2024-04-21', bs_date: '2081-01-08', due_date: '2024-05-21', status: 'draft', subtotal: '14000.00', vat_amount: '1820.00', tds_amount: '0.00', total_amount: '15820.00', amount_paid: '0.00', amount_due: '15820.00', po_number: 'PO-2081-00005' },
];

const formatCurrency = (val: string) =>
    `Rs ${parseFloat(val).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

export default function SupplierBillsPage() {
    const [bills, setBills] = useState<SupplierBill[]>(mockBills);
    const [selected, setSelected] = useState<SupplierBill | null>(null);
    const [confirming, setConfirming] = useState(false);

    const totalPayable = bills.filter(b => ['confirmed', 'partial'].includes(b.status)).reduce((s, b) => s + parseFloat(b.amount_due), 0);
    const overdue = bills.filter(b => ['confirmed', 'partial'].includes(b.status) && new Date(b.due_date) < new Date()).length;

    const handleConfirm = (bill: SupplierBill) => {
        setConfirming(true);
        setTimeout(() => {
            setBills(prev => prev.map(b => b.id === bill.id ? { ...b, status: 'confirmed' } : b));
            setSelected(prev => prev ? { ...prev, status: 'confirmed' } : null);
            setConfirming(false);
        }, 800);
    };

    const columns = [
        {
            key: 'bill_number',
            header: 'Bill #',
            render: (b: SupplierBill) => (
                <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <button className="font-mono font-medium text-primary hover:underline" onClick={() => setSelected(b)}>
                        {b.bill_number}
                    </button>
                </div>
            ),
        },
        {
            key: 'supplier',
            header: 'Supplier',
            render: (b: SupplierBill) => (
                <div>
                    <p className="font-medium text-sm">{b.supplier_name}</p>
                    <p className="text-xs text-muted-foreground">{b.supplier_bill_number}</p>
                </div>
            ),
        },
        {
            key: 'date',
            header: 'Date / Due',
            render: (b: SupplierBill) => (
                <div>
                    <p className="text-sm">{b.date}</p>
                    <p className={`text-xs ${new Date(b.due_date) < new Date() && b.status !== 'paid' ? 'text-red-600 font-medium' : 'text-muted-foreground'}`}>
                        Due: {b.due_date}
                    </p>
                </div>
            ),
        },
        {
            key: 'status',
            header: 'Status',
            render: (b: SupplierBill) => {
                const cfg = statusConfig[b.status];
                return <Badge className={`${cfg.color} text-xs`}>{cfg.label}</Badge>;
            },
        },
        {
            key: 'total',
            header: 'Total',
            render: (b: SupplierBill) => <span className="font-mono text-sm">{formatCurrency(b.total_amount)}</span>,
        },
        {
            key: 'amount_due',
            header: 'Amount Due',
            render: (b: SupplierBill) => (
                <span className={`font-mono font-semibold text-sm ${parseFloat(b.amount_due) > 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {formatCurrency(b.amount_due)}
                </span>
            ),
        },
        {
            key: 'actions',
            header: '',
            render: (b: SupplierBill) => (
                <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => setSelected(b)}><Eye className="h-4 w-4" /></Button>
                    {b.status === 'draft' && (
                        <Button size="sm" variant="outline" onClick={() => { setSelected(b); }}>
                            <CheckCircle className="h-3 w-3 mr-1" /> Confirm
                        </Button>
                    )}
                </div>
            ),
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="Supplier Bills"
                description="Purchase invoices from suppliers"
                children={
                    <Button><Plus className="h-4 w-4 mr-2" /> New Bill</Button>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-red-50 rounded-lg"><FileText className="h-5 w-5 text-red-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Total Payable</p><p className="text-xl font-bold text-red-600">{formatCurrency(totalPayable.toFixed(2))}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-orange-50 rounded-lg"><AlertCircle className="h-5 w-5 text-orange-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Overdue Bills</p><p className="text-xl font-bold text-orange-600">{overdue}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded-lg"><Clock className="h-5 w-5 text-blue-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Total Bills</p><p className="text-xl font-bold">{bills.length}</p></div>
                    </CardContent>
                </Card>
            </div>

            <DataTable columns={columns} data={bills} />

            <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>{selected?.bill_number}</DialogTitle>
                        <DialogDescription>
                            Supplier: {selected?.supplier_name} | Ref: {selected?.supplier_bill_number}
                        </DialogDescription>
                    </DialogHeader>
                    {selected && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-2 text-sm">
                                <div><span className="text-muted-foreground">Bill Date:</span> {selected.date}</div>
                                <div><span className="text-muted-foreground">Due Date:</span> {selected.due_date}</div>
                                <div><span className="text-muted-foreground">PO Reference:</span> {selected.po_number}</div>
                                <div>
                                    <span className="text-muted-foreground">Status: </span>
                                    <Badge className={`${statusConfig[selected.status].color} text-xs`}>{statusConfig[selected.status].label}</Badge>
                                </div>
                            </div>
                            <div className="rounded-lg border border-border overflow-hidden">
                                <table className="w-full text-sm">
                                    <tbody>
                                    <tr className="border-b border-border"><td className="px-4 py-2 text-muted-foreground">Subtotal</td><td className="px-4 py-2 text-right font-mono">{formatCurrency(selected.subtotal)}</td></tr>
                                    <tr className="border-b border-border"><td className="px-4 py-2 text-muted-foreground">VAT (13%)</td><td className="px-4 py-2 text-right font-mono">{formatCurrency(selected.vat_amount)}</td></tr>
                                    {parseFloat(selected.tds_amount) > 0 && (
                                        <tr className="border-b border-border"><td className="px-4 py-2 text-muted-foreground">TDS Deducted</td><td className="px-4 py-2 text-right font-mono text-red-600">-{formatCurrency(selected.tds_amount)}</td></tr>
                                    )}
                                    <tr className="border-b border-border bg-muted/30"><td className="px-4 py-2 font-semibold">Total Amount</td><td className="px-4 py-2 text-right font-mono font-bold">{formatCurrency(selected.total_amount)}</td></tr>
                                    <tr className="border-b border-border"><td className="px-4 py-2 text-muted-foreground">Amount Paid</td><td className="px-4 py-2 text-right font-mono text-green-600">{formatCurrency(selected.amount_paid)}</td></tr>
                                    <tr><td className="px-4 py-2 font-semibold">Amount Due</td><td className={`px-4 py-2 text-right font-mono font-bold ${parseFloat(selected.amount_due) > 0 ? 'text-red-600' : 'text-green-600'}`}>{formatCurrency(selected.amount_due)}</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            {selected.status === 'draft' && (
                                <div className="flex justify-end gap-2">
                                    <Button variant="outline" onClick={() => setSelected(null)}>Close</Button>
                                    <Button onClick={() => handleConfirm(selected)} disabled={confirming}>
                                        <CheckCircle className="h-4 w-4 mr-2" />
                                        {confirming ? 'Confirming…' : 'Confirm Bill'}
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