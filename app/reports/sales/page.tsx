'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, TrendingUp, Users, ShoppingCart, Percent } from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line,
} from 'recharts';

const monthlyData = [
    { month: 'Shrawan',   sales: 850000,  invoices: 18, customers: 12 },
    { month: 'Bhadra',    sales: 920000,  invoices: 22, customers: 15 },
    { month: 'Ashwin',    sales: 780000,  invoices: 17, customers: 11 },
    { month: 'Kartik',    sales: 1050000, invoices: 25, customers: 18 },
    { month: 'Mangsir',   sales: 960000,  invoices: 21, customers: 14 },
    { month: 'Poush',     sales: 1120000, invoices: 28, customers: 20 },
];

const topCustomers = [
    { name: 'Global Tech Solutions',   amount: 460000, invoices: 5 },
    { name: 'ABC Traders Pvt Ltd',     amount: 339000, invoices: 4 },
    { name: 'Mountain Enterprises',    amount: 270000, invoices: 3 },
    { name: 'Sunrise Trading Co.',     amount: 215000, invoices: 3 },
    { name: 'XYZ Electronics',         amount: 180000, invoices: 2 },
];

const topProducts = [
    { name: 'Laptop - Dell Inspiron 15', qty: 25, amount: 2125000, margin: '15.2%' },
    { name: 'Printer - HP LaserJet Pro', qty: 12, amount: 540000,  margin: '18.5%' },
    { name: 'Office Chair - Executive',  qty: 30, amount: 285000,  margin: '22.1%' },
    { name: 'A4 Paper Ream',             qty: 500, amount: 225000,  margin: '28.0%' },
    { name: 'USB Flash Drive 32GB',      qty: 200, amount: 170000,  margin: '31.4%' },
];

const fmt = (v: number) => `Rs ${(v / 1000).toFixed(0)}K`;
const fmtFull = (v: number) => `Rs ${v.toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

export default function SalesReportPage() {
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate]     = useState('');
    const [groupBy, setGroupBy]   = useState<'day' | 'month'>('month');

    const totalSales    = monthlyData.reduce((s, m) => s + m.sales, 0);
    const totalInvoices = monthlyData.reduce((s, m) => s + m.invoices, 0);
    const totalVAT      = totalSales * 0.13;
    const avgPerInvoice = totalInvoices > 0 ? totalSales / totalInvoices : 0;

    return (
        <AppLayout>
            <PageHeader
                title="Sales Report"
                description="Detailed analysis of sales performance, customers and products"
                children={<Button variant="outline"><Download className="h-4 w-4 mr-2" /> Export</Button>}
            />

            {/* Filters */}
            <Card className="mb-6">
                <CardContent className="pt-5">
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">From:</label>
                            <input type="date" className="border border-input rounded-lg px-3 py-1.5 text-sm bg-background" value={fromDate} onChange={e => setFromDate(e.target.value)} />
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">To:</label>
                            <input type="date" className="border border-input rounded-lg px-3 py-1.5 text-sm bg-background" value={toDate} onChange={e => setToDate(e.target.value)} />
                        </div>
                        <div className="flex gap-2">
                            {(['day', 'month'] as const).map(g => (
                                <Button key={g} size="sm" variant={groupBy === g ? 'default' : 'outline'} onClick={() => setGroupBy(g)} className="capitalize">{g}</Button>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <Card><CardContent className="pt-5 flex items-center gap-3">
                    <div className="p-2 bg-green-50 rounded-lg"><TrendingUp className="h-5 w-5 text-green-600" /></div>
                    <div><p className="text-xs text-muted-foreground">Total Sales</p><p className="text-xl font-bold text-green-600">{fmtFull(totalSales)}</p></div>
                </CardContent></Card>
                <Card><CardContent className="pt-5 flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg"><ShoppingCart className="h-5 w-5 text-blue-600" /></div>
                    <div><p className="text-xs text-muted-foreground">Total Invoices</p><p className="text-xl font-bold">{totalInvoices}</p></div>
                </CardContent></Card>
                <Card><CardContent className="pt-5 flex items-center gap-3">
                    <div className="p-2 bg-purple-50 rounded-lg"><Users className="h-5 w-5 text-purple-600" /></div>
                    <div><p className="text-xs text-muted-foreground">Avg per Invoice</p><p className="text-xl font-bold">{fmtFull(avgPerInvoice)}</p></div>
                </CardContent></Card>
                <Card><CardContent className="pt-5 flex items-center gap-3">
                    <div className="p-2 bg-orange-50 rounded-lg"><Percent className="h-5 w-5 text-orange-600" /></div>
                    <div><p className="text-xs text-muted-foreground">VAT Collected</p><p className="text-xl font-bold">{fmtFull(totalVAT)}</p></div>
                </CardContent></Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <Card>
                    <CardContent className="pt-5">
                        <h3 className="font-semibold mb-4">Monthly Sales (Rs)</h3>
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                                <YAxis tickFormatter={v => `${(v/1000).toFixed(0)}K`} tick={{ fontSize: 11 }} />
                                <Tooltip formatter={(v: number) => [`Rs ${v.toLocaleString('en-NP')}`, 'Sales']} />
                                <Bar dataKey="sales" fill="var(--primary)" radius={[4,4,0,0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5">
                        <h3 className="font-semibold mb-4">Invoice Count Trend</h3>
                        <ResponsiveContainer width="100%" height={220}>
                            <LineChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                                <YAxis tick={{ fontSize: 11 }} />
                                <Tooltip />
                                <Line type="monotone" dataKey="invoices" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Top customers & products */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-lg border border-border overflow-hidden bg-card">
                    <div className="px-4 py-3 bg-muted/50 font-semibold flex items-center gap-2">
                        <Users className="h-4 w-4" /> Top Customers
                    </div>
                    <table className="w-full text-sm">
                        <thead className="bg-muted/30">
                        <tr>
                            <th className="text-left px-4 py-2 font-medium">#</th>
                            <th className="text-left px-4 py-2 font-medium">Customer</th>
                            <th className="text-right px-4 py-2 font-medium">Invoices</th>
                            <th className="text-right px-4 py-2 font-medium">Total</th>
                        </tr>
                        </thead>
                        <tbody>
                        {topCustomers.map((c, i) => (
                            <tr key={i} className="border-t border-border hover:bg-muted/10">
                                <td className="px-4 py-2 text-muted-foreground">{i + 1}</td>
                                <td className="px-4 py-2 font-medium">{c.name}</td>
                                <td className="px-4 py-2 text-right">{c.invoices}</td>
                                <td className="px-4 py-2 text-right font-mono font-semibold text-green-600">{fmt(c.amount)}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                <div className="rounded-lg border border-border overflow-hidden bg-card">
                    <div className="px-4 py-3 bg-muted/50 font-semibold flex items-center gap-2">
                        <ShoppingCart className="h-4 w-4" /> Top Products
                    </div>
                    <table className="w-full text-sm">
                        <thead className="bg-muted/30">
                        <tr>
                            <th className="text-left px-4 py-2 font-medium">Product</th>
                            <th className="text-right px-4 py-2 font-medium">Qty</th>
                            <th className="text-right px-4 py-2 font-medium">Revenue</th>
                            <th className="text-right px-4 py-2 font-medium">Margin</th>
                        </tr>
                        </thead>
                        <tbody>
                        {topProducts.map((p, i) => (
                            <tr key={i} className="border-t border-border hover:bg-muted/10">
                                <td className="px-4 py-2 font-medium text-sm">{p.name}</td>
                                <td className="px-4 py-2 text-right">{p.qty}</td>
                                <td className="px-4 py-2 text-right font-mono">{fmt(p.amount)}</td>
                                <td className="px-4 py-2 text-right">
                                    <Badge className="bg-green-100 text-green-700 text-xs">{p.margin}</Badge>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}