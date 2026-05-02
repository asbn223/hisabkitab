"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    FileText,
    Download,
    TrendingUp,
    TrendingDown,
    DollarSign,
    BarChart3,
    PieChart,
    FileSpreadsheet,
    Calendar,
    Filter,
    Printer,
    Mail,
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart as RechartsPie,
    Pie,
    Cell,
    Legend,
} from "recharts";

const profitLossData = [
    { month: "Baisakh", revenue: 245000, expenses: 180000, profit: 65000 },
    { month: "Jestha", revenue: 278000, expenses: 195000, profit: 83000 },
    { month: "Ashadh", revenue: 312000, expenses: 210000, profit: 102000 },
    { month: "Shrawan", revenue: 298000, expenses: 205000, profit: 93000 },
    { month: "Bhadra", revenue: 356000, expenses: 238000, profit: 118000 },
    { month: "Ashwin", revenue: 389000, expenses: 256000, profit: 133000 },
];

const expenseBreakdown = [
    { name: "Salaries", value: 45, color: "#0ea5e9" },
    { name: "Rent", value: 20, color: "#10b981" },
    { name: "Utilities", value: 10, color: "#f59e0b" },
    { name: "Inventory", value: 15, color: "#8b5cf6" },
    { name: "Other", value: 10, color: "#6b7280" },
];

const cashFlowData = [
    { month: "Baisakh", inflow: 280000, outflow: 220000 },
    { month: "Jestha", inflow: 310000, outflow: 245000 },
    { month: "Ashadh", inflow: 345000, outflow: 268000 },
    { month: "Shrawan", inflow: 328000, outflow: 255000 },
    { month: "Bhadra", inflow: 390000, outflow: 298000 },
    { month: "Ashwin", inflow: 420000, outflow: 312000 },
];

const reportTypes = [
    {
        id: "profit-loss",
        name: "Profit & Loss Statement",
        description: "Income and expense summary for a period",
        icon: TrendingUp,
        category: "Financial",
    },
    {
        id: "balance-sheet",
        name: "Balance Sheet",
        description: "Assets, liabilities, and equity snapshot",
        icon: BarChart3,
        category: "Financial",
    },
    {
        id: "cash-flow",
        name: "Cash Flow Statement",
        description: "Cash inflows and outflows analysis",
        icon: DollarSign,
        category: "Financial",
    },
    {
        id: "trial-balance",
        name: "Trial Balance",
        description: "All account balances verification",
        icon: FileSpreadsheet,
        category: "Accounting",
    },
    {
        id: "ledger-report",
        name: "General Ledger",
        description: "Detailed transaction history by account",
        icon: FileText,
        category: "Accounting",
    },
    {
        id: "vat-report",
        name: "VAT Report",
        description: "VAT collected and paid summary",
        icon: FileText,
        category: "Tax",
    },
    {
        id: "sales-report",
        name: "Sales Report",
        description: "Sales analysis by customer, product, period",
        icon: TrendingUp,
        category: "Sales",
    },
    {
        id: "purchase-report",
        name: "Purchase Report",
        description: "Purchase analysis by supplier, item, period",
        icon: TrendingDown,
        category: "Purchase",
    },
    {
        id: "inventory-report",
        name: "Inventory Valuation",
        description: "Stock value and movement report",
        icon: PieChart,
        category: "Inventory",
    },
    {
        id: "aging-report",
        name: "Receivables Aging",
        description: "Outstanding customer payments by age",
        icon: Calendar,
        category: "Sales",
    },
    {
        id: "payables-aging",
        name: "Payables Aging",
        description: "Outstanding supplier payments by age",
        icon: Calendar,
        category: "Purchase",
    },
    {
        id: "tax-summary",
        name: "Tax Summary",
        description: "All taxes collected and payable",
        icon: FileText,
        category: "Tax",
    },
];

export default function ReportsPage() {
    const [selectedReport, setSelectedReport] = useState<string | null>(null);
    const [dateRange, setDateRange] = useState({
        from: "2081-01-01",
        to: "2081-06-30",
    });

    const formatCurrency = (value: number) => {
        return `NPR ${value.toLocaleString()}`;
    };

    const categories = [...new Set(reportTypes.map((r) => r.category))];

    return (
        <AppLayout>
            <div className="flex flex-col gap-6">
                <PageHeader
                    title="Reports"
                    description="Generate financial reports, tax statements, and business analytics"
                    children={
                        <div className="flex items-center gap-2">
                            <Select defaultValue="2081">
                                <SelectTrigger className="w-[140px]">
                                    <SelectValue placeholder="Fiscal Year" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="2081">FY 2081/82</SelectItem>
                                    <SelectItem value="2080">FY 2080/81</SelectItem>
                                    <SelectItem value="2079">FY 2079/80</SelectItem>
                                </SelectContent>
                            </Select>
                            <Button variant="outline">
                                <Filter className="mr-2 h-4 w-4" />
                                Filters
                            </Button>
                        </div>
                    }
                />

                <Tabs defaultValue="overview" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="financial">Financial Reports</TabsTrigger>
                        <TabsTrigger value="tax">Tax Reports</TabsTrigger>
                        <TabsTrigger value="custom">Custom Reports</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-4">
                        {/* Quick Stats */}
                        <div className="grid gap-4 md:grid-cols-4">
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        Total Revenue
                                    </CardTitle>
                                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">NPR 18,78,000</div>
                                    <p className="text-xs text-muted-foreground">
                                        +12.5% from last period
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        Total Expenses
                                    </CardTitle>
                                    <TrendingDown className="h-4 w-4 text-red-500" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">NPR 12,84,000</div>
                                    <p className="text-xs text-muted-foreground">
                                        +8.2% from last period
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        Net Profit
                                    </CardTitle>
                                    <DollarSign className="h-4 w-4 text-primary" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">NPR 5,94,000</div>
                                    <p className="text-xs text-muted-foreground">
                                        31.6% profit margin
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium">VAT Payable</CardTitle>
                                    <FileText className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">NPR 1,24,500</div>
                                    <p className="text-xs text-muted-foreground">Due: 25 Ashwin</p>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Charts */}
                        <div className="grid gap-4 lg:grid-cols-2">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Profit & Loss Trend</CardTitle>
                                    <CardDescription>
                                        Monthly revenue, expenses, and profit
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="h-[300px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={profitLossData}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `${v / 1000}K`} />
                                                <Tooltip
                                                    formatter={(value: number) => formatCurrency(value)}
                                                    contentStyle={{
                                                        backgroundColor: "hsl(var(--background))",
                                                        border: "1px solid hsl(var(--border))",
                                                        borderRadius: "8px",
                                                    }}
                                                />
                                                <Area
                                                    type="monotone"
                                                    dataKey="revenue"
                                                    stackId="1"
                                                    stroke="#10b981"
                                                    fill="#10b981"
                                                    fillOpacity={0.3}
                                                    name="Revenue"
                                                />
                                                <Area
                                                    type="monotone"
                                                    dataKey="expenses"
                                                    stackId="2"
                                                    stroke="#f59e0b"
                                                    fill="#f59e0b"
                                                    fillOpacity={0.3}
                                                    name="Expenses"
                                                />
                                                <Area
                                                    type="monotone"
                                                    dataKey="profit"
                                                    stackId="3"
                                                    stroke="#0ea5e9"
                                                    fill="#0ea5e9"
                                                    fillOpacity={0.3}
                                                    name="Profit"
                                                />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Expense Breakdown</CardTitle>
                                    <CardDescription>Distribution by category</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="h-[300px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <RechartsPie>
                                                <Pie
                                                    data={expenseBreakdown}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={60}
                                                    outerRadius={100}
                                                    paddingAngle={2}
                                                    dataKey="value"
                                                    label={({ name, value }) => `${name}: ${value}%`}
                                                >
                                                    {expenseBreakdown.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                                    ))}
                                                </Pie>
                                                <Legend />
                                                <Tooltip
                                                    formatter={(value: number) => `${value}%`}
                                                    contentStyle={{
                                                        backgroundColor: "hsl(var(--background))",
                                                        border: "1px solid hsl(var(--border))",
                                                        borderRadius: "8px",
                                                    }}
                                                />
                                            </RechartsPie>
                                        </ResponsiveContainer>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Cash Flow Chart */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Cash Flow Analysis</CardTitle>
                                <CardDescription>
                                    Monthly cash inflows and outflows
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[300px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={cashFlowData}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                            <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `${v / 1000}K`} />
                                            <Tooltip
                                                formatter={(value: number) => formatCurrency(value)}
                                                contentStyle={{
                                                    backgroundColor: "hsl(var(--background))",
                                                    border: "1px solid hsl(var(--border))",
                                                    borderRadius: "8px",
                                                }}
                                            />
                                            <Bar dataKey="inflow" fill="#10b981" name="Cash Inflow" radius={[4, 4, 0, 0]} />
                                            <Bar dataKey="outflow" fill="#f59e0b" name="Cash Outflow" radius={[4, 4, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="financial" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Financial Reports</CardTitle>
                                <CardDescription>
                                    Generate standard financial statements
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    {reportTypes
                                        .filter((r) => ["Financial", "Accounting"].includes(r.category))
                                        .map((report) => (
                                            <Card
                                                key={report.id}
                                                className="cursor-pointer transition-colors hover:bg-accent"
                                                onClick={() => setSelectedReport(report.id)}
                                            >
                                                <CardHeader className="flex flex-row items-start gap-4 pb-2">
                                                    <div className="rounded-lg bg-primary/10 p-2">
                                                        <report.icon className="h-5 w-5 text-primary" />
                                                    </div>
                                                    <div className="flex-1 space-y-1">
                                                        <CardTitle className="text-base">
                                                            {report.name}
                                                        </CardTitle>
                                                        <CardDescription className="text-xs">
                                                            {report.description}
                                                        </CardDescription>
                                                    </div>
                                                </CardHeader>
                                                <CardContent className="flex gap-2">
                                                    <Button size="sm" variant="outline">
                                                        <Download className="mr-2 h-3 w-3" />
                                                        PDF
                                                    </Button>
                                                    <Button size="sm" variant="outline">
                                                        <FileSpreadsheet className="mr-2 h-3 w-3" />
                                                        Excel
                                                    </Button>
                                                    <Button size="sm" variant="ghost">
                                                        <Printer className="mr-2 h-3 w-3" />
                                                        Print
                                                    </Button>
                                                </CardContent>
                                            </Card>
                                        ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="tax" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Tax Reports</CardTitle>
                                <CardDescription>
                                    IRD-compliant tax reports and statements
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    {reportTypes
                                        .filter((r) => r.category === "Tax")
                                        .map((report) => (
                                            <Card
                                                key={report.id}
                                                className="cursor-pointer transition-colors hover:bg-accent"
                                            >
                                                <CardHeader className="flex flex-row items-start gap-4 pb-2">
                                                    <div className="rounded-lg bg-primary/10 p-2">
                                                        <report.icon className="h-5 w-5 text-primary" />
                                                    </div>
                                                    <div className="flex-1 space-y-1">
                                                        <CardTitle className="text-base">
                                                            {report.name}
                                                        </CardTitle>
                                                        <CardDescription className="text-xs">
                                                            {report.description}
                                                        </CardDescription>
                                                    </div>
                                                </CardHeader>
                                                <CardContent className="flex gap-2">
                                                    <Button size="sm" variant="outline">
                                                        <Download className="mr-2 h-3 w-3" />
                                                        PDF
                                                    </Button>
                                                    <Button size="sm" variant="outline">
                                                        <Mail className="mr-2 h-3 w-3" />
                                                        Email
                                                    </Button>
                                                </CardContent>
                                            </Card>
                                        ))}
                                </div>

                                <div className="mt-6 rounded-lg border bg-muted/50 p-4">
                                    <h4 className="font-semibold">IRD E-Filing Integration</h4>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Hisabkitab supports direct integration with Nepal IRD for
                                        electronic VAT filing. Configure your IRD credentials in
                                        Settings to enable automatic VAT return submission.
                                    </p>
                                    <Button className="mt-4" variant="outline">
                                        Configure IRD Integration
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="custom" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Custom Report Builder</CardTitle>
                                <CardDescription>
                                    Create custom reports with specific filters and columns
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-3">
                                    <div className="space-y-2">
                                        <Label>Report Type</Label>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select report type" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="sales">Sales Analysis</SelectItem>
                                                <SelectItem value="purchase">
                                                    Purchase Analysis
                                                </SelectItem>
                                                <SelectItem value="inventory">
                                                    Inventory Movement
                                                </SelectItem>
                                                <SelectItem value="customer">
                                                    Customer Statement
                                                </SelectItem>
                                                <SelectItem value="supplier">
                                                    Supplier Statement
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>From Date</Label>
                                        <Input
                                            type="date"
                                            value={dateRange.from}
                                            onChange={(e) =>
                                                setDateRange({ ...dateRange, from: e.target.value })
                                            }
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>To Date</Label>
                                        <Input
                                            type="date"
                                            value={dateRange.to}
                                            onChange={(e) =>
                                                setDateRange({ ...dateRange, to: e.target.value })
                                            }
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label>Group By</Label>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select grouping" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="daily">Daily</SelectItem>
                                                <SelectItem value="weekly">Weekly</SelectItem>
                                                <SelectItem value="monthly">Monthly</SelectItem>
                                                <SelectItem value="quarterly">Quarterly</SelectItem>
                                                <SelectItem value="customer">By Customer</SelectItem>
                                                <SelectItem value="product">By Product</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Format</Label>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select format" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="table">Table View</SelectItem>
                                                <SelectItem value="chart">Chart View</SelectItem>
                                                <SelectItem value="both">Table + Chart</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Button>
                                        <BarChart3 className="mr-2 h-4 w-4" />
                                        Generate Report
                                    </Button>
                                    <Button variant="outline">
                                        <Download className="mr-2 h-4 w-4" />
                                        Export
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Saved Reports */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Saved Reports</CardTitle>
                                <CardDescription>
                                    Your custom report templates
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between rounded-lg border p-3">
                                        <div>
                                            <p className="font-medium">Monthly Sales by Product</p>
                                            <p className="text-sm text-muted-foreground">
                                                Created: 15 Bhadra 2081
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline">
                                                Run
                                            </Button>
                                            <Button size="sm" variant="ghost">
                                                Edit
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between rounded-lg border p-3">
                                        <div>
                                            <p className="font-medium">Customer Payment History</p>
                                            <p className="text-sm text-muted-foreground">
                                                Created: 10 Bhadra 2081
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline">
                                                Run
                                            </Button>
                                            <Button size="sm" variant="ghost">
                                                Edit
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    );
}
