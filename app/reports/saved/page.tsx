'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog';
import {
    BookmarkCheck, Star, StarOff, Trash2, Play, Plus,
    BarChart3, FileText, Package, Users, Landmark,
} from 'lucide-react';

type ReportType =
    | 'trial_balance' | 'profit_loss' | 'balance_sheet' | 'cash_flow'
    | 'ledger' | 'receivables' | 'payables' | 'sales' | 'inventory';

interface SavedReport {
    id: number;
    name: string;
    report_type: ReportType;
    parameters: Record<string, string>;
    is_favorite: boolean;
    created_by: string;
    created_at: string;
}

const reportTypeConfig: Record<ReportType, { label: string; href: string; icon: React.ElementType; color: string }> = {
    trial_balance: { label: 'Trial Balance',      href: '/reports/trial-balance', icon: BarChart3,  color: 'bg-blue-100 text-blue-700'   },
    profit_loss:   { label: 'Profit & Loss',      href: '/reports/profit-loss',   icon: BarChart3,  color: 'bg-green-100 text-green-700'  },
    balance_sheet: { label: 'Balance Sheet',      href: '/reports/balance-sheet', icon: Landmark,   color: 'bg-purple-100 text-purple-700'},
    cash_flow:     { label: 'Cash Flow',          href: '/reports/cash-flow',     icon: BarChart3,  color: 'bg-cyan-100 text-cyan-700'    },
    ledger:        { label: 'General Ledger',     href: '/reports/ledger',        icon: FileText,   color: 'bg-gray-100 text-gray-700'    },
    receivables:   { label: 'Receivables Aging',  href: '/reports/receivables',   icon: Users,      color: 'bg-amber-100 text-amber-700'  },
    payables:      { label: 'Payables Aging',     href: '/reports/payables',      icon: Users,      color: 'bg-orange-100 text-orange-700'},
    sales:         { label: 'Sales Report',       href: '/reports/sales',         icon: BarChart3,  color: 'bg-teal-100 text-teal-700'    },
    inventory:     { label: 'Inventory Report',   href: '/reports/inventory',     icon: Package,    color: 'bg-indigo-100 text-indigo-700'},
};

const mockSaved: SavedReport[] = [
    { id: 1, name: 'Monthly P&L - Current FY', report_type: 'profit_loss', parameters: { period: 'current_month' }, is_favorite: true,  created_by: 'admin', created_at: '2024-04-01T09:00:00Z' },
    { id: 2, name: 'Outstanding Receivables',  report_type: 'receivables', parameters: {},                          is_favorite: true,  created_by: 'admin', created_at: '2024-04-05T10:00:00Z' },
    { id: 3, name: 'End-of-Month Trial Balance',report_type: 'trial_balance',parameters: {},                       is_favorite: false, created_by: 'admin', created_at: '2024-04-10T11:00:00Z' },
    { id: 4, name: 'Q1 Sales Analysis',         report_type: 'sales',      parameters: { period: 'current_quarter' },is_favorite: false,created_by: 'admin', created_at: '2024-04-12T12:00:00Z' },
    { id: 5, name: 'Inventory Valuation',        report_type: 'inventory',  parameters: {},                          is_favorite: true, created_by: 'admin', created_at: '2024-04-15T13:00:00Z' },
];

// Quick links (all available reports)
const allReports = Object.entries(reportTypeConfig).map(([key, val]) => ({
    type: key as ReportType,
    ...val,
}));

export default function SavedReportsPage() {
    const [savedReports, setSavedReports] = useState<SavedReport[]>(mockSaved);
    const [showAdd, setShowAdd] = useState(false);
    const [newForm, setNewForm] = useState({ name: '', report_type: 'trial_balance' as ReportType });
    const [deleteId, setDeleteId] = useState<number | null>(null);

    const favorites = savedReports.filter(r => r.is_favorite);
    const others    = savedReports.filter(r => !r.is_favorite);

    const toggleFavorite = (id: number) => {
        setSavedReports(prev => prev.map(r => r.id === id ? { ...r, is_favorite: !r.is_favorite } : r));
    };

    const handleDelete = (id: number) => {
        setSavedReports(prev => prev.filter(r => r.id !== id));
        setDeleteId(null);
    };

    const handleAdd = () => {
        if (!newForm.name) return;
        const next: SavedReport = {
            id: savedReports.length + 1,
            name: newForm.name,
            report_type: newForm.report_type,
            parameters: {},
            is_favorite: false,
            created_by: 'admin',
            created_at: new Date().toISOString(),
        };
        setSavedReports([...savedReports, next]);
        setNewForm({ name: '', report_type: 'trial_balance' });
        setShowAdd(false);
    };

    const ReportCard = ({ report }: { report: SavedReport }) => {
        const cfg = reportTypeConfig[report.report_type];
        const Icon = cfg.icon;
        return (
            <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card hover:bg-muted/10 transition group">
                <div className={`p-2 rounded-lg ${cfg.color.replace('text-', 'bg-').replace('-700', '-100')} flex-shrink-0`}>
                    <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{report.name}</p>
                    <Badge className={`${cfg.color} text-xs mt-0.5`}>{cfg.label}</Badge>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                    <button onClick={() => toggleFavorite(report.id)} className="p-1 hover:text-amber-500 transition">
                        {report.is_favorite ? <Star className="h-4 w-4 text-amber-500 fill-amber-500" /> : <StarOff className="h-4 w-4" />}
                    </button>
                    <Link href={cfg.href}>
                        <button className="p-1 hover:text-primary transition"><Play className="h-4 w-4" /></button>
                    </Link>
                    <button onClick={() => setDeleteId(report.id)} className="p-1 hover:text-red-500 transition">
                        <Trash2 className="h-4 w-4" />
                    </button>
                </div>
            </div>
        );
    };

    return (
        <AppLayout>
            <PageHeader
                title="Saved Reports"
                description="Your saved report configurations for quick access"
                children={
                    <Button onClick={() => setShowAdd(true)}>
                        <Plus className="h-4 w-4 mr-2" /> Save Report Config
                    </Button>
                }
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: saved reports */}
                <div className="lg:col-span-2 space-y-6">
                    {favorites.length > 0 && (
                        <div>
                            <h3 className="flex items-center gap-2 font-semibold mb-3">
                                <Star className="h-4 w-4 text-amber-500 fill-amber-500" /> Favourites
                            </h3>
                            <div className="space-y-2">
                                {favorites.map(r => <ReportCard key={r.id} report={r} />)}
                            </div>
                        </div>
                    )}
                    {others.length > 0 && (
                        <div>
                            <h3 className="flex items-center gap-2 font-semibold mb-3">
                                <BookmarkCheck className="h-4 w-4 text-primary" /> Other Saved
                            </h3>
                            <div className="space-y-2">
                                {others.map(r => <ReportCard key={r.id} report={r} />)}
                            </div>
                        </div>
                    )}
                    {savedReports.length === 0 && (
                        <div className="text-center py-12 text-muted-foreground">
                            <BookmarkCheck className="h-8 w-8 mx-auto mb-2 opacity-30" />
                            <p>No saved reports yet.</p>
                        </div>
                    )}
                </div>

                {/* Right: all reports quick links */}
                <div>
                    <h3 className="font-semibold mb-3">All Reports</h3>
                    <div className="space-y-2">
                        {allReports.map(r => {
                            const Icon = r.icon;
                            return (
                                <Link key={r.type} href={r.href}>
                                    <div className="flex items-center gap-3 p-2.5 rounded-lg border border-border hover:bg-muted/20 transition cursor-pointer">
                                        <div className={`p-1.5 rounded ${r.color.replace('text-', 'bg-').replace('-700', '-100')}`}>
                                            <Icon className={`h-3.5 w-3.5 ${r.color}`} />
                                        </div>
                                        <span className="text-sm font-medium">{r.label}</span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Add dialog */}
            <Dialog open={showAdd} onOpenChange={setShowAdd}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Save Report Configuration</DialogTitle>
                        <DialogDescription>Give this report configuration a name to access it quickly later.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 pt-2">
                        <div>
                            <label className="block text-sm font-medium mb-1">Name</label>
                            <input className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" placeholder="e.g. Monthly P&L" value={newForm.name} onChange={e => setNewForm({ ...newForm, name: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Report Type</label>
                            <select className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background" value={newForm.report_type} onChange={e => setNewForm({ ...newForm, report_type: e.target.value as ReportType })}>
                                {allReports.map(r => <option key={r.type} value={r.type}>{r.label}</option>)}
                            </select>
                        </div>
                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
                            <Button onClick={handleAdd}>Save</Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Delete confirm */}
            <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Saved Report?</DialogTitle>
                        <DialogDescription>This will remove the saved configuration. The report data itself is not affected.</DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
                        <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={() => deleteId && handleDelete(deleteId)}>Delete</Button>
                    </div>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}