'use client';

import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle, Package, ShoppingCart, TrendingDown, RefreshCw } from 'lucide-react';

interface LowStockItem {
    id: number;
    code: string;
    name: string;
    category: string;
    unit: string;
    stock_quantity: string;
    reorder_level: string;
    reorder_quantity: string;
    shortage: string;
    suggested_order: string;
    last_purchase_price: string;
    supplier_name: string;
}

const mockLowStock: LowStockItem[] = [
    { id: 1, code: 'SKU-005', name: 'Toner Cartridge HP', category: 'Office Supplies', unit: 'Pcs', stock_quantity: '2', reorder_level: '10', reorder_quantity: '20', shortage: '8', suggested_order: '20', last_purchase_price: '2800.00', supplier_name: 'Office Mart Nepal' },
    { id: 2, code: 'SKU-008', name: 'USB Flash Drive 32GB', category: 'Electronics', unit: 'Pcs', stock_quantity: '3', reorder_level: '15', reorder_quantity: '50', shortage: '12', suggested_order: '50', last_purchase_price: '850.00', supplier_name: 'Tech Supplies Pvt Ltd' },
    { id: 3, code: 'SKU-012', name: 'Ethernet Cable 5m', category: 'Networking', unit: 'Pcs', stock_quantity: '5', reorder_level: '20', reorder_quantity: '50', shortage: '15', suggested_order: '50', last_purchase_price: '350.00', supplier_name: 'Network Solutions Nepal' },
    { id: 4, code: 'SKU-015', name: 'Printer Paper A4 80gsm', category: 'Office Supplies', unit: 'Ream', stock_quantity: '8', reorder_level: '25', reorder_quantity: '100', shortage: '17', suggested_order: '100', last_purchase_price: '450.00', supplier_name: 'Office Mart Nepal' },
    { id: 5, code: 'SKU-019', name: 'Whiteboard Marker Set', category: 'Office Supplies', unit: 'Set', stock_quantity: '1', reorder_level: '5', reorder_quantity: '10', shortage: '4', suggested_order: '10', last_purchase_price: '280.00', supplier_name: 'Stationery House' },
    { id: 6, code: 'SKU-023', name: 'Laptop Bag 15.6"', category: 'Accessories', unit: 'Pcs', stock_quantity: '0', reorder_level: '5', reorder_quantity: '10', shortage: '5', suggested_order: '10', last_purchase_price: '1800.00', supplier_name: 'Tech Supplies Pvt Ltd' },
    { id: 7, code: 'SKU-027', name: 'HDMI Cable 3m', category: 'Accessories', unit: 'Pcs', stock_quantity: '2', reorder_level: '10', reorder_quantity: '25', shortage: '8', suggested_order: '25', last_purchase_price: '650.00', supplier_name: 'Network Solutions Nepal' },
    { id: 8, code: 'SKU-031', name: 'Stapler Remover', category: 'Office Supplies', unit: 'Pcs', stock_quantity: '0', reorder_level: '3', reorder_quantity: '10', shortage: '3', suggested_order: '10', last_purchase_price: '120.00', supplier_name: 'Stationery House' },
];

const formatCurrency = (val: string) =>
    `Rs ${parseFloat(val).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

const getUrgency = (stock: string, reorder: string): 'critical' | 'low' | 'moderate' => {
    const s = parseFloat(stock);
    const r = parseFloat(reorder);
    if (s === 0) return 'critical';
    if (s <= r * 0.3) return 'critical';
    if (s <= r * 0.6) return 'low';
    return 'moderate';
};

const urgencyConfig = {
    critical: { label: 'Critical', color: 'bg-red-100 text-red-700' },
    low: { label: 'Low', color: 'bg-orange-100 text-orange-700' },
    moderate: { label: 'Moderate', color: 'bg-yellow-100 text-yellow-700' },
};

export default function LowStockAlertsPage() {
    const critical = mockLowStock.filter(i => getUrgency(i.stock_quantity, i.reorder_level) === 'critical');
    const outOfStock = mockLowStock.filter(i => parseFloat(i.stock_quantity) === 0);

    const totalReorderValue = mockLowStock.reduce((s, i) =>
        s + parseFloat(i.suggested_order) * parseFloat(i.last_purchase_price), 0);

    const columns = [
        {
            key: 'code',
            header: 'Item',
            render: (i: LowStockItem) => (
                <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <div>
                        <p className="font-medium text-sm">{i.name}</p>
                        <p className="text-xs text-muted-foreground font-mono">{i.code}</p>
                    </div>
                </div>
            ),
        },
        {
            key: 'category',
            header: 'Category',
            render: (i: LowStockItem) => <span className="text-xs text-muted-foreground">{i.category}</span>,
        },
        {
            key: 'urgency',
            header: 'Urgency',
            render: (i: LowStockItem) => {
                const u = getUrgency(i.stock_quantity, i.reorder_level);
                const cfg = urgencyConfig[u];
                return (
                    <Badge className={`${cfg.color} text-xs flex items-center gap-1 w-fit`}>
                        <AlertTriangle className="h-3 w-3" />
                        {cfg.label}
                    </Badge>
                );
            },
        },
        {
            key: 'stock',
            header: 'In Stock',
            render: (i: LowStockItem) => (
                <div>
                    <span className={`font-mono font-semibold ${parseFloat(i.stock_quantity) === 0 ? 'text-red-600' : 'text-orange-600'}`}>
                        {i.stock_quantity} {i.unit}
                    </span>
                    <p className="text-xs text-muted-foreground">Min: {i.reorder_level}</p>
                </div>
            ),
        },
        {
            key: 'shortage',
            header: 'Shortage',
            render: (i: LowStockItem) => (
                <span className="font-mono text-red-600 font-semibold">-{i.shortage} {i.unit}</span>
            ),
        },
        {
            key: 'suggested',
            header: 'Suggested Order',
            render: (i: LowStockItem) => (
                <div>
                    <p className="font-mono font-medium">{i.suggested_order} {i.unit}</p>
                    <p className="text-xs text-muted-foreground">{formatCurrency(String(parseFloat(i.suggested_order) * parseFloat(i.last_purchase_price)))}</p>
                </div>
            ),
        },
        {
            key: 'supplier',
            header: 'Supplier',
            render: (i: LowStockItem) => <span className="text-sm text-muted-foreground">{i.supplier_name}</span>,
        },
        {
            key: 'actions',
            header: 'Actions',
            render: (_i: LowStockItem) => (
                <Button size="sm" variant="outline">
                    <ShoppingCart className="h-3 w-3 mr-1" /> Create PO
                </Button>
            ),
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="Low Stock Alerts"
                description="Items that have fallen below their reorder level"
                children={
                    <Button variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" /> Refresh
                    </Button>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card>
                    <CardContent className="pt-5">
                        <div className="flex items-center gap-2 mb-1">
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                            <p className="text-xs text-muted-foreground">Critical Items</p>
                        </div>
                        <p className="text-2xl font-bold text-red-600">{critical.length}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5">
                        <div className="flex items-center gap-2 mb-1">
                            <TrendingDown className="h-4 w-4 text-orange-500" />
                            <p className="text-xs text-muted-foreground">Out of Stock</p>
                        </div>
                        <p className="text-2xl font-bold text-orange-600">{outOfStock.length}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5">
                        <div className="flex items-center gap-2 mb-1">
                            <Package className="h-4 w-4 text-yellow-500" />
                            <p className="text-xs text-muted-foreground">Total Low Stock Items</p>
                        </div>
                        <p className="text-2xl font-bold">{mockLowStock.length}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5">
                        <div className="flex items-center gap-2 mb-1">
                            <ShoppingCart className="h-4 w-4 text-blue-500" />
                            <p className="text-xs text-muted-foreground">Est. Reorder Value</p>
                        </div>
                        <p className="text-2xl font-bold">Rs {(totalReorderValue / 1000).toFixed(0)}K</p>
                    </CardContent>
                </Card>
            </div>

            <DataTable columns={columns} data={mockLowStock} />
        </AppLayout>
    );
}