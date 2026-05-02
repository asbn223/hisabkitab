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
} from '@/components/ui/dialog';
import { Award, Download, Eye, Printer, CheckCircle } from 'lucide-react';

interface TDSCertificate {
    id: number;
    certificate_number: string;
    issue_date: string;
    bs_issue_date: string;
    fiscal_year: string;
    party_name: string;
    party_pan: string;
    party_address: string;
    section: string;
    amount_paid: string;
    tax_deducted: string;
    is_downloaded: boolean;
    downloaded_at: string | null;
}

const mockCertificates: TDSCertificate[] = [
    { id: 1, certificate_number: 'CERT-2081-00001', issue_date: '2024-05-07', bs_issue_date: '2081-01-24', fiscal_year: '2081/82', party_name: 'Tech Supplies Pvt Ltd', party_pan: '302145678', party_address: 'Kathmandu, Nepal', section: 'Section 88', amount_paid: '720000.00', tax_deducted: '10800.00', is_downloaded: true, downloaded_at: '2024-05-08T10:00:00Z' },
    { id: 2, certificate_number: 'CERT-2081-00002', issue_date: '2024-05-07', bs_issue_date: '2081-01-24', fiscal_year: '2081/82', party_name: 'Ramesh Kumar Sharma', party_pan: '301234567', party_address: 'Lalitpur, Nepal', section: 'Section 92', amount_paid: '85000.00', tax_deducted: '8500.00', is_downloaded: true, downloaded_at: '2024-05-08T11:00:00Z' },
    { id: 3, certificate_number: 'CERT-2081-00003', issue_date: '2024-05-10', bs_issue_date: '2081-01-27', fiscal_year: '2081/82', party_name: 'Apex Consulting Pvt Ltd', party_pan: '302999888', party_address: 'Kathmandu, Nepal', section: 'Section 93', amount_paid: '50000.00', tax_deducted: '7500.00', is_downloaded: false, downloaded_at: null },
    { id: 4, certificate_number: 'CERT-2081-00004', issue_date: '2024-05-10', bs_issue_date: '2081-01-27', fiscal_year: '2081/82', party_name: 'Shree Properties', party_pan: '300876543', party_address: 'Bhaktapur, Nepal', section: 'Section 91', amount_paid: '35000.00', tax_deducted: '3500.00', is_downloaded: false, downloaded_at: null },
    { id: 5, certificate_number: 'CERT-2081-00005', issue_date: '2024-05-10', bs_issue_date: '2081-01-27', fiscal_year: '2081/82', party_name: 'Network Solutions Nepal', party_pan: '302111222', party_address: 'Kathmandu, Nepal', section: 'Section 88', amount_paid: '150000.00', tax_deducted: '2250.00', is_downloaded: false, downloaded_at: null },
];

const fmt = (v: string) => `Rs ${parseFloat(v).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

export default function TaxCertificatesPage() {
    const [certificates, setCertificates] = useState<TDSCertificate[]>(mockCertificates);
    const [selected, setSelected] = useState<TDSCertificate | null>(null);

    const handleDownload = (cert: TDSCertificate) => {
        setCertificates(prev => prev.map(c =>
            c.id === cert.id ? { ...c, is_downloaded: true, downloaded_at: new Date().toISOString() } : c
        ));
        setSelected(prev => prev ? { ...prev, is_downloaded: true, downloaded_at: new Date().toISOString() } : null);
        // In real app: trigger PDF download via API
        alert(`Certificate ${cert.certificate_number} downloaded (PDF generation would happen here).`);
    };

    const downloaded = certificates.filter(c => c.is_downloaded).length;
    const totalTaxDeducted = certificates.reduce((s, c) => s + parseFloat(c.tax_deducted), 0);

    const columns = [
        {
            key: 'certificate_number',
            header: 'Certificate #',
            render: (c: TDSCertificate) => (
                <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-amber-500" />
                    <button className="font-mono font-medium text-primary hover:underline text-sm" onClick={() => setSelected(c)}>
                        {c.certificate_number}
                    </button>
                </div>
            ),
        },
        {
            key: 'issue_date',
            header: 'Issue Date',
            render: (c: TDSCertificate) => (
                <div>
                    <p className="text-sm">{c.issue_date}</p>
                    <p className="text-xs text-muted-foreground">{c.bs_issue_date}</p>
                </div>
            ),
        },
        {
            key: 'party',
            header: 'Party (Deductee)',
            render: (c: TDSCertificate) => (
                <div>
                    <p className="font-medium text-sm">{c.party_name}</p>
                    <p className="text-xs text-muted-foreground font-mono">PAN: {c.party_pan}</p>
                </div>
            ),
        },
        {
            key: 'section',
            header: 'Section',
            render: (c: TDSCertificate) => (
                <Badge className="bg-purple-100 text-purple-700 text-xs">{c.section}</Badge>
            ),
        },
        {
            key: 'fiscal_year',
            header: 'FY',
            render: (c: TDSCertificate) => <span className="text-sm font-mono">{c.fiscal_year}</span>,
        },
        {
            key: 'amount_paid',
            header: 'Amount Paid',
            render: (c: TDSCertificate) => <span className="font-mono text-sm">{fmt(c.amount_paid)}</span>,
        },
        {
            key: 'tax_deducted',
            header: 'TDS',
            render: (c: TDSCertificate) => (
                <span className="font-mono font-semibold text-sm text-red-600">{fmt(c.tax_deducted)}</span>
            ),
        },
        {
            key: 'status',
            header: 'Status',
            render: (c: TDSCertificate) => c.is_downloaded
                ? <Badge className="bg-green-100 text-green-700 text-xs flex items-center gap-1 w-fit"><CheckCircle className="h-3 w-3" /> Issued</Badge>
                : <Badge className="bg-amber-100 text-amber-700 text-xs">Pending</Badge>,
        },
        {
            key: 'actions',
            header: 'Actions',
            render: (c: TDSCertificate) => (
                <div className="flex gap-1">
                    <Button size="sm" variant="ghost" onClick={() => setSelected(c)}><Eye className="h-4 w-4" /></Button>
                    <Button size="sm" variant="outline" onClick={() => handleDownload(c)}>
                        <Download className="h-3 w-3 mr-1" /> PDF
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <AppLayout>
            <PageHeader
                title="TDS Certificates"
                description="Form 2076 — TDS certificates issued to deductees"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-amber-50 rounded-lg"><Award className="h-5 w-5 text-amber-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Total Certificates</p><p className="text-xl font-bold">{certificates.length}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-green-50 rounded-lg"><CheckCircle className="h-5 w-5 text-green-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Issued</p><p className="text-xl font-bold text-green-600">{downloaded}</p></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-5 flex items-center gap-3">
                        <div className="p-2 bg-red-50 rounded-lg"><Award className="h-5 w-5 text-red-600" /></div>
                        <div><p className="text-xs text-muted-foreground">Total TDS Covered</p><p className="text-xl font-bold">{fmt(totalTaxDeducted.toFixed(2))}</p></div>
                    </CardContent>
                </Card>
            </div>

            <DataTable columns={columns} data={certificates} />

            {/* Preview Dialog */}
            <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Award className="h-5 w-5 text-amber-500" />
                            TDS Certificate — {selected?.certificate_number}
                        </DialogTitle>
                    </DialogHeader>
                    {selected && (
                        <div className="space-y-4">
                            {/* Certificate Preview */}
                            <div className="border-2 border-border rounded-lg p-6 space-y-4 bg-white text-gray-900">
                                <div className="text-center border-b pb-3">
                                    <h2 className="text-lg font-bold">TDS Certificate</h2>
                                    <p className="text-sm text-gray-500">Form No. 2076 | Nepal Income Tax Act</p>
                                    <p className="text-sm font-medium mt-1">Fiscal Year: {selected.fiscal_year}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">Certificate No.</p>
                                        <p className="font-mono font-bold">{selected.certificate_number}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">Issue Date</p>
                                        <p className="font-medium">{selected.issue_date} ({selected.bs_issue_date})</p>
                                    </div>
                                </div>

                                <div className="bg-gray-50 rounded p-3 text-sm">
                                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Deductee (Party)</p>
                                    <p className="font-bold">{selected.party_name}</p>
                                    <p className="font-mono text-xs">PAN: {selected.party_pan}</p>
                                    <p className="text-xs text-gray-500">{selected.party_address}</p>
                                </div>

                                <table className="w-full text-sm border border-gray-200 rounded overflow-hidden">
                                    <tbody>
                                    <tr className="border-b border-gray-200"><td className="px-3 py-2 bg-gray-50 font-medium">Section</td><td className="px-3 py-2">{selected.section}</td></tr>
                                    <tr className="border-b border-gray-200"><td className="px-3 py-2 bg-gray-50 font-medium">Amount Paid</td><td className="px-3 py-2 font-mono">{fmt(selected.amount_paid)}</td></tr>
                                    <tr className="bg-red-50"><td className="px-3 py-2 font-bold">Tax Deducted</td><td className="px-3 py-2 font-mono font-bold text-red-700">{fmt(selected.tax_deducted)}</td></tr>
                                    </tbody>
                                </table>

                                <p className="text-xs text-gray-400 text-center">
                                    This certificate is issued under the Nepal Income Tax Act, 2058.<br />
                                    Generated by Hisabkitab Accounting System.
                                </p>
                            </div>

                            <div className="flex justify-end gap-2">
                                <Button variant="outline" size="sm">
                                    <Printer className="h-4 w-4 mr-2" /> Print
                                </Button>
                                <Button size="sm" onClick={() => handleDownload(selected)}>
                                    <Download className="h-4 w-4 mr-2" /> Download PDF
                                </Button>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}