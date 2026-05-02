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
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { AddSupplierForm } from '@/components/forms/add-supplier-form';
import { mockSuppliers, mockPurchaseOrders } from '@/lib/mock-data';
import type { Supplier } from '@/lib/types';
import {
    Truck,
    Mail,
    Phone,
    MapPin,
    CreditCard,
    Eye,
    Edit,
    FileText,
    Building2,
    Plus,
} from 'lucide-react';

const formatCurrency = (amount: string) => {
    return `Rs ${parseFloat(amount).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;
};

export default function SuppliersPage() {
    const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [suppliers, setSuppliers] = useState(mockSuppliers);

    const handleAddSupplier = (supplierData: Partial<Supplier>) => {
        const newSupplier: Supplier = {
            id: suppliers.length + 1,
            code: supplierData.code || `SUPP-${String(suppliers.length + 1).padStart(4, '0')}`,
            name: supplierData.name || '',
            name_nepali: supplierData.name_nepali || '',
            pan_number: supplierData.pan_number || '',
            email: supplierData.email || '',
            phone: supplierData.phone || '',
            mobile: supplierData.mobile || '',
            address: supplierData.address || '',
            city: supplierData.city || '',
            credit_limit: supplierData.credit_limit || '0.00',
            payment_terms: supplierData.payment_terms || 30,
            outstanding_balance: supplierData.outstanding_balance || '0.00',
            is_active: supplierData.is_active ?? true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };
        setSuppliers([newSupplier, ...suppliers]);
    };

    const columns = [
        {
            key: 'code',
            header: 'Code',
            render: (supplier: Supplier) => (
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-sm font-medium text-orange-600">
                        {supplier.name.charAt(0)}
                    </div>
                    <span className="font-mono">{supplier.code}</span>
                </div>
            ),
        },
        {
            key: 'name',
            header: 'Supplier Name',
            render: (supplier: Supplier) => (
                <div>
                    <p className="font-medium">{supplier.name}</p>
                    {supplier.name_nepali && (
                        <p className="text-xs text-muted-foreground">{supplier.name_nepali}</p>
                    )}
                </div>
            ),
        },
        {
            key: 'pan_number',
            header: 'PAN',
            className: 'font-mono',
        },
        {
            key: 'contact',
            header: 'Contact',
            render: (supplier: Supplier) => (
                <div className="text-sm">
                    {supplier.mobile && <p>{supplier.mobile}</p>}
                    {supplier.email && <p className="text-muted-foreground">{supplier.email}</p>}
                </div>
            ),
        },
        {
            key: 'city',
            header: 'Location',
        },
        {
            key: 'payment_terms',
            header: 'Terms',
            render: (supplier: Supplier) => (
                <span>{supplier.payment_terms} days</span>
            ),
        },
        {
            key: 'outstanding_balance',
            header: 'Payable',
            className: 'text-right',
            render: (supplier: Supplier) => {
                const balance = parseFloat(supplier.outstanding_balance);
                return (
                    <span className={`font-mono font-medium ${balance > 0 ? 'text-orange-600' : ''}`}>
            {formatCurrency(supplier.outstanding_balance)}
          </span>
                );
            },
        },
        {
            key: 'status',
            header: 'Status',
            render: (supplier: Supplier) => (
                <Badge className={supplier.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}>
                    {supplier.is_active ? 'Active' : 'Inactive'}
                </Badge>
            ),
        },
        {
            key: 'actions',
            header: '',
            className: 'w-24',
            render: (supplier: Supplier) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSupplier(supplier);
                        }}
                    >
                        <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="h-4 w-4" />
                    </Button>
                </div>
            ),
        },
    ];

    // Summary stats
    const stats = {
        totalSuppliers: suppliers.length,
        activeSuppliers: suppliers.filter((s) => s.is_active).length,
        totalPayables: suppliers.reduce(
            (sum, s) => sum + parseFloat(s.outstanding_balance),
            0
        ),
        avgPaymentTerms: Math.round(
            suppliers.reduce((sum, s) => sum + s.payment_terms, 0) / suppliers.length
        ),
    };

    // Get supplier POs
    const getSupplierPOs = (supplierId: number) =>
        mockPurchaseOrders.filter((po) => po.supplier_id === supplierId);

    return (
        <AppLayout>
            <div className="space-y-6">
                <PageHeader
                    title="Suppliers"
                    description="Manage your vendor database"
                />
                <Button onClick={() => setShowAddForm(true)} className="gap-2">
                    <Plus className="h-4 w-4" />
                    New Supplier
                </Button>

                {/* Summary Cards */}
                <div className="grid grid-cols-4 gap-4">
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-orange-100 p-3">
                                    <Truck className="h-6 w-6 text-orange-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Suppliers</p>
                                    <p className="text-2xl font-bold">{stats.totalSuppliers}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-green-100 p-3">
                                    <Building2 className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Active</p>
                                    <p className="text-2xl font-bold text-green-600">{stats.activeSuppliers}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-red-100 p-3">
                                    <CreditCard className="h-6 w-6 text-red-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Payables</p>
                                    <p className="text-2xl font-bold">{formatCurrency(stats.totalPayables.toString())}</p>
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
                                    <p className="text-sm text-muted-foreground">Avg Payment Terms</p>
                                    <p className="text-2xl font-bold">{stats.avgPaymentTerms} days</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Suppliers Table */}
                <DataTable
                    data={suppliers}
                    columns={columns}
                    searchPlaceholder="Search suppliers by name, code, or PAN..."
                    searchKeys={['code', 'name', 'name_nepali', 'pan_number', 'email']}
                    pageSize={10}
                />

                {/* Supplier Detail Modal */}
                <Dialog open={!!selectedSupplier} onOpenChange={() => setSelectedSupplier(null)}>
                    <DialogContent className="max-w-3xl">
                        {selectedSupplier && (
                            <>
                                <DialogHeader>
                                    <DialogTitle className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 text-lg font-medium text-white">
                                            {selectedSupplier.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p>{selectedSupplier.name}</p>
                                            {selectedSupplier.name_nepali && (
                                                <p className="text-sm font-normal text-muted-foreground">
                                                    {selectedSupplier.name_nepali}
                                                </p>
                                            )}
                                        </div>
                                    </DialogTitle>
                                    <DialogDescription>
                                        Supplier Code: {selectedSupplier.code}
                                    </DialogDescription>
                                </DialogHeader>

                                <div className="grid gap-6 md:grid-cols-2">
                                    {/* Contact Info */}
                                    <div className="space-y-4">
                                        <h4 className="font-medium">Contact Information</h4>
                                        <div className="space-y-3">
                                            {selectedSupplier.email && (
                                                <div className="flex items-center gap-3 text-sm">
                                                    <Mail className="h-4 w-4 text-muted-foreground" />
                                                    <span>{selectedSupplier.email}</span>
                                                </div>
                                            )}
                                            {selectedSupplier.phone && (
                                                <div className="flex items-center gap-3 text-sm">
                                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                                    <span>{selectedSupplier.phone}</span>
                                                </div>
                                            )}
                                            {selectedSupplier.mobile && (
                                                <div className="flex items-center gap-3 text-sm">
                                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                                    <span>{selectedSupplier.mobile} (Mobile)</span>
                                                </div>
                                            )}
                                            {selectedSupplier.address && (
                                                <div className="flex items-start gap-3 text-sm">
                                                    <MapPin className="h-4 w-4 text-muted-foreground" />
                                                    <span>
                            {selectedSupplier.address}
                                                        {selectedSupplier.city && `, ${selectedSupplier.city}`}
                          </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Financial Info */}
                                    <div className="space-y-4">
                                        <h4 className="font-medium">Financial Information</h4>
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">PAN Number</span>
                                                <span className="font-mono font-medium">{selectedSupplier.pan_number || 'N/A'}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Credit Limit</span>
                                                <span className="font-mono font-medium">{formatCurrency(selectedSupplier.credit_limit)}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Payment Terms</span>
                                                <span className="font-medium">{selectedSupplier.payment_terms} days</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Outstanding Balance</span>
                                                <span className={`font-mono font-medium ${
                                                    parseFloat(selectedSupplier.outstanding_balance) > 0 ? 'text-orange-600' : ''
                                                }`}>
                          {formatCurrency(selectedSupplier.outstanding_balance)}
                        </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Recent POs */}
                                    <div className="space-y-4 md:col-span-2">
                                        <h4 className="font-medium">Recent Purchase Orders</h4>
                                        <div className="rounded-lg border border-border">
                                            <table className="w-full">
                                                <thead>
                                                <tr className="border-b border-border bg-secondary/50">
                                                    <th className="px-4 py-2 text-left text-sm font-medium">PO Number</th>
                                                    <th className="px-4 py-2 text-left text-sm font-medium">Date</th>
                                                    <th className="px-4 py-2 text-left text-sm font-medium">Status</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Amount</th>
                                                </tr>
                                                </thead>
                                                <tbody>
                                                {getSupplierPOs(selectedSupplier.id).map((po) => (
                                                    <tr key={po.id} className="border-b border-border last:border-0">
                                                        <td className="px-4 py-2 font-mono text-sm">{po.po_number}</td>
                                                        <td className="px-4 py-2 text-sm">{po.date}</td>
                                                        <td className="px-4 py-2">
                                                            <Badge
                                                                className={
                                                                    po.status === 'received'
                                                                        ? 'bg-green-100 text-green-700'
                                                                        : po.status === 'partial'
                                                                            ? 'bg-amber-100 text-amber-700'
                                                                            : 'bg-blue-100 text-blue-700'
                                                                }
                                                            >
                                                                {po.status}
                                                            </Badge>
                                                        </td>
                                                        <td className="px-4 py-2 text-right font-mono text-sm">
                                                            {formatCurrency(po.total_amount)}
                                                        </td>
                                                    </tr>
                                                ))}
                                                {getSupplierPOs(selectedSupplier.id).length === 0 && (
                                                    <tr>
                                                        <td colSpan={4} className="px-4 py-4 text-center text-sm text-muted-foreground">
                                                            No purchase orders found
                                                        </td>
                                                    </tr>
                                                )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2">
                                    <Button variant="outline">View Statement</Button>
                                    <Button variant="outline">Create PO</Button>
                                    <Button>Edit Supplier</Button>
                                </div>
                            </>
                        )}
                    </DialogContent>
                </Dialog>

                <AddSupplierForm
                    open={showAddForm}
                    onOpenChange={setShowAddForm}
                    onSubmit={handleAddSupplier}
                />
            </div>
        </AppLayout>
    );
}
