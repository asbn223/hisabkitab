'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Plus,
    Search,
    CreditCard,
    Banknote,
    Building2,
    Receipt,
    TrendingDown,
    Filter,
    Download,
} from 'lucide-react';
import {PaymentMethod, SupplierPayment} from "@/lib/types";
import {MOCK_BILLS, MOCK_PAYMENTS, MOCK_SUPPLIERS, PAYMENT_METHOD_COLORS, PAYMENT_METHOD_LABELS} from "@/lib/mock-data";




const formatCurrency = (amount: string) =>
    `Rs ${parseFloat(amount).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

function methodIcon(method: PaymentMethod) {
    if (method === 'cash') return <Banknote className="h-3 w-3" />;
    if (method === 'cheque') return <Receipt className="h-3 w-3" />;
    return <CreditCard className="h-3 w-3" />;
}

// ----- Add Payment Dialog -----

interface AddPaymentDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: Omit<SupplierPayment, 'id' | 'created_at' | 'supplier_name' | 'bill_number'>) => void;
}

function AddPaymentDialog({ open, onOpenChange, onSubmit }: AddPaymentDialogProps) {
    const [supplierId, setSupplierId] = useState('');
    const [billId, setBillId] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [amount, setAmount] = useState('');
    const [method, setMethod] = useState<PaymentMethod>('bank_transfer');
    const [referenceNumber, setReferenceNumber] = useState('');
    const [notes, setNotes] = useState('');

    const filteredBills = MOCK_BILLS.filter(
        (b) => !supplierId || b.supplier_id === parseInt(supplierId)
    );

    const handleSubmit = () => {
        if (!supplierId || !billId || !amount) return;
        onSubmit({
            supplier_id: parseInt(supplierId),
            bill_id: parseInt(billId),
            date,
            bs_date: '2081-01-10',
            amount,
            method,
            reference_number: referenceNumber,
            notes,
        });
        onOpenChange(false);
        setSupplierId('');
        setBillId('');
        setAmount('');
        setReferenceNumber('');
        setNotes('');
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle>Record Supplier Payment</DialogTitle>
                </DialogHeader>

                <div className="space-y-4 py-2">
                    <div className="space-y-1">
                        <Label>Supplier *</Label>
                        <Select value={supplierId} onValueChange={setSupplierId}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select supplier" />
                            </SelectTrigger>
                            <SelectContent>
                                {MOCK_SUPPLIERS.map((s) => (
                                    <SelectItem key={s.id} value={String(s.id)}>
                                        {s.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-1">
                        <Label>Bill *</Label>
                        <Select value={billId} onValueChange={setBillId} disabled={!supplierId}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select bill" />
                            </SelectTrigger>
                            <SelectContent>
                                {filteredBills.map((b) => (
                                    <SelectItem key={b.id} value={String(b.id)}>
                                        {b.bill_number}
                                        {b.amount_due !== '0.00' && (
                                            <span className="ml-2 text-muted-foreground">
                        (Due: {formatCurrency(b.amount_due)})
                      </span>
                                        )}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <Label>Date *</Label>
                            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                        </div>
                        <div className="space-y-1">
                            <Label>Amount (Rs) *</Label>
                            <Input
                                type="number"
                                placeholder="0.00"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <Label>Payment Method *</Label>
                        <Select value={method} onValueChange={(v) => setMethod(v as PaymentMethod)}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label]) => (
                                    <SelectItem key={key} value={key}>
                                        {label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-1">
                        <Label>Reference Number</Label>
                        <Input
                            placeholder="Cheque / transaction ID"
                            value={referenceNumber}
                            onChange={(e) => setReferenceNumber(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1">
                        <Label>Notes</Label>
                        <Textarea
                            placeholder="Optional notes…"
                            rows={2}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        />
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button onClick={handleSubmit} disabled={!supplierId || !billId || !amount}>
                        Record Payment
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

// ----- Main Page -----

export default function SupplierPaymentsPage() {
    const [payments, setPayments] = useState<SupplierPayment[]>(MOCK_PAYMENTS);
    const [search, setSearch] = useState('');
    const [filterMethod, setFilterMethod] = useState<string>('all');
    const [dialogOpen, setDialogOpen] = useState(false);

    const totalPaid = payments.reduce((sum, p) => sum + parseFloat(p.amount), 0);

    const filtered = payments.filter((p) => {
        const matchSearch =
            !search ||
            p.supplier_name.toLowerCase().includes(search.toLowerCase()) ||
            p.bill_number.toLowerCase().includes(search.toLowerCase()) ||
            p.reference_number.toLowerCase().includes(search.toLowerCase());
        const matchMethod = filterMethod === 'all' || p.method === filterMethod;
        return matchSearch && matchMethod;
    });

    const handleAdd = (
        data: Omit<SupplierPayment, 'id' | 'created_at' | 'supplier_name' | 'bill_number'>
    ) => {
        const supplier = MOCK_SUPPLIERS.find((s) => s.id === data.supplier_id);
        const bill = MOCK_BILLS.find((b) => b.id === data.bill_id);
        const newPayment: SupplierPayment = {
            ...data,
            id: payments.length + 1,
            supplier_name: supplier?.name || '',
            bill_number: bill?.bill_number || '',
            created_at: new Date().toISOString(),
        };
        setPayments([newPayment, ...payments]);
    };

    return (
        <AppLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Supplier Payments</h1>
                        <p className="text-muted-foreground">
                            Track and manage payments made to suppliers
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="gap-2">
                            <Download className="h-4 w-4" />
                            Export
                        </Button>
                        <Button size="sm" className="gap-2" onClick={() => setDialogOpen(true)}>
                            <Plus className="h-4 w-4" />
                            Record Payment
                        </Button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-blue-100 p-2">
                                    <TrendingDown className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Paid</p>
                                    <p className="text-xl font-bold">{formatCurrency(totalPaid.toFixed(2))}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-green-100 p-2">
                                    <Banknote className="h-5 w-5 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">This Month</p>
                                    <p className="text-xl font-bold">
                                        {formatCurrency(
                                            payments
                                                .filter((p) => new Date(p.date).getMonth() === new Date().getMonth())
                                                .reduce((s, p) => s + parseFloat(p.amount), 0)
                                                .toFixed(2)
                                        )}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-purple-100 p-2">
                                    <Building2 className="h-5 w-5 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Payments</p>
                                    <p className="text-xl font-bold">{payments.length}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters + Table */}
                <Card>
                    <CardHeader className="pb-3">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <CardTitle className="text-base">Payment History</CardTitle>
                            <div className="flex items-center gap-2">
                                <div className="relative">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        className="pl-8 w-56"
                                        placeholder="Search payments…"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />
                                </div>
                                <Select value={filterMethod} onValueChange={setFilterMethod}>
                                    <SelectTrigger className="w-40 gap-1">
                                        <Filter className="h-4 w-4" />
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Methods</SelectItem>
                                        {Object.entries(PAYMENT_METHOD_LABELS).map(([k, v]) => (
                                            <SelectItem key={k} value={k}>
                                                {v}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Supplier</TableHead>
                                    <TableHead>Bill No.</TableHead>
                                    <TableHead>Method</TableHead>
                                    <TableHead>Reference</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filtered.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                                            No payments found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filtered.map((p) => (
                                        <TableRow key={p.id}>
                                            <TableCell>
                                                <div className="font-medium">{p.date}</div>
                                                <div className="text-xs text-muted-foreground">{p.bs_date} BS</div>
                                            </TableCell>
                                            <TableCell className="font-medium">{p.supplier_name}</TableCell>
                                            <TableCell className="text-muted-foreground">{p.bill_number}</TableCell>
                                            <TableCell>
                        <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                                PAYMENT_METHOD_COLORS[p.method]
                            }`}
                        >
                          {methodIcon(p.method)}
                            {PAYMENT_METHOD_LABELS[p.method]}
                        </span>
                                            </TableCell>
                                            <TableCell className="text-muted-foreground text-sm">
                                                {p.reference_number || '—'}
                                            </TableCell>
                                            <TableCell className="text-right font-semibold">
                                                {formatCurrency(p.amount)}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            <AddPaymentDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                onSubmit={handleAdd}
            />
        </AppLayout>
    );
}