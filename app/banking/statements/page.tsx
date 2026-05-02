'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    Upload,
    FileText,
    Calendar,
    ArrowDownLeft,
    ArrowUpRight,
    CheckCircle2,
    AlertCircle,
    Plus,
} from 'lucide-react';

// ----- Types -----

type StatementStatus = 'imported' | 'processing' | 'reconciled' | 'cancelled';
type LineStatus = 'unreconciled' | 'matched' | 'manual' | 'ignored';

interface BankStatement {
    id: number;
    account_id: number;
    account_name: string;
    bank_name: string;
    statement_date: string;
    start_date: string;
    end_date: string;
    status: StatementStatus;
    opening_balance: string;
    closing_balance: string;
    total_debits: string;
    total_credits: string;
    line_count: number;
    unreconciled_count: number;
    created_at: string;
}

interface StatementLine {
    id: number;
    date: string;
    bs_date: string;
    description: string;
    reference: string;
    debit: string;
    credit: string;
    running_balance: string;
    status: LineStatus;
}

// ----- Mock Data -----

const MOCK_STATEMENTS: BankStatement[] = [
    {
        id: 1,
        account_id: 1,
        account_name: 'Main Current Account',
        bank_name: 'Nepal Investment Bank',
        statement_date: '2024-04-30',
        start_date: '2024-04-01',
        end_date: '2024-04-30',
        status: 'imported',
        opening_balance: '980000.00',
        closing_balance: '1245800.50',
        total_debits: '450000.00',
        total_credits: '715800.50',
        line_count: 18,
        unreconciled_count: 12,
        created_at: '2024-05-02T09:00:00Z',
    },
    {
        id: 2,
        account_id: 2,
        account_name: 'Savings Account',
        bank_name: 'Nabil Bank',
        statement_date: '2024-03-31',
        start_date: '2024-03-01',
        end_date: '2024-03-31',
        status: 'reconciled',
        opening_balance: '350000.00',
        closing_balance: '387450.00',
        total_debits: '50000.00',
        total_credits: '87450.00',
        line_count: 8,
        unreconciled_count: 0,
        created_at: '2024-04-03T11:00:00Z',
    },
];

const MOCK_LINES: StatementLine[] = [
    {
        id: 1,
        date: '2024-04-02',
        bs_date: '2081-12-20',
        description: 'NEFT Credit - Nepal Trading Co.',
        reference: 'NEFT20240402001',
        debit: '0.00',
        credit: '145000.00',
        running_balance: '1125000.00',
        status: 'matched',
    },
    {
        id: 2,
        date: '2024-04-05',
        bs_date: '2081-12-23',
        description: 'RTGS Debit - Himalayan Traders',
        reference: 'RTGS20240405002',
        debit: '67800.00',
        credit: '0.00',
        running_balance: '1057200.00',
        status: 'matched',
    },
    {
        id: 3,
        date: '2024-04-08',
        bs_date: '2081-12-26',
        description: 'eSewa Settlement',
        reference: 'ESEWA-STL-240408',
        debit: '0.00',
        credit: '24750.00',
        running_balance: '1081950.00',
        status: 'unreconciled',
    },
    {
        id: 4,
        date: '2024-04-10',
        bs_date: '2081-12-28',
        description: 'Bank Charges Q1',
        reference: 'CHRG-Q1-2024',
        debit: '1200.00',
        credit: '0.00',
        running_balance: '1080750.00',
        status: 'unreconciled',
    },
    {
        id: 5,
        date: '2024-04-15',
        bs_date: '2081-01-02',
        description: 'NEFT Credit - Ramesh Shrestha',
        reference: 'NEFT20240415003',
        debit: '0.00',
        credit: '25000.00',
        running_balance: '1105750.00',
        status: 'unreconciled',
    },
    {
        id: 6,
        date: '2024-04-20',
        bs_date: '2081-01-07',
        description: 'Salary Payment April',
        reference: 'SAL-APR-2024',
        debit: '380000.00',
        credit: '0.00',
        running_balance: '725750.00',
        status: 'manual',
    },
];

// ----- Helpers -----

const STATUS_CONFIG: Record<StatementStatus, { label: string; className: string }> = {
    imported: { label: 'Imported', className: 'bg-blue-100 text-blue-800' },
    processing: { label: 'Processing', className: 'bg-yellow-100 text-yellow-800' },
    reconciled: { label: 'Reconciled', className: 'bg-green-100 text-green-800' },
    cancelled: { label: 'Cancelled', className: 'bg-gray-100 text-gray-700' },
};

const LINE_STATUS_CONFIG: Record<LineStatus, { label: string; className: string }> = {
    unreconciled: { label: 'Unreconciled', className: 'bg-red-100 text-red-800' },
    matched: { label: 'Auto-matched', className: 'bg-green-100 text-green-800' },
    manual: { label: 'Manual', className: 'bg-blue-100 text-blue-800' },
    ignored: { label: 'Ignored', className: 'bg-gray-100 text-gray-700' },
};

const formatCurrency = (amount: string) =>
    `Rs ${parseFloat(amount).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

// ----- Import Dialog -----

function ImportStatementDialog({
                                   open,
                                   onOpenChange,
                               }: {
    open: boolean;
    onOpenChange: (v: boolean) => void;
}) {
    const [accountId, setAccountId] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle>Import Bank Statement</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-2">
                    <div className="space-y-1">
                        <Label>Bank Account *</Label>
                        <Select value={accountId} onValueChange={setAccountId}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select account" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1">Main Current Account – NIBL</SelectItem>
                                <SelectItem value="2">Savings Account – Nabil</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <Label>From Date *</Label>
                            <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                        </div>
                        <div className="space-y-1">
                            <Label>To Date *</Label>
                            <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <Label>Statement File *</Label>
                        <div className="rounded-lg border-2 border-dashed p-6 text-center cursor-pointer hover:border-primary/50 transition-colors">
                            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">
                                Click to upload or drag &amp; drop
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">CSV, Excel, OFX, MT940</p>
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button disabled={!accountId || !startDate || !endDate}>
                        <Upload className="h-4 w-4 mr-2" />
                        Import
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

// ----- Main Page -----

export default function BankStatementsPage() {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedStatement, setSelectedStatement] = useState<BankStatement | null>(
        MOCK_STATEMENTS[0]
    );

    return (
        <AppLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Bank Statements</h1>
                        <p className="text-muted-foreground">
                            Import and view bank statement files for reconciliation
                        </p>
                    </div>
                    <Button size="sm" className="gap-2" onClick={() => setDialogOpen(true)}>
                        <Plus className="h-4 w-4" />
                        Import Statement
                    </Button>
                </div>

                <Tabs defaultValue="statements">
                    <TabsList>
                        <TabsTrigger value="statements">Statements</TabsTrigger>
                        <TabsTrigger value="lines" disabled={!selectedStatement}>
                            Lines {selectedStatement ? `(${selectedStatement.line_count})` : ''}
                        </TabsTrigger>
                    </TabsList>

                    {/* Statements List */}
                    <TabsContent value="statements" className="space-y-4">
                        {MOCK_STATEMENTS.map((stmt) => (
                            <Card
                                key={stmt.id}
                                className={`cursor-pointer transition-shadow hover:shadow-md ${
                                    selectedStatement?.id === stmt.id ? 'ring-2 ring-primary/30' : ''
                                }`}
                                onClick={() => setSelectedStatement(stmt)}
                            >
                                <CardContent className="pt-5 pb-5">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-start gap-3">
                                            <div className="rounded-lg bg-muted p-2 mt-0.5">
                                                <FileText className="h-5 w-5 text-muted-foreground" />
                                            </div>
                                            <div>
                                                <p className="font-semibold">{stmt.account_name}</p>
                                                <p className="text-sm text-muted-foreground">{stmt.bank_name}</p>
                                                <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                                    <Calendar className="h-3 w-3" />
                                                    {stmt.start_date} → {stmt.end_date}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right space-y-1">
                      <span
                          className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                              STATUS_CONFIG[stmt.status].className
                          }`}
                      >
                        {STATUS_CONFIG[stmt.status].label}
                      </span>
                                            {stmt.unreconciled_count > 0 && (
                                                <div className="flex items-center gap-1 text-xs text-amber-700 justify-end">
                                                    <AlertCircle className="h-3 w-3" />
                                                    {stmt.unreconciled_count} unreconciled
                                                </div>
                                            )}
                                            {stmt.unreconciled_count === 0 && stmt.status === 'reconciled' && (
                                                <div className="flex items-center gap-1 text-xs text-green-700 justify-end">
                                                    <CheckCircle2 className="h-3 w-3" />
                                                    Fully reconciled
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 mt-4 border-t pt-4">
                                        <div>
                                            <p className="text-xs text-muted-foreground">Opening</p>
                                            <p className="text-sm font-medium">{formatCurrency(stmt.opening_balance)}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">Total Debits</p>
                                            <p className="text-sm font-medium text-red-600">{formatCurrency(stmt.total_debits)}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">Total Credits</p>
                                            <p className="text-sm font-medium text-green-600">{formatCurrency(stmt.total_credits)}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">Closing</p>
                                            <p className="text-sm font-semibold">{formatCurrency(stmt.closing_balance)}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </TabsContent>

                    {/* Statement Lines */}
                    <TabsContent value="lines">
                        {selectedStatement && (
                            <Card>
                                <CardHeader className="pb-3">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-base">
                                            {selectedStatement.account_name} — {selectedStatement.start_date} to{' '}
                                            {selectedStatement.end_date}
                                        </CardTitle>
                                        <Button size="sm" variant="outline" className="gap-2">
                                            <CheckCircle2 className="h-4 w-4" />
                                            Auto-match All
                                        </Button>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-0">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Date</TableHead>
                                                <TableHead>Description</TableHead>
                                                <TableHead>Reference</TableHead>
                                                <TableHead className="text-right">Debit</TableHead>
                                                <TableHead className="text-right">Credit</TableHead>
                                                <TableHead className="text-right">Balance</TableHead>
                                                <TableHead>Status</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {MOCK_LINES.map((line) => {
                                                const sc = LINE_STATUS_CONFIG[line.status];
                                                return (
                                                    <TableRow key={line.id}>
                                                        <TableCell>
                                                            <div className="text-sm font-medium">{line.date}</div>
                                                            <div className="text-xs text-muted-foreground">{line.bs_date} BS</div>
                                                        </TableCell>
                                                        <TableCell className="max-w-xs">
                                                            <p className="text-sm truncate">{line.description}</p>
                                                        </TableCell>
                                                        <TableCell className="text-xs text-muted-foreground font-mono">
                                                            {line.reference || '—'}
                                                        </TableCell>
                                                        <TableCell className="text-right text-red-600 text-sm">
                                                            {parseFloat(line.debit) > 0 ? (
                                                                <span className="flex items-center justify-end gap-1">
                                  <ArrowUpRight className="h-3 w-3" />
                                                                    {formatCurrency(line.debit)}
                                </span>
                                                            ) : (
                                                                '—'
                                                            )}
                                                        </TableCell>
                                                        <TableCell className="text-right text-green-600 text-sm">
                                                            {parseFloat(line.credit) > 0 ? (
                                                                <span className="flex items-center justify-end gap-1">
                                  <ArrowDownLeft className="h-3 w-3" />
                                                                    {formatCurrency(line.credit)}
                                </span>
                                                            ) : (
                                                                '—'
                                                            )}
                                                        </TableCell>
                                                        <TableCell className="text-right font-medium text-sm">
                                                            {formatCurrency(line.running_balance)}
                                                        </TableCell>
                                                        <TableCell>
                              <span
                                  className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${sc.className}`}
                              >
                                {sc.label}
                              </span>
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            })}
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>
                        )}
                    </TabsContent>
                </Tabs>
            </div>

            <ImportStatementDialog open={dialogOpen} onOpenChange={setDialogOpen} />
        </AppLayout>
    );
}