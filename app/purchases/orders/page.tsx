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
import { AddPurchaseOrderForm } from '@/components/forms/add-purchase-order-form';
import { mockPurchaseOrders, mockSuppliers, mockInventoryItems } from '@/lib/mock-data';
import type { PurchaseOrder, PurchaseOrderStatus } from '@/lib/types';
import {
    FileText,
    Eye,
    Printer,
    Download,
    Package,
    Clock,
    CheckCircle,
    Truck,
    ShoppingCart,
    Plus,
} from 'lucide-react';

const statusColors: Record<PurchaseOrderStatus, string> = {
    draft: 'bg-gray-100 text-gray-700',
    submitted: 'bg-blue-100 text-blue-700',
    approved: 'bg-purple-100 text-purple-700',
    partial: 'bg-amber-100 text-amber-700',
    received: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-600',
};

const statusIcons: Record<PurchaseOrderStatus, React.ElementType> = {
    draft: FileText,
    submitted: Clock,
    approved: CheckCircle,
    partial: Package,
    received: Truck,
    cancelled: FileText,
};

const formatCurrency = (amount: string) => {
    return `Rs ${parseFloat(amount).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;
};

export default function PurchaseOrdersPage() {
    const [statusFilter, setStatusFilter] = useState<PurchaseOrderStatus | 'all'>('all');
    const [selectedPO, setSelectedPO] = useState<PurchaseOrder | null>(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [purchaseOrders, setPurchaseOrders] = useState(mockPurchaseOrders);

    const handleAddPO = (data: { supplier_id: string; date: string; expected_date: string; items: { item_id: string; quantity: string; unit_price: string; discount_percent: string; vat_rate: string }[]; notes: string; discount_percent: string }) => {
        let subtotal = 0;
        let totalVat = 0;
        let totalDiscount = 0;

        const poItems = data.items.map((item, i) => {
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
                purchase_order_id: purchaseOrders.length + 1,
                item_id: parseInt(item.item_id),
                description: '',
                quantity: item.quantity,
                received_quantity: '0',
                unit_price: item.unit_price,
                discount_percent: item.discount_percent,
                discount_amount: lineDiscount.toFixed(2),
                vat_rate: item.vat_rate,
                vat_amount: lineVat.toFixed(2),
                line_total: (taxableAmount + lineVat).toFixed(2),
            };
        });

        const poDiscount = subtotal * (parseFloat(data.discount_percent) || 0) / 100;
        totalDiscount += poDiscount;
        const grandTotal = subtotal - totalDiscount + totalVat;

        const newPO: PurchaseOrder = {
            id: purchaseOrders.length + 1,
            supplier_id: parseInt(data.supplier_id),
            po_number: `PO-${String(purchaseOrders.length + 1).padStart(4, '0')}`,
            date: data.date,
            bs_date: '2081-01-15',
            subtotal: subtotal.toFixed(2),
            discount_amount: totalDiscount.toFixed(2),
            vat_amount: totalVat.toFixed(2),
            total_amount: grandTotal.toFixed(2),
            status: 'draft',
            notes: data.notes,
            items: poItems,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };
        setPurchaseOrders([newPO, ...purchaseOrders]);
    };

    const filteredPOs = statusFilter === 'all'
        ? purchaseOrders
        : purchaseOrders.filter((po) => po.status === statusFilter);

    const getSupplierName = (supplierId: number) =>
        mockSuppliers.find((s) => s.id === supplierId)?.name || 'Unknown';

    const columns = [
        {
            key: 'po_number',
            header: 'PO Number',
            render: (po: PurchaseOrder) => (
                <div className="flex items-center gap-2">
                    <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                    <span className="font-mono font-medium">{po.po_number}</span>
                </div>
            ),
        },
        {
            key: 'supplier',
            header: 'Supplier',
            render: (po: PurchaseOrder) => (
                <span className="font-medium">{getSupplierName(po.supplier_id)}</span>
            ),
        },
        {
            key: 'date',
            header: 'Order Date',
            render: (po: PurchaseOrder) => (
                <div>
                    <p className="text-sm">{po.date}</p>
                    <p className="text-xs text-muted-foreground">{po.bs_date} BS</p>
                </div>
            ),
        },
        {
            key: 'expected_date',
            header: 'Expected',
            render: (po: PurchaseOrder) => (
                <span className="text-sm">{po.expected_date || 'N/A'}</span>
            ),
        },
        {
            key: 'items_count',
            header: 'Items',
            render: (po: PurchaseOrder) => (
                <span>{po.items.length} item(s)</span>
            ),
        },
        {
            key: 'total_amount',
            header: 'Total',
            className: 'text-right font-mono',
            render: (po: PurchaseOrder) => formatCurrency(po.total_amount),
        },
        {
            key: 'status',
            header: 'Status',
            render: (po: PurchaseOrder) => {
                const Icon = statusIcons[po.status];
                return (
                    <Badge className={`gap-1 ${statusColors[po.status]}`}>
                        <Icon className="h-3 w-3" />
                        {po.status.charAt(0).toUpperCase() + po.status.slice(1)}
                    </Badge>
                );
            },
        },
        {
            key: 'actions',
            header: '',
            className: 'w-32',
            render: (po: PurchaseOrder) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPO(po);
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
        totalPOs: purchaseOrders.length,
        pendingPOs: purchaseOrders.filter((po) => ['draft', 'submitted', 'approved'].includes(po.status)).length,
        totalAmount: purchaseOrders.reduce((sum, po) => sum + parseFloat(po.total_amount), 0),
        receivedPOs: purchaseOrders.filter((po) => po.status === 'received').length,
    };

    return (
        <AppLayout>
            <div className="space-y-6">
                <PageHeader
                    title="Purchase Orders"
                    description="Manage purchase orders and track deliveries"
                />
                <Button onClick={() => setShowAddForm(true)} className="gap-2">
                    <Plus className="h-4 w-4" />
                    New Purchase Order
                </Button>

                {/* Summary Cards */}
                <div className="grid grid-cols-4 gap-4">
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-primary/10 p-3">
                                    <ShoppingCart className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total POs</p>
                                    <p className="text-2xl font-bold">{stats.totalPOs}</p>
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
                                    <p className="text-2xl font-bold text-amber-600">{stats.pendingPOs}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-green-100 p-3">
                                    <Truck className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Received</p>
                                    <p className="text-2xl font-bold text-green-600">{stats.receivedPOs}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-blue-100 p-3">
                                    <FileText className="h-6 w-6 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Value</p>
                                    <p className="text-2xl font-bold">{formatCurrency(stats.totalAmount.toString())}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-4">
                    <Select
                        value={statusFilter}
                        onValueChange={(v) => setStatusFilter(v as PurchaseOrderStatus | 'all')}
                    >
                        <SelectTrigger className="w-40">
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="submitted">Submitted</SelectItem>
                            <SelectItem value="approved">Approved</SelectItem>
                            <SelectItem value="partial">Partial</SelectItem>
                            <SelectItem value="received">Received</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* POs Table */}
                <DataTable
                    data={filteredPOs}
                    columns={columns}
                    searchPlaceholder="Search purchase orders..."
                    searchKeys={['po_number']}
                    pageSize={10}
                />

                {/* PO Detail Modal */}
                <Dialog open={!!selectedPO} onOpenChange={() => setSelectedPO(null)}>
                    <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                        {selectedPO && (
                            <>
                                <DialogHeader>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <DialogTitle className="flex items-center gap-2 text-xl">
                                                <ShoppingCart className="h-5 w-5" />
                                                {selectedPO.po_number}
                                            </DialogTitle>
                                            <DialogDescription className="mt-1">
                                                {getSupplierName(selectedPO.supplier_id)}
                                            </DialogDescription>
                                        </div>
                                        <Badge className={`${statusColors[selectedPO.status]} text-sm`}>
                                            {selectedPO.status.charAt(0).toUpperCase() + selectedPO.status.slice(1)}
                                        </Badge>
                                    </div>
                                </DialogHeader>

                                <div className="space-y-6">
                                    {/* PO Info */}
                                    <div className="grid grid-cols-3 gap-4 rounded-lg bg-secondary/50 p-4">
                                        <div>
                                            <p className="text-xs text-muted-foreground">Order Date</p>
                                            <p className="font-medium">{selectedPO.date}</p>
                                            <p className="text-xs text-muted-foreground">{selectedPO.bs_date} BS</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">Expected Delivery</p>
                                            <p className="font-medium">{selectedPO.expected_date || 'Not specified'}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">Total Amount</p>
                                            <p className="font-medium">{formatCurrency(selectedPO.total_amount)}</p>
                                        </div>
                                    </div>

                                    {/* Line Items */}
                                    <div>
                                        <h4 className="mb-3 font-medium">Order Items</h4>
                                        <div className="rounded-lg border border-border">
                                            <table className="w-full">
                                                <thead>
                                                <tr className="border-b border-border bg-secondary/50">
                                                    <th className="px-4 py-2 text-left text-sm font-medium">Item</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Ordered</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Received</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Rate</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">VAT</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Total</th>
                                                </tr>
                                                </thead>
                                                <tbody>
                                                {selectedPO.items.map((item) => {
                                                    const product = mockInventoryItems.find((i) => i.id === item.item_id);
                                                    const receivedPercent = parseFloat(item.quantity) > 0
                                                        ? (parseFloat(item.received_quantity) / parseFloat(item.quantity)) * 100
                                                        : 0;
                                                    return (
                                                        <tr key={item.id} className="border-b border-border last:border-0">
                                                            <td className="px-4 py-3">
                                                                <p className="font-medium">{product?.name}</p>
                                                                {item.description && (
                                                                    <p className="text-xs text-muted-foreground">{item.description}</p>
                                                                )}
                                                            </td>
                                                            <td className="px-4 py-3 text-right font-mono">{item.quantity}</td>
                                                            <td className="px-4 py-3 text-right">
                                                                <div className="flex items-center justify-end gap-2">
                                                                    <span className="font-mono">{item.received_quantity}</span>
                                                                    <div className="h-2 w-16 overflow-hidden rounded-full bg-secondary">
                                                                        <div
                                                                            className="h-full bg-green-500"
                                                                            style={{ width: `${Math.min(receivedPercent, 100)}%` }}
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="px-4 py-3 text-right font-mono">{formatCurrency(item.unit_price)}</td>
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
                                                <span className="font-mono">{formatCurrency(selectedPO.subtotal)}</span>
                                            </div>
                                            {parseFloat(selectedPO.discount_amount) > 0 && (
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-muted-foreground">Discount</span>
                                                    <span className="font-mono text-red-600">-{formatCurrency(selectedPO.discount_amount)}</span>
                                                </div>
                                            )}
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">VAT (13%)</span>
                                                <span className="font-mono">{formatCurrency(selectedPO.vat_amount)}</span>
                                            </div>
                                            <div className="border-t border-border pt-2">
                                                <div className="flex justify-between font-medium">
                                                    <span>Total</span>
                                                    <span className="font-mono text-lg">{formatCurrency(selectedPO.total_amount)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Notes */}
                                    {selectedPO.notes && (
                                        <div>
                                            <h4 className="mb-2 text-sm font-medium text-muted-foreground">Notes</h4>
                                            <p className="text-sm">{selectedPO.notes}</p>
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-end gap-2 pt-4">
                                    <Button variant="outline" className="gap-2">
                                        <Printer className="h-4 w-4" />
                                        Print
                                    </Button>
                                    {selectedPO.status === 'approved' && (
                                        <Button className="gap-2">
                                            <Package className="h-4 w-4" />
                                            Create GRN
                                        </Button>
                                    )}
                                    {selectedPO.status === 'draft' && (
                                        <Button className="gap-2">
                                            Submit for Approval
                                        </Button>
                                    )}
                                </div>
                            </>
                        )}
                    </DialogContent>
                </Dialog>

                <AddPurchaseOrderForm
                    open={showAddForm}
                    onOpenChange={setShowAddForm}
                    onSubmit={handleAddPO}
                />
            </div>
        </AppLayout>
    );
}
