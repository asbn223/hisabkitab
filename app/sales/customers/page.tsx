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
import { AddCustomerForm } from '@/components/forms/add-customer-form';
import { mockCustomers, mockInvoices } from '@/lib/mock-data';
import type { Customer } from '@/lib/types';
import {
    Users,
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

export default function CustomersPage() {
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [customers, setCustomers] = useState(mockCustomers);

    const handleAddCustomer = (customerData: Partial<Customer>) => {
        const newCustomer: Customer = {
            id: customers.length + 1,
            code: customerData.code || `CUST-${String(customers.length + 1).padStart(4, '0')}`,
            name: customerData.name || '',
            name_nepali: customerData.name_nepali || '',
            pan_number: customerData.pan_number || '',
            email: customerData.email || '',
            phone: customerData.phone || '',
            mobile: customerData.mobile || '',
            address: customerData.address || '',
            city: customerData.city || '',
            credit_limit: customerData.credit_limit || '0.00',
            credit_days: customerData.credit_days || 30,
            outstanding_balance: customerData.outstanding_balance || '0.00',
            is_active: customerData.is_active ?? true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };
        setCustomers([newCustomer, ...customers]);
    };

    const columns = [
        {
            key: 'code',
            header: 'Code',
            render: (customer: Customer) => (
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                        {customer.name.charAt(0)}
                    </div>
                    <span className="font-mono">{customer.code}</span>
                </div>
            ),
        },
        {
            key: 'name',
            header: 'Customer Name',
            render: (customer: Customer) => (
                <div>
                    <p className="font-medium">{customer.name}</p>
                    {customer.name_nepali && (
                        <p className="text-xs text-muted-foreground">{customer.name_nepali}</p>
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
            render: (customer: Customer) => (
                <div className="text-sm">
                    {customer.mobile && <p>{customer.mobile}</p>}
                    {customer.email && <p className="text-muted-foreground">{customer.email}</p>}
                </div>
            ),
        },
        {
            key: 'city',
            header: 'Location',
        },
        {
            key: 'credit_limit',
            header: 'Credit Limit',
            className: 'text-right font-mono',
            render: (customer: Customer) => formatCurrency(customer.credit_limit),
        },
        {
            key: 'outstanding_balance',
            header: 'Outstanding',
            className: 'text-right',
            render: (customer: Customer) => {
                const balance = parseFloat(customer.outstanding_balance);
                return (
                    <span className={`font-mono font-medium ${balance > 0 ? 'text-amber-600' : ''}`}>
            {formatCurrency(customer.outstanding_balance)}
          </span>
                );
            },
        },
        {
            key: 'status',
            header: 'Status',
            render: (customer: Customer) => (
                <Badge className={customer.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}>
                    {customer.is_active ? 'Active' : 'Inactive'}
                </Badge>
            ),
        },
        {
            key: 'actions',
            header: '',
            className: 'w-24',
            render: (customer: Customer) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCustomer(customer);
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
        totalCustomers: customers.length,
        activeCustomers: customers.filter((c) => c.is_active).length,
        totalReceivables: customers.reduce(
            (sum, c) => sum + parseFloat(c.outstanding_balance),
            0
        ),
        avgCreditLimit: customers.reduce((sum, c) => sum + parseFloat(c.credit_limit), 0) / customers.length,
    };

    // Get customer invoices
    const getCustomerInvoices = (customerId: number) =>
        mockInvoices.filter((inv) => inv.customer_id === customerId);

    return (
        <AppLayout>
            <div className="space-y-6">
                <PageHeader
                    title="Customers"
                    description="Manage your customer database"
                />
                <Button onClick={() => setShowAddForm(true)} className="gap-2">
                    <Plus className="h-4 w-4" />
                    New Customer
                </Button>

                {/* Summary Cards */}
                <div className="grid grid-cols-4 gap-4">
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-primary/10 p-3">
                                    <Users className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Customers</p>
                                    <p className="text-2xl font-bold">{stats.totalCustomers}</p>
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
                                    <p className="text-2xl font-bold text-green-600">{stats.activeCustomers}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-amber-100 p-3">
                                    <CreditCard className="h-6 w-6 text-amber-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Receivables</p>
                                    <p className="text-2xl font-bold">{formatCurrency(stats.totalReceivables.toString())}</p>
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
                                    <p className="text-sm text-muted-foreground">Avg Credit Limit</p>
                                    <p className="text-2xl font-bold">{formatCurrency(stats.avgCreditLimit.toString())}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Customers Table */}
                <DataTable
                    data={customers}
                    columns={columns}
                    searchPlaceholder="Search customers by name, code, or PAN..."
                    searchKeys={['code', 'name', 'name_nepali', 'pan_number', 'email']}
                    pageSize={10}
                />

                {/* Customer Detail Modal */}
                <Dialog open={!!selectedCustomer} onOpenChange={() => setSelectedCustomer(null)}>
                    <DialogContent className="max-w-3xl">
                        {selectedCustomer && (
                            <>
                                <DialogHeader>
                                    <DialogTitle className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-medium text-primary-foreground">
                                            {selectedCustomer.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p>{selectedCustomer.name}</p>
                                            {selectedCustomer.name_nepali && (
                                                <p className="text-sm font-normal text-muted-foreground">
                                                    {selectedCustomer.name_nepali}
                                                </p>
                                            )}
                                        </div>
                                    </DialogTitle>
                                    <DialogDescription>
                                        Customer Code: {selectedCustomer.code}
                                    </DialogDescription>
                                </DialogHeader>

                                <div className="grid gap-6 md:grid-cols-2">
                                    {/* Contact Info */}
                                    <div className="space-y-4">
                                        <h4 className="font-medium">Contact Information</h4>
                                        <div className="space-y-3">
                                            {selectedCustomer.email && (
                                                <div className="flex items-center gap-3 text-sm">
                                                    <Mail className="h-4 w-4 text-muted-foreground" />
                                                    <span>{selectedCustomer.email}</span>
                                                </div>
                                            )}
                                            {selectedCustomer.phone && (
                                                <div className="flex items-center gap-3 text-sm">
                                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                                    <span>{selectedCustomer.phone}</span>
                                                </div>
                                            )}
                                            {selectedCustomer.mobile && (
                                                <div className="flex items-center gap-3 text-sm">
                                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                                    <span>{selectedCustomer.mobile} (Mobile)</span>
                                                </div>
                                            )}
                                            {selectedCustomer.address && (
                                                <div className="flex items-start gap-3 text-sm">
                                                    <MapPin className="h-4 w-4 text-muted-foreground" />
                                                    <span>
                            {selectedCustomer.address}
                                                        {selectedCustomer.city && `, ${selectedCustomer.city}`}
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
                                                <span className="font-mono font-medium">{selectedCustomer.pan_number || 'N/A'}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Credit Limit</span>
                                                <span className="font-mono font-medium">{formatCurrency(selectedCustomer.credit_limit)}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Credit Days</span>
                                                <span className="font-medium">{selectedCustomer.credit_days} days</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Outstanding Balance</span>
                                                <span className={`font-mono font-medium ${
                                                    parseFloat(selectedCustomer.outstanding_balance) > 0 ? 'text-amber-600' : ''
                                                }`}>
                          {formatCurrency(selectedCustomer.outstanding_balance)}
                        </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Recent Invoices */}
                                    <div className="space-y-4 md:col-span-2">
                                        <h4 className="font-medium">Recent Invoices</h4>
                                        <div className="rounded-lg border border-border">
                                            <table className="w-full">
                                                <thead>
                                                <tr className="border-b border-border bg-secondary/50">
                                                    <th className="px-4 py-2 text-left text-sm font-medium">Invoice</th>
                                                    <th className="px-4 py-2 text-left text-sm font-medium">Date</th>
                                                    <th className="px-4 py-2 text-left text-sm font-medium">Status</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Amount</th>
                                                    <th className="px-4 py-2 text-right text-sm font-medium">Balance</th>
                                                </tr>
                                                </thead>
                                                <tbody>
                                                {getCustomerInvoices(selectedCustomer.id).map((invoice) => (
                                                    <tr key={invoice.id} className="border-b border-border last:border-0">
                                                        <td className="px-4 py-2 font-mono text-sm">{invoice.invoice_number}</td>
                                                        <td className="px-4 py-2 text-sm">{invoice.date}</td>
                                                        <td className="px-4 py-2">
                                                            <Badge
                                                                className={
                                                                    invoice.status === 'paid'
                                                                        ? 'bg-green-100 text-green-700'
                                                                        : invoice.status === 'partial'
                                                                            ? 'bg-amber-100 text-amber-700'
                                                                            : 'bg-blue-100 text-blue-700'
                                                                }
                                                            >
                                                                {invoice.status}
                                                            </Badge>
                                                        </td>
                                                        <td className="px-4 py-2 text-right font-mono text-sm">
                                                            {formatCurrency(invoice.total_amount)}
                                                        </td>
                                                        <td className="px-4 py-2 text-right font-mono text-sm">
                                                            {formatCurrency(invoice.balance_due)}
                                                        </td>
                                                    </tr>
                                                ))}
                                                {getCustomerInvoices(selectedCustomer.id).length === 0 && (
                                                    <tr>
                                                        <td colSpan={5} className="px-4 py-4 text-center text-sm text-muted-foreground">
                                                            No invoices found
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
                                    <Button variant="outline">Create Invoice</Button>
                                    <Button>Edit Customer</Button>
                                </div>
                            </>
                        )}
                    </DialogContent>
                </Dialog>

                <AddCustomerForm
                    open={showAddForm}
                    onOpenChange={setShowAddForm}
                    onSubmit={handleAddCustomer}
                />
            </div>
        </AppLayout>
    );
}
