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
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
    CheckCircle2,
    AlertCircle,
    Link2,
    XCircle,
    ArrowDownLeft,
    ArrowUpRight,
    RefreshCw,
    Search,
} from 'lucide-react';

// ----- Types -----

interface UnreconciledLine {
    id: number;
    date: string;
    description: string;
    reference: string;
    amount: string; // positive = credit, negative = debit
    running_balance: string;
    match_suggestions: MatchSuggestion[];
}

interface MatchSuggestion {
    id: string;
    type: 'invoice' | 'bill' | 'payment';
    reference: string;
    party: string;
    amount: string;
    date: string;
    confidence: number;
}

// ----- Mock Data -----

const UNRECONCILED_LINES: UnreconciledLine[] = [
    {
        id: 3,
        date: '2024-04-08',
        description: 'eSewa Settlement',
        reference: 'ESEWA-STL-240408',
        amount: '24750.00',
        running_balance: '1081950.00',
        match_suggestions: [
            {
                id: 'pay-1',
                type: 'payment',
                reference: 'TXN-20240420141523-001',
                party: 'Ramesh Shrestha',
                amount: '24750.00',
                date: '2024-04-08',
                confidence: 95,
            },
        ],
    },
    {
        id: 4,
        date: '2024-04-10',
        description: 'Bank Charges Q1',
        reference: 'CHRG-Q1-2024',
        amount: '-1200.00',
        running_balance: '1080750.00',
        match_suggestions: [],
    },
    {
        id: 5,
        date: '2024-04-15',
        description: 'NEFT Credit - Ramesh Shrestha',
        reference: 'NEFT20240415003',
        amount: '25000.00',
        running_balance: '1105750.00',
        match_suggestions: [
            {
                id: 'inv-12',
                type: 'invoice',
                reference: 'INV-208001-00012',
                party: 'Ramesh Shrestha',
                amount: '25000.00',
                date: '2024-04-10',
                confidence: 88,
            },
        ],
    },
];

// ----- Helpers -----

const formatCurrency = (amount: string) => {
    const val = parseFloat(amount);
    return `Rs ${Math.abs(val).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;
};

const confidenceColor = (score: number) => {
    if (score >= 90) return 'text-green-700 bg-green-100';
    if (score >= 70) return 'text-yellow-700 bg-yellow-100';
    return 'text-red-700 bg-red-100';
};

// ----- Match Dialog -----

function MatchDialog({
                         line,
                         open,
                         onOpenChange,
                         onMatch,
                     }: {
    line: UnreconciledLine | null;
    open: boolean;
    onOpenChange: (v: boolean) => void;
    onMatch: (lineId: number, suggestionId: string) => void;
}) {
    const [selectedSuggestion, setSelectedSuggestion] = useState<string | null>(null);
    const [searchRef, setSearchRef] = useState('');

    if (!line) return null;

    const handleMatch = () => {
        if (selectedSuggestion) {
            onMatch(line.id, selectedSuggestion);
            onOpenChange(false);
            setSelectedSuggestion(null);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Match Statement Line</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    {/* Statement line info */}
                    <div className="rounded-lg bg-muted p-3 text-sm space-y-1">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Date</span>
                            <span>{line.date}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Description</span>
                            <span className="font-medium">{line.description}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Amount</span>
                            <span
                                className={`font-semibold ${
                                    parseFloat(line.amount) > 0 ? 'text-green-700' : 'text-red-700'
                                }`}
                            >
                {parseFloat(line.amount) > 0 ? '+' : '-'}{formatCurrency(line.amount)}
              </span>
                        </div>
                    </div>

                    {/* Suggestions */}
                    {line.match_suggestions.length > 0 && (
                        <div>
                            <p className="text-sm font-medium mb-2">Suggested Matches</p>
                            <div className="space-y-2">
                                {line.match_suggestions.map((s) => (
                                    <div
                                        key={s.id}
                                        className={`rounded-lg border-2 p-3 cursor-pointer transition-colors ${
                                            selectedSuggestion === s.id
                                                ? 'border-primary bg-primary/5'
                                                : 'border-border hover:border-primary/40'
                                        }`}
                                        onClick={() => setSelectedSuggestion(s.id)}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-medium">{s.reference}</p>
                                                <p className="text-xs text-muted-foreground">{s.party}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm font-semibold">{formatCurrency(s.amount)}</p>
                                                <span
                                                    className={`inline-block text-xs px-1.5 py-0.5 rounded-full font-medium ${confidenceColor(s.confidence)}`}
                                                >
                          {s.confidence}% match
                        </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Manual search */}
                    <div>
                        <p className="text-sm font-medium mb-2">Or Search Manually</p>
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                className="pl-8"
                                placeholder="Search by invoice / bill / payment reference…"
                                value={searchRef}
                                onChange={(e) => setSearchRef(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={() => {
                            onMatch(line.id, 'ignored');
                            onOpenChange(false);
                        }}
                    >
                        Ignore
                    </Button>
                    <Button onClick={handleMatch} disabled={!selectedSuggestion}>
                        <Link2 className="h-4 w-4 mr-2" />
                        Match
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

// ----- Main Page -----

export default function ReconciliationPage() {
    const [lines, setLines] = useState<UnreconciledLine[]>(UNRECONCILED_LINES);
    const [matchLine, setMatchLine] = useState<UnreconciledLine | null>(null);
    const [matchOpen, setMatchOpen] = useState(false);
    const [accountId, setAccountId] = useState('1');

    const unreconciledCount = lines.length;
    const bankBalance = 1245800.50;
    const bookBalance = 1230000.00;
    const difference = bankBalance - bookBalance;

    const handleMatch = (lineId: number, suggestionId: string) => {
        if (suggestionId === 'ignored') {
            setLines(lines.filter((l) => l.id !== lineId));
        } else {
            setLines(lines.filter((l) => l.id !== lineId));
        }
    };

    const openMatch = (line: UnreconciledLine) => {
        setMatchLine(line);
        setMatchOpen(true);
    };

    return (
        <AppLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Bank Reconciliation</h1>
                        <p className="text-muted-foreground">
                            Match bank statement lines with accounting transactions
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="gap-2">
                            <RefreshCw className="h-4 w-4" />
                            Auto-match All
                        </Button>
                    </div>
                </div>

                {/* Account Selector */}
                <Card>
                    <CardContent className="pt-4 pb-4">
                        <div className="flex items-center gap-4">
                            <Label className="whitespace-nowrap">Bank Account</Label>
                            <Select value={accountId} onValueChange={setAccountId}>
                                <SelectTrigger className="w-72">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">Main Current Account – NIBL</SelectItem>
                                    <SelectItem value="2">Savings Account – Nabil</SelectItem>
                                </SelectContent>
                            </Select>
                            <Label className="whitespace-nowrap ml-4">As of</Label>
                            <Input type="date" defaultValue="2024-04-30" className="w-44" />
                        </div>
                    </CardContent>
                </Card>

                {/* Summary */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardContent className="pt-6">
                            <p className="text-sm text-muted-foreground">Bank Statement Balance</p>
                            <p className="text-2xl font-bold mt-1">
                                Rs {bankBalance.toLocaleString('en-NP', { minimumFractionDigits: 2 })}
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <p className="text-sm text-muted-foreground">Book Balance</p>
                            <p className="text-2xl font-bold mt-1">
                                Rs {bookBalance.toLocaleString('en-NP', { minimumFractionDigits: 2 })}
                            </p>
                        </CardContent>
                    </Card>
                    <Card className={difference === 0 ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'}>
                        <CardContent className="pt-6">
                            <p className="text-sm text-muted-foreground">Difference</p>
                            <p
                                className={`text-2xl font-bold mt-1 ${
                                    difference === 0 ? 'text-green-700' : 'text-red-700'
                                }`}
                            >
                                Rs {Math.abs(difference).toLocaleString('en-NP', { minimumFractionDigits: 2 })}
                            </p>
                            {difference === 0 ? (
                                <div className="flex items-center gap-1 text-xs text-green-700 mt-1">
                                    <CheckCircle2 className="h-3 w-3" /> Balanced
                                </div>
                            ) : (
                                <div className="flex items-center gap-1 text-xs text-red-700 mt-1">
                                    <AlertCircle className="h-3 w-3" /> {unreconciledCount} unmatched items
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Unreconciled Lines */}
                <Card>
                    <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-base flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 text-amber-500" />
                                Unreconciled Lines ({lines.length})
                            </CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Reference</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                    <TableHead>Suggestions</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {lines.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center py-10">
                                            <CheckCircle2 className="h-8 w-8 text-green-500 mx-auto mb-2" />
                                            <p className="text-muted-foreground">All lines reconciled!</p>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    lines.map((line) => (
                                        <TableRow key={line.id}>
                                            <TableCell className="text-sm">{line.date}</TableCell>
                                            <TableCell className="text-sm font-medium max-w-xs">
                                                <p className="truncate">{line.description}</p>
                                            </TableCell>
                                            <TableCell className="text-xs text-muted-foreground font-mono">
                                                {line.reference || '—'}
                                            </TableCell>
                                            <TableCell className="text-right font-semibold text-sm">
                                                {parseFloat(line.amount) > 0 ? (
                                                    <span className="flex items-center justify-end gap-1 text-green-700">
                            <ArrowDownLeft className="h-3 w-3" />
                                                        {formatCurrency(line.amount)}
                          </span>
                                                ) : (
                                                    <span className="flex items-center justify-end gap-1 text-red-700">
                            <ArrowUpRight className="h-3 w-3" />
                                                        {formatCurrency(line.amount)}
                          </span>
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                {line.match_suggestions.length > 0 ? (
                                                    <span
                                                        className={`inline-block text-xs px-2 py-0.5 rounded-full font-medium ${confidenceColor(
                                                            line.match_suggestions[0].confidence
                                                        )}`}
                                                    >
                            {line.match_suggestions[0].confidence}% — {line.match_suggestions[0].reference}
                          </span>
                                                ) : (
                                                    <span className="text-xs text-muted-foreground">No suggestions</span>
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-1">
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="h-7 gap-1 text-xs"
                                                        onClick={() => openMatch(line)}
                                                    >
                                                        <Link2 className="h-3 w-3" />
                                                        Match
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        className="h-7 gap-1 text-xs text-muted-foreground"
                                                        onClick={() => handleMatch(line.id, 'ignored')}
                                                    >
                                                        <XCircle className="h-3 w-3" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            <MatchDialog
                line={matchLine}
                open={matchOpen}
                onOpenChange={setMatchOpen}
                onMatch={handleMatch}
            />
        </AppLayout>
    );
}