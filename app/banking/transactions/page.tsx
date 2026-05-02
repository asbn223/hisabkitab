'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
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
import {
    ArrowDownLeft,
    ArrowUpRight,
    Search,
    Filter,
    Download,
    RefreshCw,
    TrendingUp,
    TrendingDown,
    DollarSign,
    CheckCircle2,
    Clock,
    XCircle,
} from 'lucide-react';

// ----- Types -----

type TxnStatus =
    | 'initiated'
    | 'pending'
    | 'processing'
    | 'completed'
    | 'failed'
    | 'refunded'
    | 'settled';

type PaymentMethod =
    | 'esewa'
    | 'khalti'
    | 'connectips'
    | 'card'
    | 'bank_transfer'
    | 'cash'
    | 'cheque';

type Direction = 'incoming' | 'outgoing';

interface PaymentTransaction {
    id: number;
    transaction_id: string;
    direction: Direction;
    status: TxnStatus;
    payment_method: PaymentMethod;
    amount: string;
    gateway_fee: string;
    net_amount: string;
    customer_name: string;
    source_type: string;
    source_number: string;
    gateway_transaction_id: string;
    initiated_at: string;
    completed_at: string | null;
    is_reconciled: boolean;
}

// ----- Mock Data -----

const MOCK_TRANSACTIONS: PaymentTransaction[] = [
    {
        id: 1,
        transaction_id: 'TXN-20240420141523-001',
        direction: 'incoming',
        status: 'completed',
        payment_method: 'esewa',
        amount: '25000.00',
        gateway_fee: '250.00',
        net_amount: '24750.00',
        customer_name: 'Ramesh Shrestha',
        source_type: 'invoice',
        source_number: 'INV-208001-00012',
        gateway_transaction_id: 'ESEWA-TXN-123456',
        initiated_at: '2024-04-20T14:15:23Z',
        completed_at: '2024-04-20T14:16:02Z',
        is_reconciled: true,
    },
    {
        id: 2,
        transaction_id: 'TXN-20240421093000-002',
        direction: 'incoming',
        status: 'completed',
        payment_method: 'bank_transfer',
        amount: '145000.00',
        gateway_fee: '0.00',
        net_amount: '145000.00',
        customer_name: 'Nepal Trading Co.',
        source_type: 'invoice',
        source_number: 'INV-208001-00010',
        gateway_transaction_id: '',
        initiated_at: '2024-04-21T09:30:00Z',
        completed_at: '2024-04-21T09:30:00Z',
        is_reconciled: false,
    },
    {
        id: 3,
        transaction_id: 'TXN-20240421110000-003',
        direction: 'outgoing',
        status: 'completed',
        payment_method: 'bank_transfer',
        amount: '67800.00',
        gateway_fee: '0.00',
        net_amount: '67800.00',
        customer_name: 'Himalayan Traders',
        source_type: 'supplier_bill',
        source_number: 'BILL-208001-00004',
        gateway_transaction_id: '',
        initiated_at: '2024-04-21T11:00:00Z',
        completed_at: '2024-04-21T11:00:00Z',
        is_reconciled: false,
    },
    {
        id: 4,
        transaction_id: 'TXN-20240422154500-004',
        direction: 'incoming',
        status: 'pending',
        payment_method: 'khalti',
        amount: '8500.00',
        gateway_fee: '85.00',
        net_amount: '8415.00',
        customer_name: 'Sita Rai',
        source_type: 'invoice',
        source_number: 'INV-208001-00015',
        gateway_transaction_id: 'KHALTI-TXN-789012',
        initiated_at: '2024-04-22T15:45:00Z',
        completed_at: null,
        is_reconciled: false,
    },
    {
        id: 5,
        transaction_id: 'TXN-20240422160000-005',
        direction: 'incoming',
        status: 'failed',
        payment_method: 'card',
        amount: '12000.00',
        gateway_fee: '0.00',
        net_amount: '0.00',
        customer_name: 'Bikash KC',
        source_type: 'invoice',
        source_number: 'INV-208001-00016',
        gateway_transaction_id: '',
        initiated_at: '2024-04-22T16:00:00Z',
        completed_at: null,
        is_reconciled: false,
    },
];

// ----- Helpers -----

const STATUS_CONFIG: Record<TxnStatus, { label: string; className: string; icon: React.ReactNode }> = {
    initiated: { label: 'Initiated', className: 'bg-gray-100 text-gray-700', icon: <Clock className="h-3 w-3" /> },
    pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800', icon: <Clock className="h-3 w-3" /> },
    processing: { label: 'Processing', className: 'bg-blue-100 text-blue-800', icon: <RefreshCw className="h-3 w-3" /> },
    completed: { label: 'Completed', className: 'bg-green-100 text-green-800', icon: <CheckCircle2 className="h-3 w-3" /> },
    failed: { label: 'Failed', className: 'bg-red-100 text-red-800', icon: <XCircle className="h-3 w-3" /> },
    refunded: { label: 'Refunded', className: 'bg-orange-100 text-orange-800', icon: <RefreshCw className="h-3 w-3" /> },
    settled: { label: 'Settled', className: 'bg-teal-100 text-teal-800', icon: <CheckCircle2 className="h-3 w-3" /> },
};

const METHOD_LABELS: Record<PaymentMethod, string> = {
    esewa: 'eSewa',
    khalti: 'Khalti',
    connectips: 'ConnectIPS',
    card: 'Card',
    bank_transfer: 'Bank Transfer',
    cash: 'Cash',
    cheque: 'Cheque',
};

const formatCurrency = (amount: string) =>
    `Rs ${parseFloat(amount).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

// ----- Main Page -----

export default function BankingTransactionsPage() {
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterMethod, setFilterMethod] = useState('all');
    const [filterDirection, setFilterDirection] = useState('all');

    const transactions = MOCK_TRANSACTIONS;

    const filtered = transactions.filter((t) => {
        const matchSearch =
            !search ||
            t.transaction_id.toLowerCase().includes(search.toLowerCase()) ||
            t.customer_name.toLowerCase().includes(search.toLowerCase()) ||
            t.source_number.toLowerCase().includes(search.toLowerCase());
        const matchStatus = filterStatus === 'all' || t.status === filterStatus;
        const matchMethod = filterMethod === 'all' || t.payment_method === filterMethod;
        const matchDir = filterDirection === 'all' || t.direction === filterDirection;
        return matchSearch && matchStatus && matchMethod && matchDir;
    });

    const completedIn = transactions
        .filter((t) => t.direction === 'incoming' && t.status === 'completed')
        .reduce((s, t) => s + parseFloat(t.net_amount), 0);

    const completedOut = transactions
        .filter((t) => t.direction === 'outgoing' && t.status === 'completed')
        .reduce((s, t) => s + parseFloat(t.amount), 0);

    const pendingCount = transactions.filter((t) =>
        ['pending', 'processing', 'initiated'].includes(t.status)
    ).length;

    const unreconciledCount = transactions.filter(
        (t) => t.status === 'completed' && !t.is_reconciled
    ).length;

    return (
        <AppLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Payment Transactions</h1>
                        <p className="text-muted-foreground">
                            All incoming and outgoing payment records
                        </p>
                    </div>
                    <Button variant="outline" size="sm" className="gap-2">
                        <Download className="h-4 w-4" />
                        Export
                    </Button>
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-green-100 p-2">
                                    <ArrowDownLeft className="h-5 w-5 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Total Received</p>
                                    <p className="text-lg font-bold text-green-700">
                                        {formatCurrency(completedIn.toFixed(2))}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-red-100 p-2">
                                    <ArrowUpRight className="h-5 w-5 text-red-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Total Paid Out</p>
                                    <p className="text-lg font-bold text-red-700">
                                        {formatCurrency(completedOut.toFixed(2))}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-yellow-100 p-2">
                                    <Clock className="h-5 w-5 text-yellow-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Pending</p>
                                    <p className="text-lg font-bold">{pendingCount}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-blue-100 p-2">
                                    <DollarSign className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Unreconciled</p>
                                    <p className="text-lg font-bold">{unreconciledCount}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters + Table */}
                <Card>
                    <CardHeader className="pb-3">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between flex-wrap">
                            <CardTitle className="text-base">Transactions</CardTitle>
                            <div className="flex flex-wrap items-center gap-2">
                                <div className="relative">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        className="pl-8 w-52"
                                        placeholder="Search…"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />
                                </div>
                                <Select value={filterDirection} onValueChange={setFilterDirection}>
                                    <SelectTrigger className="w-36">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Directions</SelectItem>
                                        <SelectItem value="incoming">Incoming</SelectItem>
                                        <SelectItem value="outgoing">Outgoing</SelectItem>
                                    </SelectContent>
                                </Select>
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
                                <Select value={filterMethod} onValueChange={setFilterMethod}>
                                    <SelectTrigger className="w-36">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Methods</SelectItem>
                                        {Object.entries(METHOD_LABELS).map(([k, v]) => (
                                            <SelectItem key={k} value={k}>{v}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Transaction ID</TableHead>
                                    <TableHead>Direction</TableHead>
                                    <TableHead>Party</TableHead>
                                    <TableHead>Method</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Reference</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                    <TableHead className="text-right">Net</TableHead>
                                    <TableHead>Reconciled</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filtered.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                                            No transactions found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filtered.map((t) => {
                                        const sc = STATUS_CONFIG[t.status];
                                        return (
                                            <TableRow key={t.id}>
                                                <TableCell>
                                                    <div className="font-mono text-xs">{t.transaction_id.slice(0, 24)}…</div>
                                                    <div className="text-xs text-muted-foreground">
                                                        {new Date(t.initiated_at).toLocaleString('en-NP', {
                                                            day: '2-digit',
                                                            month: 'short',
                                                            hour: '2-digit',
                                                            minute: '2-digit',
                                                        })}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    {t.direction === 'incoming' ? (
                                                        <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700">
                              <ArrowDownLeft className="h-4 w-4" /> In
                            </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 text-xs font-medium text-red-600">
                              <ArrowUpRight className="h-4 w-4" /> Out
                            </span>
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="font-medium text-sm">{t.customer_name}</div>
                                                    <div className="text-xs text-muted-foreground">{t.source_number}</div>
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm">{METHOD_LABELS[t.payment_method]}</span>
                                                </TableCell>
                                                <TableCell>
                          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${sc.className}`}>
                            {sc.icon}
                              {sc.label}
                          </span>
                                                </TableCell>
                                                <TableCell className="text-xs text-muted-foreground font-mono">
                                                    {t.gateway_transaction_id || '—'}
                                                </TableCell>
                                                <TableCell className="text-right font-semibold">
                          <span className={t.direction === 'incoming' ? 'text-green-700' : 'text-red-600'}>
                            {t.direction === 'incoming' ? '+' : '-'}
                              {formatCurrency(t.amount)}
                          </span>
                                                </TableCell>
                                                <TableCell className="text-right text-sm">
                                                    {formatCurrency(t.net_amount)}
                                                </TableCell>
                                                <TableCell>
                                                    {t.is_reconciled ? (
                                                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                                                    ) : (
                                                        <span className="text-xs text-muted-foreground">—</span>
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}