'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Plus,
    Calendar,
    Calculator,
    FileText,
    CheckCircle2,
    Clock,
    AlertTriangle,
    ChevronRight,
} from 'lucide-react';

// ----- Types -----

type PeriodStatus = 'open' | 'processing' | 'filed' | 'paid' | 'closed';
type PeriodType = 'monthly' | 'quarterly' | 'annual';

interface TaxPeriod {
    id: number;
    period_type: PeriodType;
    year_month: string;
    fiscal_year: string;
    start_date: string;
    end_date: string;
    bs_start_date: string;
    bs_end_date: string;
    due_date: string;
    status: PeriodStatus;
    total_sales_vat: string;
    total_purchase_vat: string;
    vat_payable: string;
    tds_payable: string;
    filed_at: string | null;
    acknowledgement_no: string;
}

// ----- Mock Data -----

const MOCK_PERIODS: TaxPeriod[] = [
    {
        id: 1,
        period_type: 'monthly',
        year_month: '2024-04',
        fiscal_year: '2080/81',
        start_date: '2024-04-01',
        end_date: '2024-04-30',
        bs_start_date: '2081-01-01',
        bs_end_date: '2081-01-30',
        due_date: '2024-05-25',
        status: 'open',
        total_sales_vat: '185600.00',
        total_purchase_vat: '98400.00',
        vat_payable: '87200.00',
        tds_payable: '12500.00',
        filed_at: null,
        acknowledgement_no: '',
    },
    {
        id: 2,
        period_type: 'monthly',
        year_month: '2024-03',
        fiscal_year: '2080/81',
        start_date: '2024-03-01',
        end_date: '2024-03-31',
        bs_start_date: '2080-11-17',
        bs_end_date: '2080-12-17',
        due_date: '2024-04-25',
        status: 'filed',
        total_sales_vat: '162400.00',
        total_purchase_vat: '76800.00',
        vat_payable: '85600.00',
        tds_payable: '9800.00',
        filed_at: '2024-04-23T10:30:00Z',
        acknowledgement_no: 'IRD-2081-03-12345',
    },
    {
        id: 3,
        period_type: 'monthly',
        year_month: '2024-02',
        fiscal_year: '2080/81',
        start_date: '2024-02-01',
        end_date: '2024-02-29',
        bs_start_date: '2080-10-17',
        bs_end_date: '2080-11-16',
        due_date: '2024-03-25',
        status: 'paid',
        total_sales_vat: '143200.00',
        total_purchase_vat: '68900.00',
        vat_payable: '74300.00',
        tds_payable: '8200.00',
        filed_at: '2024-03-22T09:00:00Z',
        acknowledgement_no: 'IRD-2081-02-98765',
    },
    {
        id: 4,
        period_type: 'monthly',
        year_month: '2024-01',
        fiscal_year: '2080/81',
        start_date: '2024-01-01',
        end_date: '2024-01-31',
        bs_start_date: '2080-09-17',
        bs_end_date: '2080-10-16',
        due_date: '2024-02-25',
        status: 'closed',
        total_sales_vat: '128700.00',
        total_purchase_vat: '61200.00',
        vat_payable: '67500.00',
        tds_payable: '7100.00',
        filed_at: '2024-02-20T08:30:00Z',
        acknowledgement_no: 'IRD-2081-01-54321',
    },
];

// ----- Helpers -----

const STATUS_CONFIG: Record<PeriodStatus, { label: string; className: string; icon: React.ReactNode }> = {
    open: { label: 'Open', className: 'bg-blue-100 text-blue-800', icon: <Clock className="h-3 w-3" /> },
    processing: { label: 'Processing', className: 'bg-yellow-100 text-yellow-800', icon: <Calculator className="h-3 w-3" /> },
    filed: { label: 'Filed', className: 'bg-teal-100 text-teal-800', icon: <FileText className="h-3 w-3" /> },
    paid: { label: 'Paid', className: 'bg-green-100 text-green-800', icon: <CheckCircle2 className="h-3 w-3" /> },
    closed: { label: 'Closed', className: 'bg-gray-100 text-gray-700', icon: <CheckCircle2 className="h-3 w-3" /> },
};

const formatCurrency = (amount: string) =>
    `Rs ${parseFloat(amount).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

const isOverdue = (dueDate: string, status: PeriodStatus) => {
    if (['filed', 'paid', 'closed'].includes(status)) return false;
    return new Date(dueDate) < new Date();
};

// ----- Add Period Dialog -----

function AddPeriodDialog({
                             open,
                             onOpenChange,
                         }: {
    open: boolean;
    onOpenChange: (v: boolean) => void;
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle>Create Tax Period</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-2">
                    <div className="space-y-1">
                        <Label>Period Type</Label>
                        <Select defaultValue="monthly">
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="monthly">Monthly</SelectItem>
                                <SelectItem value="quarterly">Quarterly</SelectItem>
                                <SelectItem value="annual">Annual</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-1">
                        <Label>Fiscal Year</Label>
                        <Select defaultValue="2080/81">
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="2080/81">2080/81</SelectItem>
                                <SelectItem value="2079/80">2079/80</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <Label>Start Date</Label>
                            <Input type="date" />
                        </div>
                        <div className="space-y-1">
                            <Label>End Date</Label>
                            <Input type="date" />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <Label>Due Date</Label>
                        <Input type="date" />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button onClick={() => onOpenChange(false)}>Create Period</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

// ----- Main Page -----

export default function TaxPeriodsPage() {
    const [periods] = useState<TaxPeriod[]>(MOCK_PERIODS);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [filterStatus, setFilterStatus] = useState('all');

    const filtered = periods.filter(
        (p) => filterStatus === 'all' || p.status === filterStatus
    );

    const currentPeriod = periods.find((p) => p.status === 'open');

    return (
        <AppLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Tax Periods</h1>
                        <p className="text-muted-foreground">
                            Manage VAT and TDS filing periods
                        </p>
                    </div>
                    <Button size="sm" className="gap-2" onClick={() => setDialogOpen(true)}>
                        <Plus className="h-4 w-4" />
                        New Period
                    </Button>
                </div>

                {/* Current Period Highlight */}
                {currentPeriod && (
                    <Card className="border-primary/30 bg-primary/5">
                        <CardContent className="pt-5 pb-5">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-full bg-primary/10 p-2">
                                        <Calendar className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">Current Period: {currentPeriod.year_month}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {currentPeriod.bs_start_date} — {currentPeriod.bs_end_date} BS
                                            &nbsp;·&nbsp;
                                            Due: {currentPeriod.due_date}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {isOverdue(currentPeriod.due_date, currentPeriod.status) && (
                                        <Badge className="bg-red-100 text-red-800 gap-1">
                                            <AlertTriangle className="h-3 w-3" /> Overdue
                                        </Badge>
                                    )}
                                    <Button size="sm" className="gap-1">
                                        <Calculator className="h-4 w-4" />
                                        Calculate VAT
                                        <ChevronRight className="h-3 w-3" />
                                    </Button>
                                    <Button size="sm" variant="outline" className="gap-1">
                                        <FileText className="h-4 w-4" />
                                        Generate Return
                                    </Button>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4 mt-4 border-t pt-4">
                                <div>
                                    <p className="text-xs text-muted-foreground">Sales VAT (Output)</p>
                                    <p className="font-semibold">{formatCurrency(currentPeriod.total_sales_vat)}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Purchase VAT (Input)</p>
                                    <p className="font-semibold">{formatCurrency(currentPeriod.total_purchase_vat)}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Net VAT Payable</p>
                                    <p className="text-lg font-bold text-primary">
                                        {formatCurrency(currentPeriod.vat_payable)}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Periods Table */}
                <Card>
                    <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-base">All Periods</CardTitle>
                            <Select value={filterStatus} onValueChange={setFilterStatus}>
                                <SelectTrigger className="w-36">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Statuses</SelectItem>
                                    {Object.entries(STATUS_CONFIG).map(([k, v]) => (
                                        <SelectItem key={k} value={k}>{v.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Period</TableHead>
                                    <TableHead>BS Dates</TableHead>
                                    <TableHead>Due Date</TableHead>
                                    <TableHead className="text-right">VAT Output</TableHead>
                                    <TableHead className="text-right">VAT Input</TableHead>
                                    <TableHead className="text-right">Net VAT</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Ack. No.</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filtered.map((p) => {
                                    const sc = STATUS_CONFIG[p.status];
                                    const overdue = isOverdue(p.due_date, p.status);
                                    return (
                                        <TableRow key={p.id}>
                                            <TableCell>
                                                <div className="font-medium">{p.year_month}</div>
                                                <div className="text-xs text-muted-foreground capitalize">
                                                    {p.period_type}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-sm text-muted-foreground">
                                                {p.bs_start_date} — {p.bs_end_date}
                                            </TableCell>
                                            <TableCell>
                                                <div
                                                    className={`text-sm ${overdue ? 'text-red-600 font-medium' : 'text-foreground'}`}
                                                >
                                                    {p.due_date}
                                                    {overdue && (
                                                        <AlertTriangle className="inline h-3 w-3 ml-1 text-red-500" />
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right text-sm">
                                                {formatCurrency(p.total_sales_vat)}
                                            </TableCell>
                                            <TableCell className="text-right text-sm">
                                                {formatCurrency(p.total_purchase_vat)}
                                            </TableCell>
                                            <TableCell className="text-right font-semibold">
                                                {formatCurrency(p.vat_payable)}
                                            </TableCell>
                                            <TableCell>
                        <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${sc.className}`}
                        >
                          {sc.icon}
                            {sc.label}
                        </span>
                                            </TableCell>
                                            <TableCell className="text-xs text-muted-foreground font-mono">
                                                {p.acknowledgement_no || '—'}
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            <AddPeriodDialog open={dialogOpen} onOpenChange={setDialogOpen} />
        </AppLayout>
    );
}