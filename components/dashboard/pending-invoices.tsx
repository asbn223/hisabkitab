'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { mockInvoices } from '@/lib/mock-data';
import { mockCustomers } from '@/lib/mock-data';

const statusColors: Record<string, string> = {
    draft: 'bg-secondary text-secondary-foreground',
    sent: 'bg-blue-100 text-blue-700',
    partial: 'bg-amber-100 text-amber-700',
    paid: 'bg-green-100 text-green-700',
    overdue: 'bg-red-100 text-red-700',
    cancelled: 'bg-gray-100 text-gray-600',
};

const formatCurrency = (amount: string) => {
    return `Rs ${parseFloat(amount).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;
};

export function PendingInvoices() {
    const pendingInvoices = mockInvoices.filter(
        (inv) => inv.status !== 'paid' && inv.status !== 'cancelled'
    );

    return (
        <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Pending Invoices</CardTitle>
                    <CardDescription>Outstanding receivables</CardDescription>
                </div>
                <Link href="/sales/invoices">
                    <Button variant="ghost" size="sm" className="gap-1">
                        View All
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </Link>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {pendingInvoices.map((invoice) => {
                        const customer = mockCustomers.find((c) => c.id === invoice.customer_id);

                        return (
                            <div
                                key={invoice.id}
                                className="flex items-center justify-between rounded-lg border border-border p-4"
                            >
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium">{invoice.invoice_number}</span>
                                        <Badge className={statusColors[invoice.status]}>
                                            {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{customer?.name}</p>
                                    <p className="text-xs text-muted-foreground">Due: {invoice.due_date}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold">{formatCurrency(invoice.balance_due)}</p>
                                    <p className="text-xs text-muted-foreground">
                                        of {formatCurrency(invoice.total_amount)}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
