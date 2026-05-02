'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog';
import { ClipboardList, Plus, PlayCircle, CheckCircle2, Clock } from 'lucide-react';

type CountStatus = 'draft' | 'in_progress' | 'completed' | 'cancelled';

interface CountLine {
    item_code: string;
    item_name: string;
    system_qty: number;
    counted_qty: number | null;
    unit: string;
}

interface InventoryCount {
    id: number;
    reference_number: string;
    description: string;
    category: string;
    status: CountStatus;
    count_date: string;
    bs_count_date: string;
    lines: CountLine[];
    created_by: string;
    created_at: string;
}

const statusConfig: Record<CountStatus, { label: string; color: string }> = {
    draft: { label: 'Draft', color: 'bg-gray-100 text-gray-600' },
    in_progress: { label: 'In Progress', color: 'bg-blue-100 text-blue-700' },
    completed: { label: 'Completed', color: 'bg-green-100 text-green-700' },
    cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700' },
};

const sampleLines: CountLine[] = [
    { item_code: 'SKU-001', item_name: 'Laptop - Dell Inspiron 15', system_qty: 15, counted_qty: null, unit: 'Pcs' },
    { item_code: 'SKU-002', item_name: 'Printer - HP LaserJet Pro', system_qty: 8, counted_qty: null, unit: 'Pcs' },
    { item_code: 'SKU-003', item_name: 'Office Chair - Executive', system_qty: 12, counted_qty: null, unit: 'Pcs' },
    { item_code: 'SKU-004', item_name: 'A4 Paper Ream', system_qty: 200, counted_qty: null, unit: 'Ream' },
];

const mockCounts: InventoryCount[] = [
    {
        id: 1,
        reference_number: 'COUNT-2081-00001',
        description: 'End of month stock count',
        category: 'Electronics',
        status: 'completed',
        count_date: '2024-03-31',
        bs_count_date: '2080-12-18',
        lines: sampleLines.map(l => ({ ...l, counted_qty: l.system_qty + Math.floor(Math.random() * 3 - 1) })),
        created_by: 'admin',
        created_at: '2024-03-31T09:00:00Z',
    },
    {
        id: 2,
        reference_number: 'COUNT-2081-00002',
        description: 'Quarterly full stock take',
        category: '',
        status: 'in_progress',
        count_date: '2024-04-20',
        bs_count_date: '2081-01-07',
        lines: sampleLines,
        created_by: 'admin',
        created_at: '2024-04-20T09:00:00Z',
    },
    {
        id: 3,
        reference_number: 'COUNT-2081-00003',
        description: 'Office supplies spot check',
        category: 'Office Supplies',
        status: 'draft',
        count_date: '2024-04-21',
        bs_count_date: '2081-01-08',
        lines: [],
        created_by: 'admin',
        created_at: '2024-04-21T08:00:00Z',
    },
];

export default function StockCountPage() {
    const [counts, setCounts] = useState<InventoryCount[]>(mockCounts);
    const [selectedCount, setSelectedCount] = useState<InventoryCount | null>(null);
    const [showAdd, setShowAdd] = useState(false);
    const [countForm, setCountForm] = useState({ description: '', category: '', count_date: '' });
    const [countedQty, setCountedQty] = useState<Record<string, string>>({});

    const handleCreate = () => {
        const next: InventoryCount = {
            id: counts.length + 1,
            reference_number: `COUNT-2081-${String(counts.length + 1).padStart(5, '0')}`,
            description: countForm.description,
            category: countForm.category,
            status: 'draft',
            count_date: countForm.count_date || new Date().toISOString().split('T')[0],
            bs_count_date: '2081-01-08',
            lines: sampleLines,
            created_by: 'admin',
            created_at: new Date().toISOString(),
        };
        setCounts([...counts, next]);
        setCountForm({ description: '', category: '', count_date: '' });
        setShowAdd(false);
    };

    const handleStart = (count: InventoryCount) => {
        setCounts(prev => prev.map(c => c.id === count.id ? { ...c, status: 'in_progress' } : c));
        setSelectedCount({ ...count, status: 'in_progress' });
    };

    const handleComplete = (count: InventoryCount) => {
        const updatedLines = count.lines.map(l => ({
            ...l,
            counted_qty: parseFloat(countedQty[l.item_code] ?? String(l.system_qty)),
        }));
        setCounts(prev => prev.map(c =>
            c.id === count.id ? { ...c, status: 'completed', lines: updatedLines } : c
        ));
        setSelectedCount(null);
    };

    const columns = [
        {
            key: 'reference_number',
            header: 'Reference',
            render: (c: InventoryCount) => (
                <div className="flex items-center gap-2">
                    <ClipboardList className="h-4 w-4 text-muted-foreground" />
                    <button className="font-mono font-medium text-primary hover:underline" onClick={() => setSelectedCount(c)}>
                        {c.reference_number}
                    </button>
                </div>
            ),
        },
        {
            key: 'description',
            header: 'Description',
            render: (c: InventoryCount) => <span className="text-sm">{c.description || '—'}</span>,
        },
        {
            key: 'category',
            header: 'Category',
            render: (c: InventoryCount) => <span className="text-sm text-muted-foreground">{c.category || 'All'}</span>,
        },
        {
            key: 'count_date',
            header: 'Date',
            render: (c: InventoryCount) => (
                <div>
                    <p className="text-sm">{c.count_date}</p>
                    <p className="text-xs text-muted-foreground">{c.bs_count_date}</p>
                </div>
            ),
        },
        {
            key: 'status',
            header: 'Status',
            render: (c: InventoryCount) => {
                const cfg = statusConfig[c.status];
                return <Badge className={`${cfg.color} text-xs`}>{cfg.label}</Badge>;
            },
        },
        {
            key: 'lines',
            header: 'Items',
            render: (c: InventoryCount) => <span className="text-sm">{c.lines.length}</span>,
        },
        {
            key: 'actions',
            header: 'Actions',
            render: (c: InventoryCount) => (
                <div className="flex gap-2">
                    {c.status === 'draft' && (
                        <Button size="sm" variant="outline" onClick={() => handleStart(c)}>
                            <PlayCircle className="h-3 w-3 mr-1" /> Start
                        </Button>
                    )}
                    {c.status === 'in_progress' && (
                        <Button size="sm" onClick={() => setSelectedCount(c)}>
                            <ClipboardList className="h-3 w-3 mr-1" /> Count
                        </Button>
                    )}
                </div>
            ),
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="Stock Count"
                description="Physical inventory counting and reconciliation"
                children={
                    <Button onClick={() => setShowAdd(true)}>
                        <Plus className="h-4 w-4 mr-2" /> New Count
                    </Button>
                }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {(['draft', 'in_progress', 'completed'] as CountStatus[]).map(s => (
                    <Card key={s}>
                        <CardContent className="pt-5 flex items-center gap-3">
                            {s === 'draft' && <Clock className="h-5 w-5 text-gray-500" />}
                            {s === 'in_progress' && <PlayCircle className="h-5 w-5 text-blue-500" />}
                            {s === 'completed' && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                            <div>
                                <p className="text-xs text-muted-foreground capitalize">{s.replace('_', ' ')}</p>
                                <p className="text-xl font-bold">{counts.filter(c => c.status === s).length}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <DataTable columns={columns} data={counts} />

            {/* Count Lines Dialog */}
            <Dialog open={!!selectedCount} onOpenChange={() => setSelectedCount(null)}>
                <DialogContent className="max-w-3xl">
                    <DialogHeader>
                        <DialogTitle>{selectedCount?.reference_number} — {selectedCount?.description}</DialogTitle>
                        <DialogDescription>Enter the physical counted quantity for each item.</DialogDescription>
                    </DialogHeader>
                    {selectedCount && (
                        <div>
                            <div className="overflow-x-auto rounded-lg border border-border">
                                <table className="w-full text-sm">
                                    <thead className="bg-muted/50">
                                    <tr>
                                        <th className="text-left px-4 py-2 font-medium">Item</th>
                                        <th className="text-right px-4 py-2 font-medium">System Qty</th>
                                        <th className="text-right px-4 py-2 font-medium">Counted Qty</th>
                                        <th className="text-right px-4 py-2 font-medium">Difference</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {selectedCount.lines.map(line => {
                                        const counted = parseFloat(countedQty[line.item_code] ?? (line.counted_qty !== null ? String(line.counted_qty) : String(line.system_qty)));
                                        const diff = counted - line.system_qty;
                                        return (
                                            <tr key={line.item_code} className="border-t border-border">
                                                <td className="px-4 py-2">
                                                    <p className="font-medium">{line.item_name}</p>
                                                    <p className="text-xs text-muted-foreground font-mono">{line.item_code}</p>
                                                </td>
                                                <td className="px-4 py-2 text-right font-mono">{line.system_qty} {line.unit}</td>
                                                <td className="px-4 py-2 text-right">
                                                    {selectedCount.status === 'in_progress' ? (
                                                        <input
                                                            type="number"
                                                            className="w-24 border border-input rounded px-2 py-1 text-right text-sm bg-background"
                                                            value={countedQty[line.item_code] ?? String(line.system_qty)}
                                                            onChange={e => setCountedQty(prev => ({ ...prev, [line.item_code]: e.target.value }))}
                                                        />
                                                    ) : (
                                                        <span className="font-mono">{line.counted_qty ?? '—'} {line.unit}</span>
                                                    )}
                                                </td>
                                                <td className={`px-4 py-2 text-right font-mono font-semibold ${diff > 0 ? 'text-green-600' : diff < 0 ? 'text-red-600' : 'text-muted-foreground'}`}>
                                                    {selectedCount.status === 'in_progress' || selectedCount.status === 'completed'
                                                        ? `${diff >= 0 ? '+' : ''}${diff}`
                                                        : '—'}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    </tbody>
                                </table>
                            </div>
                            {selectedCount.status === 'in_progress' && (
                                <div className="flex justify-end gap-2 mt-4">
                                    <Button variant="outline" onClick={() => setSelectedCount(null)}>Save & Close</Button>
                                    <Button onClick={() => handleComplete(selectedCount)}>
                                        <CheckCircle2 className="h-4 w-4 mr-2" /> Complete Count
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            {/* New Count Dialog */}
            <Dialog open={showAdd} onOpenChange={setShowAdd}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>New Stock Count</DialogTitle>
                        <DialogDescription>Create a new physical inventory count session.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 pt-2">
                        <div>
                            <label className="block text-sm font-medium mb-1">Description</label>
                            <input className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" placeholder="e.g. Monthly stock take" value={countForm.description} onChange={e => setCountForm({ ...countForm, description: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Category (optional)</label>
                            <input className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" placeholder="e.g. Electronics (leave blank for all)" value={countForm.category} onChange={e => setCountForm({ ...countForm, category: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Count Date</label>
                            <input type="date" className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={countForm.count_date} onChange={e => setCountForm({ ...countForm, count_date: e.target.value })} />
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
                            <Button onClick={handleCreate}>Create Count</Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}