'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, Package, AlertTriangle, TrendingDown, DollarSign } from 'lucide-react';

interface InventoryReportRow {
    code: string;
    name: string;
    category: string;
    unit: string;
    stock_qty: number;
    reorder_level: number;
    unit_cost: number;
    stock_value: number;
    valuation_method: string;
    status: 'ok' | 'low' | 'out';
}

const mockInventory: InventoryReportRow[] = [
    { code: 'SKU-001', name: 'Laptop - Dell Inspiron 15', category: 'Electronics',     unit: 'Pcs',  stock_qty: 15, reorder_level: 5,  unit_cost: 72000, stock_value: 1080000, valuation_method: 'average', status: 'ok'  },
    { code: 'SKU-002', name: 'Printer - HP LaserJet Pro', category: 'Electronics',     unit: 'Pcs',  stock_qty: 8,  reorder_level: 3,  unit_cost: 45000, stock_value: 360000,  valuation_method: 'average', status: 'ok'  },
    { code: 'SKU-003', name: 'Office Chair - Executive',  category: 'Furniture',       unit: 'Pcs',  stock_qty: 12, reorder_level: 5,  unit_cost: 8500,  stock_value: 102000,  valuation_method: 'average', status: 'ok'  },
    { code: 'SKU-004', name: 'A4 Paper Ream',             category: 'Office Supplies', unit: 'Ream', stock_qty: 8,  reorder_level: 25, unit_cost: 450,   stock_value: 3600,    valuation_method: 'fifo',    status: 'low' },
    { code: 'SKU-005', name: 'Toner Cartridge HP',        category: 'Office Supplies', unit: 'Pcs',  stock_qty: 2,  reorder_level: 10, unit_cost: 2800,  stock_value: 5600,    valuation_method: 'average', status: 'low' },
    { code: 'SKU-006', name: 'Laptop Bag 15.6"',          category: 'Accessories',     unit: 'Pcs',  stock_qty: 0,  reorder_level: 5,  unit_cost: 1800,  stock_value: 0,       valuation_method: 'average', status: 'out' },
    { code: 'SKU-007', name: 'USB Flash Drive 32GB',      category: 'Electronics',     unit: 'Pcs',  stock_qty: 3,  reorder_level: 15, unit_cost: 850,   stock_value: 2550,    valuation_method: 'fifo',    status: 'low' },
    { code: 'SKU-008', name: 'Ethernet Cable 5m',         category: 'Networking',      unit: 'Pcs',  stock_qty: 25, reorder_level: 10, unit_cost: 350,   stock_value: 8750,    valuation_method: 'average', status: 'ok'  },
    { code: 'SKU-009', name: 'HDMI Cable 3m',             category: 'Accessories',     unit: 'Pcs',  stock_qty: 18, reorder_level: 10, unit_cost: 650,   stock_value: 11700,   valuation_method: 'average', status: 'ok'  },
    { code: 'SKU-010', name: 'Whiteboard Marker Set',     category: 'Office Supplies', unit: 'Set',  stock_qty: 1,  reorder_level: 5,  unit_cost: 280,   stock_value: 280,     valuation_method: 'fifo',    status: 'low' },
];

const statusConfig = {
    ok:  { label: 'In Stock',  color: 'bg-green-100 text-green-700'  },
    low: { label: 'Low Stock', color: 'bg-amber-100 text-amber-700'  },
    out: { label: 'Out',       color: 'bg-red-100 text-red-700'      },
};

const fmt = (v: number) => `Rs ${v.toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

const categories = [...new Set(mockInventory.map(i => i.category))];

export default function InventoryReportPage() {
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [statusFilter, setStatusFilter]     = useState<'all' | 'ok' | 'low' | 'out'>('all');

    const filtered = mockInventory.filter(row => {
        if (categoryFilter !== 'all' && row.category !== categoryFilter) return false;
        if (statusFilter   !== 'all' && row.status   !== statusFilter)   return false;
        return true;
    });

    const totalValue  = filtered.reduce((s, r) => s + r.stock_value, 0);
    const totalItems  = filtered.reduce((s, r) => s + r.stock_qty, 0);
    const lowCount    = mockInventory.filter(r => r.status === 'low').length;
    const outCount    = mockInventory.filter(r => r.status === 'out').length;

    // Category breakdown
    const byCategory = categories.map(cat => ({
        category: cat,
        value: mockInventory.filter(r => r.category === cat).reduce((s, r) => s + r.stock_value, 0),
        items: mockInventory.filter(r => r.category === cat).length,
    })).sort((a, b) => b.value - a.value);

    return (
        <AppLayout>
            <PageHeader
                title="Inventory Report"
                description="Current stock levels, valuations and status overview"
                children={<Button variant="outline"><Download className="h-4 w-4 mr-2" /> Export</Button>}
            />

            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <Card><CardContent className="pt-5 flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg"><DollarSign className="h-5 w-5 text-blue-600" /></div>
                    <div><p className="text-xs text-muted-foreground">Total Stock Value</p><p className="text-xl font-bold text-blue-600">{fmt(totalValue)}</p></div>
                </CardContent></Card>
                <Card><CardContent className="pt-5 flex items-center gap-3">
                    <div className="p-2 bg-green-50 rounded-lg"><Package className="h-5 w-5 text-green-600" /></div>
                    <div><p className="text-xs text-muted-foreground">Total Units</p><p className="text-xl font-bold">{totalItems}</p></div>
                </CardContent></Card>
                <Card><CardContent className="pt-5 flex items-center gap-3">
                    <div className="p-2 bg-amber-50 rounded-lg"><AlertTriangle className="h-5 w-5 text-amber-600" /></div>
                    <div><p className="text-xs text-muted-foreground">Low Stock Items</p><p className="text-xl font-bold text-amber-600">{lowCount}</p></div>
                </CardContent></Card>
                <Card><CardContent className="pt-5 flex items-center gap-3">
                    <div className="p-2 bg-red-50 rounded-lg"><TrendingDown className="h-5 w-5 text-red-600" /></div>
                    <div><p className="text-xs text-muted-foreground">Out of Stock</p><p className="text-xl font-bold text-red-600">{outCount}</p></div>
                </CardContent></Card>
            </div>

            {/* Category breakdown */}
            <Card className="mb-6">
                <CardContent className="pt-5">
                    <h3 className="font-semibold mb-3 text-sm">Value by Category</h3>
                    <div className="space-y-2">
                        {byCategory.map(cat => (
                            <div key={cat.category} className="flex items-center gap-3">
                                <span className="text-sm w-36 truncate text-muted-foreground">{cat.category}</span>
                                <div className="flex-1 bg-muted/30 rounded-full h-2 overflow-hidden">
                                    <div className="bg-primary h-full rounded-full" style={{ width: `${totalValue > 0 ? (cat.value / totalValue) * 100 : 0}%` }} />
                                </div>
                                <span className="text-sm font-mono font-medium w-28 text-right">{fmt(cat.value)}</span>
                                <span className="text-xs text-muted-foreground w-16 text-right">{cat.items} items</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Filters */}
            <div className="flex gap-3 mb-4">
                <select className="border border-input rounded-lg px-3 py-1.5 text-sm bg-background" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
                    <option value="all">All Categories</option>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select className="border border-input rounded-lg px-3 py-1.5 text-sm bg-background" value={statusFilter} onChange={e => setStatusFilter(e.target.value as 'all' | 'ok' | 'low' | 'out')}>
                    <option value="all">All Statuses</option>
                    <option value="ok">In Stock</option>
                    <option value="low">Low Stock</option>
                    <option value="out">Out of Stock</option>
                </select>
            </div>

            {/* Table */}
            <div className="rounded-lg border border-border overflow-hidden bg-card">
                <table className="w-full text-sm">
                    <thead className="bg-muted/50">
                    <tr>
                        <th className="text-left px-4 py-3 font-semibold">Code</th>
                        <th className="text-left px-4 py-3 font-semibold">Item Name</th>
                        <th className="text-left px-4 py-3 font-semibold">Category</th>
                        <th className="text-right px-4 py-3 font-semibold">Stock</th>
                        <th className="text-right px-4 py-3 font-semibold">Reorder</th>
                        <th className="text-right px-4 py-3 font-semibold">Unit Cost</th>
                        <th className="text-right px-4 py-3 font-semibold">Stock Value</th>
                        <th className="text-left px-4 py-3 font-semibold">Method</th>
                        <th className="text-left px-4 py-3 font-semibold">Status</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filtered.map(row => (
                        <tr key={row.code} className="border-t border-border hover:bg-muted/10">
                            <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{row.code}</td>
                            <td className="px-4 py-2 font-medium">{row.name}</td>
                            <td className="px-4 py-2 text-sm text-muted-foreground">{row.category}</td>
                            <td className={`px-4 py-2 text-right font-mono font-semibold ${row.stock_qty === 0 ? 'text-red-600' : row.status === 'low' ? 'text-amber-600' : ''}`}>
                                {row.stock_qty} {row.unit}
                            </td>
                            <td className="px-4 py-2 text-right font-mono text-muted-foreground">{row.reorder_level}</td>
                            <td className="px-4 py-2 text-right font-mono">{fmt(row.unit_cost)}</td>
                            <td className="px-4 py-2 text-right font-mono font-semibold">{row.stock_value > 0 ? fmt(row.stock_value) : '—'}</td>
                            <td className="px-4 py-2 uppercase text-xs text-muted-foreground">{row.valuation_method}</td>
                            <td className="px-4 py-2">
                                <Badge className={`${statusConfig[row.status].color} text-xs`}>{statusConfig[row.status].label}</Badge>
                            </td>
                        </tr>
                    ))}
                    <tr className="border-t-2 border-border bg-muted/50">
                        <td colSpan={6} className="px-4 py-3 font-bold">Total</td>
                        <td className="px-4 py-3 text-right font-mono font-bold">{fmt(totalValue)}</td>
                        <td colSpan={2} />
                    </tr>
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}