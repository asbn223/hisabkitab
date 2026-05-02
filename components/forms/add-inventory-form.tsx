'use client';

import { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { InventoryItem } from '@/lib/types';

interface AddInventoryFormProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (item: Partial<InventoryItem>) => void;
}

const categories = ['Electronics', 'Furniture', 'Office Supplies', 'Hardware', 'Raw Materials'];
const units = ['Pcs', 'Kg', 'Ltr', 'Mtr', 'Box', 'Set', 'Dozen'];
const valuationMethods = [
    { value: 'fifo', label: 'FIFO (First In, First Out)' },
    { value: 'lifo', label: 'LIFO (Last In, First Out)' },
    { value: 'weighted_avg', label: 'Weighted Average' },
];

export function AddInventoryForm({ open, onOpenChange, onSubmit }: AddInventoryFormProps) {
    const [formData, setFormData] = useState({
        code: '',
        name: '',
        name_nepali: '',
        description: '',
        category: '',
        brand: '',
        unit: 'Pcs',
        barcode: '',
        purchase_price: '',
        selling_price: '',
        min_selling_price: '',
        vat_rate: '13',
        stock_quantity: '0',
        reorder_level: '10',
        valuation_method: 'fifo',
        warehouse_location: '',
        bin_location: '',
        track_inventory: true,
        is_active: true,
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.code.trim()) newErrors.code = 'SKU/Code is required';
        if (!formData.name.trim()) newErrors.name = 'Item name is required';
        if (!formData.purchase_price) newErrors.purchase_price = 'Purchase price is required';
        if (!formData.selling_price) newErrors.selling_price = 'Selling price is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData as Partial<InventoryItem>);
            resetForm();
            onOpenChange(false);
        }
    };

    const resetForm = () => {
        setFormData({
            code: '',
            name: '',
            name_nepali: '',
            description: '',
            category: '',
            brand: '',
            unit: 'Pcs',
            barcode: '',
            purchase_price: '',
            selling_price: '',
            min_selling_price: '',
            vat_rate: '13',
            stock_quantity: '0',
            reorder_level: '10',
            valuation_method: 'fifo',
            warehouse_location: '',
            bin_location: '',
            track_inventory: true,
            is_active: true,
        });
        setErrors({});
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Add New Item</DialogTitle>
                    <DialogDescription>
                        Add a new product or inventory item
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit}>
                    <Tabs defaultValue="basic" className="space-y-4">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="basic">Basic Info</TabsTrigger>
                            <TabsTrigger value="pricing">Pricing</TabsTrigger>
                            <TabsTrigger value="inventory">Inventory</TabsTrigger>
                        </TabsList>

                        <TabsContent value="basic" className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="code">SKU / Code *</Label>
                                    <Input
                                        id="code"
                                        placeholder="e.g., ITEM-001"
                                        value={formData.code}
                                        onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                                        className={errors.code ? 'border-red-500' : ''}
                                    />
                                    {errors.code && <p className="text-xs text-red-500">{errors.code}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="barcode">Barcode</Label>
                                    <Input
                                        id="barcode"
                                        placeholder="Scan or enter barcode"
                                        value={formData.barcode}
                                        onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="name">Item Name *</Label>
                                <Input
                                    id="name"
                                    placeholder="Enter item name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className={errors.name ? 'border-red-500' : ''}
                                />
                                {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="name_nepali">Item Name (Nepali)</Label>
                                <Input
                                    id="name_nepali"
                                    placeholder="नेपाली नाम"
                                    value={formData.name_nepali}
                                    onChange={(e) => setFormData({ ...formData, name_nepali: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="category">Category</Label>
                                    <Select
                                        value={formData.category}
                                        onValueChange={(v) => setFormData({ ...formData, category: v })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((cat) => (
                                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="brand">Brand</Label>
                                    <Input
                                        id="brand"
                                        placeholder="Brand name"
                                        value={formData.brand}
                                        onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="unit">Unit</Label>
                                    <Select
                                        value={formData.unit}
                                        onValueChange={(v) => setFormData({ ...formData, unit: v })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {units.map((unit) => (
                                                <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    placeholder="Item description"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    rows={2}
                                />
                            </div>
                        </TabsContent>

                        <TabsContent value="pricing" className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="purchase_price">Purchase Price (Rs) *</Label>
                                    <Input
                                        id="purchase_price"
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={formData.purchase_price}
                                        onChange={(e) => setFormData({ ...formData, purchase_price: e.target.value })}
                                        className={errors.purchase_price ? 'border-red-500' : ''}
                                    />
                                    {errors.purchase_price && <p className="text-xs text-red-500">{errors.purchase_price}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="selling_price">Selling Price (Rs) *</Label>
                                    <Input
                                        id="selling_price"
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={formData.selling_price}
                                        onChange={(e) => setFormData({ ...formData, selling_price: e.target.value })}
                                        className={errors.selling_price ? 'border-red-500' : ''}
                                    />
                                    {errors.selling_price && <p className="text-xs text-red-500">{errors.selling_price}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="min_selling_price">Minimum Selling Price (Rs)</Label>
                                    <Input
                                        id="min_selling_price"
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={formData.min_selling_price}
                                        onChange={(e) => setFormData({ ...formData, min_selling_price: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="vat_rate">VAT Rate (%)</Label>
                                    <Select
                                        value={formData.vat_rate}
                                        onValueChange={(v) => setFormData({ ...formData, vat_rate: v })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="13">13% (Standard)</SelectItem>
                                            <SelectItem value="0">0% (Zero Rated)</SelectItem>
                                            <SelectItem value="exempt">Exempt</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {formData.purchase_price && formData.selling_price && (
                                <div className="rounded-lg bg-secondary/50 p-4">
                                    <p className="text-sm text-muted-foreground">Profit Margin</p>
                                    <p className="text-xl font-bold text-green-600">
                                        {(((parseFloat(formData.selling_price) - parseFloat(formData.purchase_price)) / parseFloat(formData.purchase_price)) * 100).toFixed(1)}%
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Rs {(parseFloat(formData.selling_price) - parseFloat(formData.purchase_price)).toFixed(2)} per unit
                                    </p>
                                </div>
                            )}
                        </TabsContent>

                        <TabsContent value="inventory" className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="stock_quantity">Opening Stock</Label>
                                    <Input
                                        id="stock_quantity"
                                        type="number"
                                        min="0"
                                        placeholder="0"
                                        value={formData.stock_quantity}
                                        onChange={(e) => setFormData({ ...formData, stock_quantity: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="reorder_level">Reorder Level</Label>
                                    <Input
                                        id="reorder_level"
                                        type="number"
                                        min="0"
                                        placeholder="10"
                                        value={formData.reorder_level}
                                        onChange={(e) => setFormData({ ...formData, reorder_level: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="valuation_method">Valuation Method</Label>
                                <Select
                                    value={formData.valuation_method}
                                    onValueChange={(v) => setFormData({ ...formData, valuation_method: v })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {valuationMethods.map((method) => (
                                            <SelectItem key={method.value} value={method.value}>
                                                {method.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="warehouse_location">Warehouse Location</Label>
                                    <Input
                                        id="warehouse_location"
                                        placeholder="e.g., Main Warehouse"
                                        value={formData.warehouse_location}
                                        onChange={(e) => setFormData({ ...formData, warehouse_location: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="bin_location">Bin / Shelf Location</Label>
                                    <Input
                                        id="bin_location"
                                        placeholder="e.g., A-01-03"
                                        value={formData.bin_location}
                                        onChange={(e) => setFormData({ ...formData, bin_location: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-6 pt-2">
                                <div className="flex items-center gap-2">
                                    <Switch
                                        id="track_inventory"
                                        checked={formData.track_inventory}
                                        onCheckedChange={(v) => setFormData({ ...formData, track_inventory: v })}
                                    />
                                    <Label htmlFor="track_inventory">Track Inventory</Label>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Switch
                                        id="is_active"
                                        checked={formData.is_active}
                                        onCheckedChange={(v) => setFormData({ ...formData, is_active: v })}
                                    />
                                    <Label htmlFor="is_active">Active</Label>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>

                    <DialogFooter className="mt-6">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit">Create Item</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}