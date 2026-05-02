"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Plus, Pencil, Trash2, Percent, FileText, Calculator } from "lucide-react";
import {TaxRate, TaxType} from "@/lib/types";
import {mockTaxRates, TAX_TYPE_LABELS} from "@/lib/mock-data";

// ============================================
// COMPONENT
// ============================================

export default function TaxSettingsPage() {
    const [taxRates, setTaxRates] = useState<TaxRate[]>(mockTaxRates);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingTax, setEditingTax] = useState<TaxRate | null>(null);

    const handleAddTax = () => {
        setEditingTax(null);
        setDialogOpen(true);
    };

    const handleEditTax = (tax: TaxRate) => {
        setEditingTax(tax);
        setDialogOpen(true);
    };

    const handleDeleteTax = (id: number) => {  // Changed to number to match interface
        setTaxRates(taxRates.filter((t) => t.id !== id));
    };

    const handleToggleActive = (id: number) => {  // Changed to number
        setTaxRates(
            taxRates.map((t) => (t.id === id ? { ...t, is_active: !t.is_active } : t))
        );
    };

    const handleSaveTax = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        const taxType = formData.get("tax_type") as TaxType;

        const newTax: TaxRate = {
            id: editingTax?.id || Date.now(), // Better temp ID than -1
            name: formData.get("name") as string,
            tax_type: taxType,
            rate: formData.get("rate") as string,
            is_active: true,
            is_default: false,
            description: (formData.get("description") as string) || undefined,
            // Only include section_code for TDS types
            ...(taxType.startsWith('tds') && {
                section_code: (formData.get("section_code") as string) || undefined,
                threshold_amount: (formData.get("threshold_amount") as string) || undefined,
            }),
        };

        if (editingTax) {
            setTaxRates(taxRates.map((t) => (t.id === editingTax.id ? newTax : t)));
        } else {
            setTaxRates([...taxRates, newTax]);
        }
        setDialogOpen(false);
    };

    const getTaxTypeColor = (taxType: TaxType) => {
        switch (taxType) {
            case "vat":
                return "bg-blue-500/10 text-blue-600 border-blue-500/20";
            case "excise":
                return "bg-amber-500/10 text-amber-600 border-amber-500/20";
            case "customs":
                return "bg-purple-500/10 text-purple-600 border-purple-500/20";
            case "tds_salary":
                return "bg-green-500/10 text-green-600 border-green-500/20";
            case "tds_other":
                return "bg-orange-500/10 text-orange-600 border-orange-500/20";
            case "income_tax":
                return "bg-red-500/10 text-red-600 border-red-500/20";
            default:
                return "bg-muted text-muted-foreground";
        }
    };

    const activeTaxes = taxRates.filter((t) => t.is_active);

    // Only sum VAT rates (matches backend VATReturn logic)
    const totalVatRate = taxRates
        .filter((t) => t.tax_type === 'vat' && t.is_active)
        .reduce((sum, t) => sum + parseFloat(t.rate || "0"), 0);

    // Check if VAT is registered (matches TaxConfig.is_vat_registered concept)
    const isVatRegistered = taxRates.some(t => t.tax_type === 'vat' && t.is_active);

    return (
        <AppLayout>
            <div className="flex flex-col gap-6">
                <PageHeader
                    title="Tax Settings"
                    description="Configure tax rates for VAT, TDS, excise, and customs as per Nepal IRD regulations"
                    children={
                        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                            <DialogTrigger asChild>
                                <Button onClick={handleAddTax}>
                                    <Plus className="mr-2 h-4 w-4" />
                                    Add Tax Rate
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-lg">
                                <form onSubmit={handleSaveTax}>
                                    <DialogHeader>
                                        <DialogTitle>
                                            {editingTax ? "Edit Tax Rate" : "Add Tax Rate"}
                                        </DialogTitle>
                                        <DialogDescription>
                                            Configure tax rate details as per Nepal IRD guidelines
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="name">Tax Name</Label>
                                            <Input
                                                id="name"
                                                name="name"
                                                placeholder="e.g., VAT 13%"
                                                defaultValue={editingTax?.name}
                                                required
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="grid gap-2">
                                                <Label htmlFor="rate">Rate (%)</Label>
                                                <Input
                                                    id="rate"
                                                    name="rate"
                                                    type="number"
                                                    step="0.01"
                                                    placeholder="13.00"
                                                    defaultValue={editingTax?.rate}
                                                    required
                                                />
                                            </div>
                                            <div className="grid gap-2">
                                                <Label htmlFor="tax_type">Tax Type</Label>
                                                <Select
                                                    name="tax_type"
                                                    defaultValue={editingTax?.tax_type || "vat"}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select type" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="vat">VAT</SelectItem>
                                                        <SelectItem value="excise">Excise Duty</SelectItem>
                                                        <SelectItem value="customs">Customs Duty</SelectItem>
                                                        <SelectItem value="tds_salary">TDS - Salary</SelectItem>
                                                        <SelectItem value="tds_other">TDS - Other</SelectItem>
                                                        <SelectItem value="income_tax">Income Tax</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </div>

                                        {/* Conditional TDS Section Code */}
                                        {(editingTax?.tax_type?.startsWith('tds') || false) && (
                                            <div className="grid gap-2">
                                                <Label htmlFor="section_code">TDS Section Code</Label>
                                                <Select
                                                    name="section_code"
                                                    defaultValue={editingTax?.section_code || "88"}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select section" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="88">Section 88 - Contract</SelectItem>
                                                        <SelectItem value="89">Section 89 - Service</SelectItem>
                                                        <SelectItem value="90">Section 90 - Interest/Dividend</SelectItem>
                                                        <SelectItem value="91">Section 91 - Rent</SelectItem>
                                                        <SelectItem value="92">Section 92 - Salary</SelectItem>
                                                        <SelectItem value="93">Section 93 - Consultation</SelectItem>
                                                        <SelectItem value="94">Section 94 - Commission</SelectItem>
                                                        <SelectItem value="95">Section 95 - Royalty</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        )}

                                        <div className="grid gap-2">
                                            <Label htmlFor="description">Description</Label>
                                            <Input
                                                id="description"
                                                name="description"
                                                placeholder="Tax description..."
                                                defaultValue={editingTax?.description}
                                            />
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => setDialogOpen(false)}
                                        >
                                            Cancel
                                        </Button>
                                        <Button type="submit">
                                            {editingTax ? "Update" : "Add"} Tax Rate
                                        </Button>
                                    </DialogFooter>
                                </form>
                            </DialogContent>
                        </Dialog>
                    }
                />

                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Active Taxes</CardTitle>
                            <Percent className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{activeTaxes.length}</div>
                            <p className="text-xs text-muted-foreground">
                                of {taxRates.length} total
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Standard VAT</CardTitle>
                            <Calculator className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{totalVatRate.toFixed(2)}%</div>
                            <p className="text-xs text-muted-foreground">
                                {isVatRegistered ? "Registered" : "Not registered"}
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">VAT Returns</CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">Monthly</div>
                            <p className="text-xs text-muted-foreground">Filing frequency</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Next Filing</CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">25 Baisakh</div>
                            <p className="text-xs text-muted-foreground">2081 BS</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Tax Rates Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {taxRates.map((tax) => (
                        <Card
                            key={tax.id}
                            className={!tax.is_active ? "opacity-60" : undefined}
                        >
                            <CardHeader className="flex flex-row items-start justify-between pb-2">
                                <div className="space-y-1">
                                    <CardTitle className="text-lg">{tax.name}</CardTitle>
                                    <CardDescription>{tax.description}</CardDescription>
                                    {tax.section_code && (
                                        <Badge variant="secondary" className="text-xs">
                                            Section {tax.section_code}
                                        </Badge>
                                    )}
                                </div>
                                <Badge variant="outline" className={getTaxTypeColor(tax.tax_type)}>
                                    {TAX_TYPE_LABELS[tax.tax_type]}
                                </Badge>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center justify-between">
                                    <div className="text-3xl font-bold text-primary">
                                        {parseFloat(tax.rate).toFixed(2)}%
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Switch
                                            checked={tax.is_active}
                                            onCheckedChange={() => handleToggleActive(tax.id)}
                                        />
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => handleEditTax(tax)}
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-destructive"
                                            onClick={() => handleDeleteTax(tax.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* IRD Compliance Info */}
                <Card>
                    <CardHeader>
                        <CardTitle>Nepal IRD Tax Compliance</CardTitle>
                        <CardDescription>
                            Important tax regulations and filing requirements
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <h4 className="font-semibold">VAT Registration</h4>
                                <p className="text-sm text-muted-foreground">
                                    Businesses with annual turnover exceeding NPR 50 lakhs must
                                    register for VAT. The standard VAT rate in Nepal is 13%.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold">Filing Deadlines</h4>
                                <p className="text-sm text-muted-foreground">
                                    VAT returns must be filed by the 25th of each month (Nepali
                                    calendar). Annual returns are due by the end of Poush.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold">PAN Requirements</h4>
                                <p className="text-sm text-muted-foreground">
                                    A valid Permanent Account Number (PAN) is required for all tax
                                    transactions. Ensure PAN is displayed on all invoices.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold">E-Billing</h4>
                                <p className="text-sm text-muted-foreground">
                                    Nepal IRD requires electronic billing for VAT-registered
                                    businesses. Hisabkitab supports IRD e-billing integration.
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}