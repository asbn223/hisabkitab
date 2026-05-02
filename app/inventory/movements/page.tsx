'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { ArrowDownCircle, ArrowUpCircle, Package, TrendingDown, TrendingUp, RefreshCw } from 'lucide-react';

type MovementType =
    | 'receipt'
    | 'issue'
    | 'adjustment'
    | 'transfer_in'
    | 'transfer_out'
    | 'return_in'
    | 'return_out'
    | 'damage';

interface StockMovement {
    id: number;
    item_code: string;
    item_name: string;
    type: MovementType;
    quantity: string;
    unit: string;
    unit_cost: string | null;
    total_cost: string | null;
    reference_number: string;
    date: string;
    bs_date: string;
    notes: string;
    created_by: string;
}

const movementTypeConfig: Record<MovementType, { label: string; color: string; isIn: boolean }> = {
    receipt: { label: 'Goods Receipt', color: 'bg-green-100 text-green-700', isIn: true },
    issue: { label: 'Goods Issue', color: 'bg-red-100 text-red-700', isIn: false },
    adjustment: { label: 'Adjustment', color: 'bg-blue-100 text-blue-700', isIn: true },
    transfer_in: { label: 'Transfer In', color: 'bg-purple-100 text-purple-700', isIn: true },
    transfer_out: { label: 'Transfer Out', color: 'bg-orange-100 text-orange-700', isIn: false },
    return_in: { label: 'Sales Return', color: 'bg-cyan-100 text-cyan-700', isIn: true },
    return_out: { label: 'Purchase Return', color: 'bg-yellow-100 text-yellow-700', isIn: false },
    damage: { label: 'Damage/Loss', color: 'bg-gray-100 text-gray-700', isIn: false },
};

const mockMovements: StockMovement[] = [
    { id: 1, item_code: 'SKU-001', item_name: 'Laptop - Dell Inspiron 15', type: 'receipt', quantity: '10', unit: 'Pcs', unit_cost: '72000.00', total_cost: '720000.00', reference_number: 'GRN-2081-00001', date: '2024-04-15', bs_date: '2081-01-02', notes: 'Initial stock from supplier', created_by: 'admin' },
    { id: 2, item_code: 'SKU-001', item_name: 'Laptop - Dell Inspiron 15', type: 'issue', quantity: '-2', unit: 'Pcs', unit_cost: '72000.00', total_cost: '144000.00', reference_number: 'INV-2081-00001', date: '2024-04-16', bs_date: '2081-01-03', notes: 'Sold to ABC Traders', created_by: 'admin' },
    { id: 3, item_code: 'SKU-002', item_name: 'Printer - HP LaserJet Pro', type: 'receipt', quantity: '5', unit: 'Pcs', unit_cost: '45000.00', total_cost: '225000.00', reference_number: 'GRN-2081-00002', date: '2024-04-17', bs_date: '2081-01-04', notes: 'PO-2081-00001', created_by: 'admin' },
    { id: 4, item_code: 'SKU-003', item_name: 'Office Chair - Executive', type: 'adjustment', quantity: '-1', unit: 'Pcs', unit_cost: '8500.00', total_cost: '8500.00', reference_number: 'ADJ-2081-00001', date: '2024-04-18', bs_date: '2081-01-05', notes: 'Stock count correction', created_by: 'admin' },
    { id: 5, item_code: 'SKU-004', item_name: 'A4 Paper Ream', type: 'receipt', quantity: '100', unit: 'Ream', unit_cost: '450.00', total_cost: '45000.00', reference_number: 'GRN-2081-00003', date: '2024-04-19', bs_date: '2081-01-06', notes: '', created_by: 'admin' },
    { id: 6, item_code: 'SKU-002', item_name: 'Printer - HP LaserJet Pro', type: 'return_in', quantity: '1', unit: 'Pcs', unit_cost: '45000.00', total_cost: '45000.00', reference_number: 'CN-2081-00001', date: '2024-04-20', bs_date: '2081-01-07', notes: 'Customer return - defective', created_by: 'admin' },
    { id: 7, item_code: 'SKU-005', item_name: 'Toner Cartridge HP', type: 'damage', quantity: '-3', unit: 'Pcs', unit_cost: '2800.00', total_cost: '8400.00', reference_number: 'LOSS-2081-00001', date: '2024-04-21', bs_date: '2081-01-08', notes: 'Damaged in storage', created_by: 'admin' },
];

const formatCurrency = (val: string | null) =>
    val ? `Rs ${parseFloat(val).toLocaleString('en-NP', { minimumFractionDigits: 2 })}` : '—';

export default function StockMovementsPage() {
    const [typeFilter, setTypeFilter] = useState<MovementType | 'all'>('all');
    const [movements] = useState<StockMovement[]>(mockMovements);

    const filtered = typeFilter === 'all' ? movements : movements.filter(m => m.type === typeFilter);

    const totalIn = movements.filter(m => movementTypeConfig[m.type].isIn).reduce((s, m) => s + parseFloat(m.total_cost || '0'), 0);
    const totalOut = movements.filter(m => !movementTypeConfig[m.type].isIn).reduce((s, m) => s + parseFloat(m.total_cost || '0'), 0);

    const columns = [
        {
            key: 'date',
            header: 'Date',
            render: (m: StockMovement) => (
                <div>
                    <p className="text-sm font-medium">{m.date}</p>
                    <p className="text-xs text-muted-foreground">{m.bs_date}</p>
                </div>
            ),
        },
        {
            key: 'item',
            header: 'Item',
            render: (m: StockMovement) => (
                <div>
                    <p className="font-medium text-sm">{m.item_name}</p>
                    <p className="text-xs text-muted-foreground font-mono">{m.item_code}</p>
                </div>
            ),
        },
        {
            key: 'type',
            header: 'Type',
            render: (m: StockMovement) => {
                const cfg = movementTypeConfig[m.type];
                return (
                    <div className="flex items-center gap-1.5">
                        {cfg.isIn
                            ? <ArrowDownCircle className="h-4 w-4 text-green-500" />
                            : <ArrowUpCircle className="h-4 w-4 text-red-500" />}
                        <Badge className={`${cfg.color} text-xs`}>{cfg.label}</Badge>
                    </div>
                );
            },
        },
        {
            key: 'quantity',
            header: 'Qty',
            render: (m: StockMovement) => {
                const qty = parseFloat(m.quantity);
                return (
                    <span className={`font-mono font-semibold ${qty < 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {qty > 0 ? '+' : ''}{qty} {m.unit}
                    </span>
                );
            },
        },
        {
            key: 'unit_cost',
            header: 'Unit Cost',
            render: (m: StockMovement) => <span className="font-mono text-sm">{formatCurrency(m.unit_cost)}</span>,
        },
        {
            key: 'total_cost',
            header: 'Total Value',
            render: (m: StockMovement) => <span className="font-mono font-medium text-sm">{formatCurrency(m.total_cost)}</span>,
        },
        {
            key: 'reference',
            header: 'Reference',
            render: (m: StockMovement) => (
                <div>
                    <p className="font-mono text-sm text-primary">{m.reference_number}</p>
                    {m.notes && <p className="text-xs text-muted-foreground truncate max-w-[160px]">{m.notes}</p>}
                </div>
            ),
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="Stock Movements"
                description="Complete audit trail of all inventory transactions"
            />

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-50">
                            <Package className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Total Movements</p>
                            <p className="text-xl font-bold">{movements.length}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-50">
                            <TrendingDown className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Stock In Value</p>
                            <p className="text-xl font-bold">Rs {(totalIn / 1000).toFixed(0)}K</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-red-50">
                            <TrendingUp className="h-5 w-5 text-red-600" />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Stock Out Value</p>
                            <p className="text-xl font-bold">Rs {(totalOut / 1000).toFixed(0)}K</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-purple-50">
                            <RefreshCw className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Net Value Change</p>
                            <p className={`text-xl font-bold ${totalIn - totalOut >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                Rs {((totalIn - totalOut) / 1000).toFixed(0)}K
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filter */}
            <div className="flex gap-3 mb-4">
                <Select value={typeFilter} onValueChange={v => setTypeFilter(v as MovementType | 'all')}>
                    <SelectTrigger className="w-48">
                        <SelectValue placeholder="Filter by type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        {Object.entries(movementTypeConfig).map(([key, cfg]) => (
                            <SelectItem key={key} value={key}>{cfg.label}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <DataTable columns={columns} data={filtered} />
        </AppLayout>
    );
}