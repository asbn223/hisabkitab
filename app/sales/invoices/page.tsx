'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { AddInvoiceForm } from '@/components/forms/add-invoice-form';
import { mockInvoices, mockCustomers, mockInventoryItems } from '@/lib/mock-data';
import type { Invoice, InvoiceStatus } from '@/lib/types';
import {
    FileText,
    Eye,
    Printer,
    Mail,
    Download,
    CreditCard,
    Clock,
    CheckCircle,
    AlertCircle,
    Plus,
} from 'lucide-react';

const statusColors: Record<InvoiceStatus, string> = {
    draft: 'bg-gray-100 text-gray-700',
    sent: 'bg-blue-100 text-blue-700',
    partial: 'bg-amber-100 text-amber-700',
    paid: 'bg-green-100 text-green-700',
    overdue: 'bg-red-100 text-red-700',
    cancelled: 'bg-gray-100 text-gray-600',
};

const statusIcons: Record<InvoiceStatus, React.ElementType> = {
    draft: FileText,
    sent: Mail,
    partial: Clock,
    paid: CheckCircle,
    overdue: AlertCircle,
    cancelled: FileText,
};

const formatCurrency = (amount: string) => {
    return `Rs ${parseFloat(amount).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;
};

export default function InvoicesPage() {
    const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');
    const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [invoices, setInvoices] = useState(mockInvoices);

    const handleAddInvoice = (data: { customer_id: string; date: string; due_date: string; items: { item_id: string; quantity: string; unit_price: string; discount_percent: string; vat_rate: string }[]; notes: string; discount_percent: string }) => {
        let subtotal = 0;
        let totalVat = 0;
        let totalDiscount = 0;

        const invoiceItems = data.items.map((item, i) => {
            const qty = parseFloat(item.quantity) || 0;
            const price = parseFloat(item.unit_price) || 0;
            const discountPercent = parseFloat(item.discount_percent) || 0;
            const vatRate = parseFloat(item.vat_rate) || 0;

            const lineTotal = qty * price;
            const lineDiscount = lineTotal * (discountPercent / 100);
            const taxableAmount = lineTotal - lineDiscount;
            const lineVat = taxableAmount * (vatRate / 100);

            subtotal += lineTotal;
            totalDiscount += lineDiscount;
            totalVat += lineVat;

            return {
                id: i + 1,
                invoice_id: invoices.length + 1,
                item_id: parseInt(item.item_id),
                description: '',
                quantity: item.quantity,
                unit_price: item.unit_price,
                discount_percent: item.discount_percent,
                discount_amount: lineDiscount.toFixed(2),
                vat_rate: item.vat_rate,
                vat_amount: lineVat.toFixed(2),
                line_total: (taxableAmount + lineVat).toFixed(2),
            };
        });

        const invoiceDiscount = subtotal * (parseFloat(data.discount_percent) || 0) / 100;
        totalDiscount += invoiceDiscount;
        const grandTotal = subtotal - totalDiscount + totalVat;

        const newInvoice: Invoice = {
            id: invoices.length + 1,
            customer_id: parseInt(data.customer_id),
            invoice_number: `INV-${String(invoices.length + 1).padStart(4, '0')}`,
            date: data.date,
            bs_date: '2081-01-15',
            due_date: data.due_date || data.date,
            subtotal: subtotal.toFixed(2),
            discount_amount: totalDiscount.toFixed(2),
            vat_amount: totalVat.toFixed(2),
            total_amount: grandTotal.toFixed(2),
            paid_amount: '0.00',
            balance_due: grandTotal.toFixed(2),
            status: 'draft',
            notes: data.notes,
            items: invoiceItems,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };
        setInvoices([newInvoice, ...invoices]);
    };

    const filteredInvoices = statusFilter === 'all'
        ? invoices
        : invoices.filter((inv) => inv.status === statusFilter);

    const getCustomerName = (customerId: number) =>
        mockCustomers.find((c) => c.id === customerId)?.name || 'Unknown';

    const columns = [
        {
            key: 'invoice_number',
            header: 'Invoice',
            render: (invoice: Invoice) => (
                <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="font-mono font-medium">{invoice.invoice_number}</span>
                </div>
            ),
        },
        {
            key: 'customer',
            header: 'Customer',
            render: (invoice: Invoice) => (
                <span className="font-medium">{getCustomerName(invoice.customer_id)}</span>
            ),
        },
        {
            key: 'date',
            header: 'Date',
            render: (invoice: Invoice) => (
                <div>
                    <p className="text-sm">{invoice.date}</p>
                    <p className="text-xs text-muted-foreground">{invoice.bs_date} BS</p>
                </div>
            ),
        },
        {
            key: 'due_date',
            header: 'Due Date',
            render: (invoice: Invoice) => (
                <span className="text-sm">{invoice.due_date}</span>
            ),
        },
        {
            key: 'total_amount',
            header: 'Total',
            className: 'text-right font-mono',
            render: (invoice: Invoice) => formatCurrency(invoice.total_amount),
        },
        {
            key: 'paid_amount',
            header: 'Paid',
            className: 'text-right font-mono',
            render: (invoice: Invoice) => (
                <span className="text-green-600">{formatCurrency(invoice.paid_amount)}</span>
            ),
        },
        {
            key: 'balance_due',
            header: 'Balance',
            className: 'text-right font-mono font-medium',
            render: (invoice: Invoice) => {
                const balance = parseFloat(invoice.balance_due);
                return (
                    <span className={balance > 0 ? 'text-amber-600' : ''}>
            {formatCurrency(invoice.balance_due)}
          </span>
                );
            },
        },
        {
            key: 'status',
            header: 'Status',
            render: (invoice: Invoice) => {
                const Icon = statusIcons[invoice.status];
                return (
                    <Badge className={`gap-1 ${statusColors[invoice.status]}`}>
                        <Icon className="h-3 w-3" />
                        {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                    </Badge>
                );
            },
        },
        {
            key: 'actions',
            header: '',
            className: 'w-32',
            render: (invoice: Invoice) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedInvoice(invoice);
                        }}
                    >
                        <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Printer className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Download className="h-4 w-4" />
                    </Button>
                </div>
            ),
        },
    ];

    // Summary stats
    const stats = {
        totalInvoices: invoices.length,
        totalAmount: invoices.reduce((sum, inv) => sum + parseFloat(inv.total_amount), 0),
        paidAmount: invoices.reduce((sum, inv) => sum + parseFloat(inv.paid_amount), 0),
        pendingAmount: invoices.reduce((sum, inv) => sum + parseFloat(inv.balance_due), 0),
    };

    return (
        <AppLayout>
            <div className="space-y-6">
                <PageHeader
                    title="Invoices"
                    description="Manage sales invoices and track payments"
                />
                <Button onClick={() => setShowAddForm(true)} className="gap-2">
                    <Plus className="h-4 w-4" />
                    New Invoice
                </Button>

                {/* Summary Cards */}
                <div className="grid grid-cols-4 gap-4">
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-primary/10 p-3">
                                    <FileText className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Invoices</p>
                                    <p className="text-2xl font-bold">{stats.totalInvoices}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-blue-100 p-3">
                                    <CreditCard className="h-6 w-6 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Invoiced</p>
                                    <p className="text-2xl font-bold">{formatCurrency(stats.totalAmount.toString())}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-green-100 p-3">
                                    <CheckCircle className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Collected</p>
                                    <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.paidAmount.toString())}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-amber-100 p-3">
                                    <Clock className="h-6 w-6 text-amber-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Pending</p>
                                    <p className="text-2xl font-bold text-amber-600">{formatCurrency(stats.pendingAmount.toString())}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-4">
                    <Select
                        value={statusFilter}
                        onValueChange={(v) => setStatusFilter(v as InvoiceStatus | 'all')}
                    >
                        <SelectTrigger className="w-40">
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="sent">Sent</SelectItem>
                            <SelectItem value="partial">Partial</SelectItem>
                            <SelectItem value="paid">Paid</SelectItem>
                            <SelectItem value="overdue">Overdue</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Invoices Table */}
                <DataTable
                    data={filteredInvoices}
                    columns={columns}
                    searchPlaceholder="Search invoices..."
                    searchKeys={['invoice_number']}
                    pageSize={10}
                />

                {/* Invoice Detail Modal */}
                <Dialog open={!!selectedInvoice} onOpenChange={() => setSelectedInvoice(null)}>
                    <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                        {selectedInvoice && (
                            <>
                                <DialogHeader>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <DialogTitle className="flex items-center gap-2 text-xl">
                                                <FileText className="h-5 w-5" />
                                                {selectedInvoice.invoice_number}
                                            </DialogTitle>
                                            <DialogDescription className="mt-1">
                                                {getCustomerName(selectedInvoice.customer_id)}
                                            </DialogDescription>
                                        </div>
                                        <Badge className={`${statusColors[selectedInvoice.status]} text-sm`}>
                                            {selectedInvoice.status.charAt(0).toUpperCase() + selectedInvoice.status.slice(1)}
                                        </Badge>
                                    </div>
                                </DialogHeader>

                                <div className="space-y-6">
                                    {/* Invoice Info */}
                                    <div className="grid grid-cols-3 gap-4 rounded-lg bg-secondary/50 p-4">
                                        <div>
                                            <p className="text-xs text-muted-foreground">Invoice Date</p>
                                            <p className="font-medium">{selectedInvoice.date}</p>
                                            <p className="text-xs text-muted-foreground">{selectedInvoice.bs_date} BS</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">Due Date</p>
                                            <p className="font-medium">{selectedInvoice.due_date}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">Payment Status</p>
                                            <p className="font-medium">
                                                {selectedInvoice.status === 'paid' ? 'Fully Paid' : `${formatCurrency(selectedInvoice.paid_amount)} paid`}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Line Items */}
                                    <div>
                                        <h4 className="mb-3 font-medium">Line Items</h4>
                                        <div className="rounded-lg border border-border">
                                            <table className="w-full">
                                                <thead>
                                                <tr className="border-b border-border bg-secondary/50">
                                                    <th className="px-4 py-2 text-left text-sm font-medium">Item</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Qty</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Rate</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Discount</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">VAT</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Total</th>
                                                </tr>
                                                </thead>
                                                <tbody>
                                                {selectedInvoice.items.map((item) => {
                                                    const product = mockInventoryItems.find((i) => i.id === item.item_id);
                                                    return (
                                                        <tr key={item.id} className="border-b border-border last:border-0">
                                                            <td className="px-4 py-3">
                                                                <p className="font-medium">{product?.name}</p>
                                                                {item.description && (
                                                                    <p className="text-xs text-muted-foreground">{item.description}</p>
                                                                )}
                                                            </td>
                                                            <td className="px-4 py-3 text-right font-mono">{item.quantity}</td>
                                                            <td className="px-4 py-3 text-right font-mono">{formatCurrency(item.unit_price)}</td>
                                                            <td className="px-4 py-3 text-right font-mono">
                                                                {parseFloat(item.discount_amount) > 0 ? formatCurrency(item.discount_amount) : '-'}
                                                            </td>
                                                            <td className="px-4 py-3 text-right font-mono">{formatCurrency(item.vat_amount)}</td>
                                                            <td className="px-4 py-3 text-right font-mono font-medium">{formatCurrency(item.line_total)}</td>
                                                        </tr>
                                                    );
                                                })}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    {/* Totals */}
                                    <div className="flex justify-end">
                                        <div className="w-72 space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">Subtotal</span>
                                                <span className="font-mono">{formatCurrency(selectedInvoice.subtotal)}</span>
                                            </div>
                                            {parseFloat(selectedInvoice.discount_amount) > 0 && (
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-muted-foreground">Discount</span>
                                                    <span className="font-mono text-red-600">-{formatCurrency(selectedInvoice.discount_amount)}</span>
                                                </div>
                                            )}
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">VAT (13%)</span>
                                                <span className="font-mono">{formatCurrency(selectedInvoice.vat_amount)}</span>
                                            </div>
                                            <div className="border-t border-border pt-2">
                                                <div className="flex justify-between font-medium">
                                                    <span>Total</span>
                                                    <span className="font-mono text-lg">{formatCurrency(selectedInvoice.total_amount)}</span>
                                                </div>
                                            </div>
                                            {parseFloat(selectedInvoice.paid_amount) > 0 && (
                                                <>
                                                    <div className="flex justify-between text-sm text-green-600">
                                                        <span>Paid</span>
                                                        <span className="font-mono">{formatCurrency(selectedInvoice.paid_amount)}</span>
                                                    </div>
                                                    <div className="flex justify-between font-medium text-amber-600">
                                                        <span>Balance Due</span>
                                                        <span className="font-mono">{formatCurrency(selectedInvoice.balance_due)}</span>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    {/* Notes */}
                                    {selectedInvoice.notes && (
                                        <div>
                                            <h4 className="mb-2 text-sm font-medium text-muted-foreground">Notes</h4>
                                            <p className="text-sm">{selectedInvoice.notes}</p>
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-end gap-2 pt-4">
                                    <Button variant="outline" className="gap-2">
                                        <Printer className="h-4 w-4" />
                                        Print
                                    </Button>
                                    <Button variant="outline" className="gap-2">
                                        <Mail className="h-4 w-4" />
                                        Send
                                    </Button>
                                    {selectedInvoice.status !== 'paid' && (
                                        <Button className="gap-2">
                                            <CreditCard className="h-4 w-4" />
                                            Record Payment
                                        </Button>
                                    )}
                                </div>
                            </>
                        )}
                    </DialogContent>
                </Dialog>

                <AddInvoiceForm
                    open={showAddForm}
                    onOpenChange={setShowAddForm}
                    onSubmit={handleAddInvoice}
                />
            </div>
        </AppLayout>
    );
}
