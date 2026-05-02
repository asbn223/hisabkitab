'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    ShieldCheck,
    Save,
    Building2,
    Percent,
    Calendar,
    CheckCircle2,
    AlertTriangle,
} from 'lucide-react';

// ----- Types -----

interface TaxConfig {
    is_vat_registered: boolean;
    vat_registration_date: string;
    default_vat_rate: string;
    vat_filing_frequency: 'monthly' | 'quarterly';
    pan_number: string;
    tds_filing_frequency: 'monthly' | 'quarterly';
    vat_output_account_code: string;
    vat_input_account_code: string;
    tds_payable_account_code: string;
}

// ----- Mock Data -----

const INITIAL_CONFIG: TaxConfig = {
    is_vat_registered: true,
    vat_registration_date: '2020-04-01',
    default_vat_rate: '13.00',
    vat_filing_frequency: 'monthly',
    pan_number: '123456789',
    tds_filing_frequency: 'monthly',
    vat_output_account_code: '2200',
    vat_input_account_code: '1400',
    tds_payable_account_code: '2210',
};

const MOCK_ACCOUNTS = [
    { code: '1400', name: '1400 - VAT Input' },
    { code: '2200', name: '2200 - VAT Output' },
    { code: '2210', name: '2210 - TDS Payable' },
    { code: '1000', name: '1000 - Cash' },
];

// ----- Main Page -----

export default function TaxConfigPage() {
    const [config, setConfig] = useState<TaxConfig>(INITIAL_CONFIG);
    const [saved, setSaved] = useState(false);

    const set = <K extends keyof TaxConfig>(key: K, value: TaxConfig[K]) => {
        setConfig((prev) => ({ ...prev, [key]: value }));
        setSaved(false);
    };

    const handleSave = () => {
        // In real app: PATCH /api/tax/config/1/
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <AppLayout>
            <div className="space-y-6 max-w-3xl">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Tax Configuration</h1>
                        <p className="text-muted-foreground">
                            Configure VAT and TDS settings for Nepal IRD compliance
                        </p>
                    </div>
                    <Button className="gap-2" onClick={handleSave}>
                        {saved ? (
                            <>
                                <CheckCircle2 className="h-4 w-4" />
                                Saved
                            </>
                        ) : (
                            <>
                                <Save className="h-4 w-4" />
                                Save Changes
                            </>
                        )}
                    </Button>
                </div>

                {/* VAT Registration */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="h-5 w-5 text-primary" />
                            <CardTitle className="text-base">VAT Registration</CardTitle>
                        </div>
                        <CardDescription>
                            VAT registration details as per Nepal Revenue Department
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label className="text-sm font-medium">VAT Registered</Label>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                    Enable VAT features including invoice VAT calculation and IRD reporting
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Switch
                                    checked={config.is_vat_registered}
                                    onCheckedChange={(v) => set('is_vat_registered', v)}
                                />
                                <Badge variant={config.is_vat_registered ? 'default' : 'secondary'}>
                                    {config.is_vat_registered ? 'Registered' : 'Not Registered'}
                                </Badge>
                            </div>
                        </div>

                        {config.is_vat_registered && (
                            <>
                                <Separator />
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <Label>VAT Registration Date</Label>
                                        <Input
                                            type="date"
                                            value={config.vat_registration_date}
                                            onChange={(e) => set('vat_registration_date', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label>Default VAT Rate (%)</Label>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                value={config.default_vat_rate}
                                                onChange={(e) => set('default_vat_rate', e.target.value)}
                                                className="pr-8"
                                            />
                                            <Percent className="absolute right-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                        </div>
                                        <p className="text-xs text-muted-foreground">Standard Nepal VAT is 13%</p>
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label>VAT Filing Frequency</Label>
                                        <Select
                                            value={config.vat_filing_frequency}
                                            onValueChange={(v) => set('vat_filing_frequency', v as 'monthly' | 'quarterly')}
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="monthly">Monthly</SelectItem>
                                                <SelectItem value="quarterly">Quarterly</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </>
                        )}
                    </CardContent>
                </Card>

                {/* TDS Settings */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Building2 className="h-5 w-5 text-primary" />
                            <CardTitle className="text-base">TDS Settings</CardTitle>
                        </div>
                        <CardDescription>
                            Tax Deducted at Source as per Nepal Income Tax Act
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label>PAN Number</Label>
                                <Input
                                    placeholder="9-digit PAN"
                                    value={config.pan_number}
                                    onChange={(e) => set('pan_number', e.target.value)}
                                    maxLength={9}
                                />
                                <p className="text-xs text-muted-foreground">
                                    Permanent Account Number for tax purposes
                                </p>
                            </div>
                            <div className="space-y-1.5">
                                <Label>TDS Filing Frequency</Label>
                                <Select
                                    value={config.tds_filing_frequency}
                                    onValueChange={(v) => set('tds_filing_frequency', v as 'monthly' | 'quarterly')}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="monthly">Monthly</SelectItem>
                                        <SelectItem value="quarterly">Quarterly</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Accounting Links */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-primary" />
                            <CardTitle className="text-base">Tax Accounting Accounts</CardTitle>
                        </div>
                        <CardDescription>
                            Link tax accounts to your chart of accounts for automatic journal entries
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 gap-4">
                            <div className="space-y-1.5">
                                <Label>VAT Output Account</Label>
                                <Select
                                    value={config.vat_output_account_code}
                                    onValueChange={(v) => set('vat_output_account_code', v)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {MOCK_ACCOUNTS.map((a) => (
                                            <SelectItem key={a.code} value={a.code}>{a.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <p className="text-xs text-muted-foreground">VAT collected on sales (liability)</p>
                            </div>

                            <div className="space-y-1.5">
                                <Label>VAT Input Account</Label>
                                <Select
                                    value={config.vat_input_account_code}
                                    onValueChange={(v) => set('vat_input_account_code', v)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {MOCK_ACCOUNTS.map((a) => (
                                            <SelectItem key={a.code} value={a.code}>{a.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <p className="text-xs text-muted-foreground">VAT paid on purchases (asset/recoverable)</p>
                            </div>

                            <div className="space-y-1.5">
                                <Label>TDS Payable Account</Label>
                                <Select
                                    value={config.tds_payable_account_code}
                                    onValueChange={(v) => set('tds_payable_account_code', v)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {MOCK_ACCOUNTS.map((a) => (
                                            <SelectItem key={a.code} value={a.code}>{a.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <p className="text-xs text-muted-foreground">TDS deducted and payable to IRD</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Compliance Notice */}
                <Card className="border-amber-200 bg-amber-50">
                    <CardContent className="pt-4 pb-4">
                        <div className="flex gap-3">
                            <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                            <div className="text-sm">
                                <p className="font-medium text-amber-900">Nepal IRD Compliance</p>
                                <p className="text-amber-800 mt-1">
                                    VAT returns (Form 200) must be filed by the 25th of the following month.
                                    TDS must be deposited within 25 days of the end of the month of deduction.
                                    Ensure your accounts are reconciled before generating returns.
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}