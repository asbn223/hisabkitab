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
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog';
import { Truck, CheckCircle, Eye, Plus, Package } from 'lucide-react';

type GRNStatus = 'draft' | 'confirmed' | 'billed' | 'cancelled';

interface GRNLine {
    description: string;
    quantity: number;
    unit: string;
    unit_cost: number;
    total_cost: number;
}

interface GRN {
    id: number;
    grn_number: string;
    po_number: string;
    supplier_name: string;
    date: string;
    bs_date: string;
    status: GRNStatus;
    total_quantity: string;
    total_amount: string;
    delivery_note: string;
    inspected_by: string;
    lines: GRNLine[];
}

const statusConfig: Record<GRNStatus, string> = {
    draft: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-green-100 text-green-700',
    billed: 'bg-blue-100 text-blue-700',
    cancelled: 'bg-red-100 text-red-700',
};

const mockGRNs: GRN[] = [
    {
        id: 1, grn_number: 'GRN-2081-00001', po_number: 'PO-2081-00001', supplier_name: 'Tech Supplies Pvt Ltd',
        date: '2024-04-15', bs_date: '2081-01-02', status: 'billed', total_quantity: '10', total_amount: '720000.00',
        delivery_note: 'DN-2024-001', inspected_by: 'Ramesh Sharma',
        lines: [
            { description: 'Laptop - Dell Inspiron 15', quantity: 10, unit: 'Pcs', unit_cost: 72000, total_cost: 720000 },
        ],
    },
    {
        id: 2, grn_number: 'GRN-2081-00002', po_number: 'PO-2081-00002', supplier_name: 'Office Mart Nepal',
        date: '2024-04-17', bs_date: '2081-01-04', status: 'confirmed', total_quantity: '105', total_amount: '270000.00',
        delivery_note: 'DN-2024-003', inspected_by: 'admin',
        lines: [
            { description: 'Printer - HP LaserJet Pro', quantity: 5, unit: 'Pcs', unit_cost: 45000, total_cost: 225000 },
            { description: 'A4 Paper Ream', quantity: 100, unit: 'Ream', unit_cost: 450, total_cost: 45000 },
        ],
    },
    {
        id: 3, grn_number: 'GRN-2081-00003', po_number: 'PO-2081-00003', supplier_name: 'Stationery House',
        date: '2024-04-21', bs_date: '2081-01-08', status: 'draft', total_quantity: '50', total_amount: '14000.00',
        delivery_note: '', inspected_by: '',
        lines: [
            { description: 'Whiteboard Marker Set', quantity: 20, unit: 'Set', unit_cost: 280, total_cost: 5600 },
            { description: 'Stapler Remover', quantity: 30, unit: 'Pcs', unit_cost: 280, total_cost: 8400 },
        ],
    },
];

const formatCurrency = (val: number | string) => {
    const n = typeof val === 'string' ? parseFloat(val) : val;
    return `Rs ${n.toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;
};

export default function GRNPage() {
    const [grns, setGRNs] = useState<GRN[]>(mockGRNs);
    const [selected, setSelected] = useState<GRN | null>(null);
    const [confirming, setConfirming] = useState(false);

    const handleConfirm = (grn: GRN) => {
        setConfirming(true);
        setTimeout(() => {
            setGRNs(prev => prev.map(g => g.id === grn.id ? { ...g, status: 'confirmed' } : g));
            setSelected(prev => prev ? { ...prev, status: 'confirmed' } : null);
            setConfirming(false);
        }, 800);
    };

    const pendingBilling = grns.filter(g => g.status === 'confirmed').length;
    const totalReceived = grns.reduce((s, g) => s + parseFloat(g.total_amount), 0);

    const columns = [
        {
            key: 'grn_number',
            header: 'GRN #',
            render: (g: GRN) => (
                <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-muted-foreground" />
                    <button className="font-mono font-medium text-primary hover:underline" onClick={() => setSelected(g)}>
                        {g.grn_number}
                    </button>
                </div>
            ),
        },
        {
            key: 'po_number',
            header: 'PO Reference',
            render: (g: GRN) => <span className="font-mono text-sm">{g.po_number}</span>,
        },
        {
            key: 'supplier',
            header: 'Supplier',
            render: (g: GRN) => <span className="text-sm font-medium">{g.supplier_name}</span>,
        },
        {
            key: 'date',
            header: 'Receipt Date',
            render: (g: GRN) => (
                <div>
                    <p className="text-sm">{g.date}</p>
                    <p className="text-xs text-muted-foreground">{g.bs_date}</p>
                </div>
            ),
        },
        {
            key: 'status',
            header: 'Status',
            render: (g: GRN) => (
                <Badge className={`${statusConfig[g.status]} text-xs capitalize`}>{g.status}</Badge>
            ),
        },
        {
            key: 'total_amount',
            header: 'Total Value',
            render: (g: GRN) => <span className="font-mono font-medium">{formatCurrency(g.total_amount)}</span>,
        },
        {
            key: 'actions',
            header: 'Actions',
            render: (g: GRN) => (
                <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => setSelected(g)}>
                        <Eye className="h-4 w-4" />
                    </Button>
                    {g.status === 'draft' && (
                        <Button size="sm" variant="outline" onClick={() => { setSelected(g); }}>
                            <CheckCircle className="h-3 w-3 mr-1" /> Confirm
                        </Button>
                    )}
                </div>
            ),
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="Goods Receipt Notes"
                description="Record and manage goods received from suppliers"
                children={
                    <Button>
                        <Plus className="h-4 w-4 mr-2" /> New GRN
                    </Button>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded-lg"><Package className="h-5 w-5 text-blue-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Total GRNs</p><p className="text-xl font-bold">{grns.length}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-orange-50 rounded-lg"><Truck className="h-5 w-5 text-orange-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Pending Billing</p><p className="text-xl font-bold text-orange-600">{pendingBilling}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-green-50 rounded-lg"><CheckCircle className="h-5 w-5 text-green-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Total Received Value</p><p className="text-xl font-bold">{formatCurrency(totalReceived)}</p></div>
                    </CardContent>
                </Card>
            </div>

            <DataTable columns={columns} data={grns} />

            {/* Detail Dialog */}
            <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>{selected?.grn_number}</DialogTitle>
                        <DialogDescription>
                            PO: {selected?.po_number} | Supplier: {selected?.supplier_name} | {selected?.date}
                        </DialogDescription>
                    </DialogHeader>
                    {selected && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-2 text-sm">
                                <div><span className="text-muted-foreground">Delivery Note:</span> {selected.delivery_note || '—'}</div>
                                <div><span className="text-muted-foreground">Inspected By:</span> {selected.inspected_by || '—'}</div>
                                <div>
                                    <span className="text-muted-foreground">Status: </span>
                                    <Badge className={`${statusConfig[selected.status]} text-xs`}>{selected.status}</Badge>
                                </div>
                            </div>

                            <div className="rounded-lg border border-border overflow-hidden">
                                <table className="w-full text-sm">
                                    <thead className="bg-muted/50">
                                    <tr>
                                        <th className="text-left px-4 py-2 font-medium">Item</th>
                                        <th className="text-right px-4 py-2 font-medium">Qty</th>
                                        <th className="text-right px-4 py-2 font-medium">Unit Cost</th>
                                        <th className="text-right px-4 py-2 font-medium">Total</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {selected.lines.map((line, i) => (
                                        <tr key={i} className="border-t border-border">
                                            <td className="px-4 py-2">{line.description}</td>
                                            <td className="px-4 py-2 text-right font-mono">{line.quantity} {line.unit}</td>
                                            <td className="px-4 py-2 text-right font-mono">{formatCurrency(line.unit_cost)}</td>
                                            <td className="px-4 py-2 text-right font-mono font-medium">{formatCurrency(line.total_cost)}</td>
                                        </tr>
                                    ))}
                                    <tr className="border-t-2 border-border bg-muted/30">
                                        <td colSpan={3} className="px-4 py-2 font-semibold">Total</td>
                                        <td className="px-4 py-2 text-right font-mono font-bold">{formatCurrency(selected.total_amount)}</td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>

                            {selected.status === 'draft' && (
                                <div className="flex justify-end gap-2">
                                    <Button variant="outline" onClick={() => setSelected(null)}>Close</Button>
                                    <Button onClick={() => handleConfirm(selected)} disabled={confirming}>
                                        <CheckCircle className="h-4 w-4 mr-2" />
                                        {confirming ? 'Confirming…' : 'Confirm Receipt'}
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}