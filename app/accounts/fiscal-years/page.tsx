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
import { Calendar, Lock, Plus, CheckCircle, AlertCircle } from 'lucide-react';
import type { FiscalYear } from '@/lib/types';

const mockFiscalYears: FiscalYear[] = [
    {
        id: 1,
        year_name: '2079/80',
        start_date: '2079-04-01',
        end_date: '2080-03-31',
        is_closed: true,
        closed_at: '2023-04-16T12:00:00Z',
        closed_by: 'admin',
        created_at: '2022-04-14',
    },
    {
        id: 2,
        year_name: '2080/81',
        start_date: '2080-04-01',
        end_date: '2081-03-31',
        is_closed: true,
        closed_at: '2024-04-16T12:00:00Z',
        closed_by: 'admin',
        created_at: '2023-04-14',
    },
    {
        id: 3,
        year_name: '2081/82',
        start_date: '2081-04-01',
        end_date: '2082-03-31',
        is_closed: false,
        created_at: '2024-04-14',
    },
];

type NewFiscalYear = { year_name: string; start_date: string; end_date: string };

export default function FiscalYearsPage() {
    const [fiscalYears, setFiscalYears] = useState<FiscalYear[]>(mockFiscalYears);
    const [showAdd, setShowAdd] = useState(false);
    const [showCloseConfirm, setShowCloseConfirm] = useState<FiscalYear | null>(null);
    const [form, setForm] = useState<NewFiscalYear>({ year_name: '', start_date: '', end_date: '' });
    const [closing, setClosing] = useState(false);

    const handleAdd = () => {
        if (!form.year_name || !form.start_date || !form.end_date) return;
        const next: FiscalYear = {
            id: fiscalYears.length + 1,
            year_name: form.year_name,
            start_date: form.start_date,
            end_date: form.end_date,
            is_closed: false,
            created_at: new Date().toISOString(),
        };
        setFiscalYears([...fiscalYears, next]);
        setForm({ year_name: '', start_date: '', end_date: '' });
        setShowAdd(false);
    };

    const handleClose = () => {
        if (!showCloseConfirm) return;
        setClosing(true);
        setTimeout(() => {
            setFiscalYears(prev =>
                prev.map(fy =>
                    fy.id === showCloseConfirm.id
                        ? { ...fy, is_closed: true, closed_at: new Date().toISOString(), closed_by: 'admin' }
                        : fy
                )
            );
            setClosing(false);
            setShowCloseConfirm(null);
        }, 800);
    };

    const currentFY = fiscalYears.find(fy => !fy.is_closed);
    const closedCount = fiscalYears.filter(fy => fy.is_closed).length;

    const columns = [
        {
            key: 'year_name',
            header: 'Fiscal Year',
            render: (fy: FiscalYear) => (
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-semibold">{fy.year_name}</span>
                    {currentFY?.id === fy.id && (
                        <Badge className="bg-blue-100 text-blue-700 text-xs">Current</Badge>
                    )}
                </div>
            ),
        },
        {
            key: 'start_date',
            header: 'Start Date (BS)',
            render: (fy: FiscalYear) => <span className="font-mono text-sm">{fy.start_date}</span>,
        },
        {
            key: 'end_date',
            header: 'End Date (BS)',
            render: (fy: FiscalYear) => <span className="font-mono text-sm">{fy.end_date}</span>,
        },
        {
            key: 'status',
            header: 'Status',
            render: (fy: FiscalYear) =>
                fy.is_closed ? (
                    <Badge className="bg-gray-100 text-gray-600 flex items-center gap-1 w-fit">
                        <Lock className="h-3 w-3" /> Closed
                    </Badge>
                ) : (
                    <Badge className="bg-green-100 text-green-700 flex items-center gap-1 w-fit">
                        <CheckCircle className="h-3 w-3" /> Open
                    </Badge>
                ),
        },
        {
            key: 'closed_by',
            header: 'Closed By',
            render: (fy: FiscalYear) => (
                <span className="text-sm text-muted-foreground">
                    {fy.is_closed ? `${fy.closed_by} • ${fy.closed_at ? new Date(fy.closed_at).toLocaleDateString() : ''}` : '—'}
                </span>
            ),
        },
        {
            key: 'actions',
            header: 'Actions',
            render: (fy: FiscalYear) =>
                !fy.is_closed ? (
                    <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 border-red-200 hover:bg-red-50"
                        onClick={() => setShowCloseConfirm(fy)}
                    >
                        <Lock className="h-3 w-3 mr-1" /> Close Year
                    </Button>
                ) : null,
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="Fiscal Years"
                description="Manage BS fiscal years for your organisation"
                children={
                    <Button onClick={() => setShowAdd(true)}>
                        <Plus className="h-4 w-4 mr-2" /> New Fiscal Year
                    </Button>
                }
            />

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground">Current Year</p>
                        <p className="text-2xl font-bold mt-1">{currentFY?.year_name ?? '—'}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground">Closed Years</p>
                        <p className="text-2xl font-bold mt-1">{closedCount}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground">Total Years</p>
                        <p className="text-2xl font-bold mt-1">{fiscalYears.length}</p>
                    </CardContent>
                </Card>
            </div>

            <DataTable columns={columns} data={fiscalYears} />

            {/* Add Dialog */}
            <Dialog open={showAdd} onOpenChange={setShowAdd}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add Fiscal Year</DialogTitle>
                        <DialogDescription>Define the Bikram Sambat year boundaries.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 pt-2">
                        <div>
                            <label className="block text-sm font-medium mb-1">Year Name (e.g. 2082/83)</label>
                            <input
                                className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background"
                                placeholder="2082/83"
                                value={form.year_name}
                                onChange={e => setForm({ ...form, year_name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Start Date (BS)</label>
                            <input
                                className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background"
                                placeholder="2082-04-01"
                                value={form.start_date}
                                onChange={e => setForm({ ...form, start_date: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">End Date (BS)</label>
                            <input
                                className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background"
                                placeholder="2083-03-31"
                                value={form.end_date}
                                onChange={e => setForm({ ...form, end_date: e.target.value })}
                            />
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
                            <Button onClick={handleAdd}>Create Fiscal Year</Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Close Confirm Dialog */}
            <Dialog open={!!showCloseConfirm} onOpenChange={() => setShowCloseConfirm(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <AlertCircle className="h-5 w-5 text-red-500" />
                            Close Fiscal Year {showCloseConfirm?.year_name}?
                        </DialogTitle>
                        <DialogDescription>
                            This action is <strong>irreversible</strong>. All transactions in this fiscal year will be
                            locked. Retained earnings will be carried forward. Make sure all entries are posted and
                            reconciled before closing.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="outline" onClick={() => setShowCloseConfirm(null)}>Cancel</Button>
                        <Button
                            className="bg-red-600 hover:bg-red-700 text-white"
                            onClick={handleClose}
                            disabled={closing}
                        >
                            {closing ? 'Closing…' : 'Yes, Close Year'}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}