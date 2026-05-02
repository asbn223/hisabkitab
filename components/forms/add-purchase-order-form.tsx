'use client';

import { useState, useMemo } from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import { mockSuppliers, mockInventoryItems } from '@/lib/mock-data';
import { Plus, Trash2 } from 'lucide-react';

interface POItem {
    id: string;
    item_id: string;
    quantity: string;
    unit_price: string;
    discount_percent: string;
    vat_rate: string;
}

interface AddPurchaseOrderFormProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: {
        supplier_id: string;
        date: string;
        expected_date: string;
        items: POItem[];
        notes: string;
        discount_percent: string;
    }) => void;
}

export function AddPurchaseOrderForm({ open, onOpenChange, onSubmit }: AddPurchaseOrderFormProps) {
    const [formData, setFormData] = useState({
        supplier_id: '',
        date: new Date().toISOString().split('T')[0],
        expected_date: '',
        notes: '',
        discount_percent: '0',
    });

    const [items, setItems] = useState<POItem[]>([
        { id: '1', item_id: '', quantity: '1', unit_price: '', discount_percent: '0', vat_rate: '13' },
    ]);

    const [errors, setErrors] = useState<Record<string, string>>({});

    const addItem = () => {
        setItems([
            ...items,
            { id: Date.now().toString(), item_id: '', quantity: '1', unit_price: '', discount_percent: '0', vat_rate: '13' },
        ]);
    };

    const removeItem = (id: string) => {
        if (items.length > 1) {
            setItems(items.filter((i) => i.id !== id));
        }
    };

    const updateItem = (id: string, field: keyof POItem, value: string) => {
        setItems(
            items.map((item) => {
                if (item.id === id) {
                    // If selecting an item, auto-fill purchase price and VAT
                    if (field === 'item_id') {
                        const product = mockInventoryItems.find((p) => p.id.toString() === value);
                        if (product) {
                            return {
                                ...item,
                                item_id: value,
                                unit_price: product.purchase_price,
                                vat_rate: product.vat_rate,
                            };
                        }
                    }
                    return { ...item, [field]: value };
                }
                return item;
            })
        );
    };

    const calculations = useMemo(() => {
        let subtotal = 0;
        let totalVat = 0;
        let itemDiscounts = 0;

        items.forEach((item) => {
            const qty = parseFloat(item.quantity) || 0;
            const price = parseFloat(item.unit_price) || 0;
            const discountPercent = parseFloat(item.discount_percent) || 0;
            const vatRate = parseFloat(item.vat_rate) || 0;

            const lineTotal = qty * price;
            const lineDiscount = lineTotal * (discountPercent / 100);
            const taxableAmount = lineTotal - lineDiscount;
            const lineVat = taxableAmount * (vatRate / 100);

            subtotal += lineTotal;
            itemDiscounts += lineDiscount;
            totalVat += lineVat;
        });

        const poDiscount = subtotal * (parseFloat(formData.discount_percent) || 0) / 100;
        const totalDiscount = itemDiscounts + poDiscount;
        const grandTotal = subtotal - totalDiscount + totalVat;

        return { subtotal, itemDiscounts, poDiscount, totalDiscount, totalVat, grandTotal };
    }, [items, formData.discount_percent]);

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.supplier_id) newErrors.supplier_id = 'Please select a supplier';
        if (!formData.date) newErrors.date = 'Date is required';

        const hasEmptyItem = items.some((i) => !i.item_id);
        if (hasEmptyItem) newErrors.items = 'All items must be selected';

        const hasNoQty = items.some((i) => !i.quantity || parseFloat(i.quantity) <= 0);
        if (hasNoQty) newErrors.quantity = 'All items must have valid quantity';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onSubmit({
                ...formData,
                items,
            });
            resetForm();
            onOpenChange(false);
        }
    };

    const resetForm = () => {
        setFormData({
            supplier_id: '',
            date: new Date().toISOString().split('T')[0],
            expected_date: '',
            notes: '',
            discount_percent: '0',
        });
        setItems([
            { id: '1', item_id: '', quantity: '1', unit_price: '', discount_percent: '0', vat_rate: '13' },
        ]);
        setErrors({});
    };

    const formatCurrency = (amount: number) => {
        return `Rs ${amount.toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Create Purchase Order</DialogTitle>
                    <DialogDescription>
                        Create a new purchase order for a supplier
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-4 gap-4">
                        <div className="col-span-2 space-y-2">
                            <Label htmlFor="supplier">Supplier *</Label>
                            <Select
                                value={formData.supplier_id}
                                onValueChange={(v) => setFormData({ ...formData, supplier_id: v })}
                            >
                                <SelectTrigger className={errors.supplier_id ? 'border-red-500' : ''}>
                                    <SelectValue placeholder="Select supplier" />
                                </SelectTrigger>
                                <SelectContent>
                                    {mockSuppliers.map((supplier) => (
                                        <SelectItem key={supplier.id} value={supplier.id.toString()}>
                                            {supplier.code} - {supplier.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.supplier_id && <p className="text-xs text-red-500">{errors.supplier_id}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="date">Order Date *</Label>
                            <Input
                                id="date"
                                type="date"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                className={errors.date ? 'border-red-500' : ''}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="expected_date">Expected Delivery</Label>
                            <Input
                                id="expected_date"
                                type="date"
                                value={formData.expected_date}
                                onChange={(e) => setFormData({ ...formData, expected_date: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <Label>Order Items</Label>
                            <Button type="button" variant="outline" size="sm" onClick={addItem} className="gap-1">
                                <Plus className="h-4 w-4" />
                                Add Item
                            </Button>
                        </div>

                        <div className="rounded-lg border border-border">
                            <table className="w-full table-fixed">
                                <thead>
                                <tr className="border-b border-border bg-secondary/50">
                                    <th className="whitespace-nowrap px-3 py-2 text-left text-sm font-medium w-[35%]">Item</th>
                                    <th className="whitespace-nowrap px-3 py-2 text-right text-sm font-medium w-[10%]">Qty</th>
                                    <th className="whitespace-nowrap px-3 py-2 text-right text-sm font-medium w-[14%]">Rate</th>
                                    <th className="whitespace-nowrap px-3 py-2 text-right text-sm font-medium w-[10%]">Disc %</th>
                                    <th className="whitespace-nowrap px-3 py-2 text-right text-sm font-medium w-[10%]">VAT %</th>
                                    <th className="whitespace-nowrap px-3 py-2 text-right text-sm font-medium w-[16%]">Total</th>
                                    <th className="w-[5%]"></th>
                                </tr>
                                </thead>
                                <tbody>
                                {items.map((item) => {
                                    const qty = parseFloat(item.quantity) || 0;
                                    const price = parseFloat(item.unit_price) || 0;
                                    const discountPercent = parseFloat(item.discount_percent) || 0;
                                    const lineTotal = qty * price * (1 - discountPercent / 100);

                                    return (
                                        <tr key={item.id} className="border-b border-border last:border-0">
                                            <td className="px-3 py-2">
                                                <Select
                                                    value={item.item_id}
                                                    onValueChange={(v) => updateItem(item.id, 'item_id', v)}
                                                >
                                                    <SelectTrigger className="w-full">
                                                        <SelectValue placeholder="Select item" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {mockInventoryItems.map((product) => (
                                                            <SelectItem key={product.id} value={product.id.toString()}>
                                                                {product.code} - {product.name}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </td>
                                            <td className="px-3 py-2">
                                                <Input
                                                    type="number"
                                                    min="1"
                                                    value={item.quantity}
                                                    onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                                                    className="text-right font-mono"
                                                />
                                            </td>
                                            <td className="px-3 py-2">
                                                <Input
                                                    type="number"
                                                    step="0.01"
                                                    min="0"
                                                    value={item.unit_price}
                                                    onChange={(e) => updateItem(item.id, 'unit_price', e.target.value)}
                                                    className="text-right font-mono"
                                                />
                                            </td>
                                            <td className="px-3 py-2">
                                                <Input
                                                    type="number"
                                                    step="0.01"
                                                    min="0"
                                                    max="100"
                                                    value={item.discount_percent}
                                                    onChange={(e) => updateItem(item.id, 'discount_percent', e.target.value)}
                                                    className="text-right font-mono"
                                                />
                                            </td>
                                            <td className="px-3 py-2">
                                                <Select
                                                    value={item.vat_rate}
                                                    onValueChange={(v) => updateItem(item.id, 'vat_rate', v)}
                                                >
                                                    <SelectTrigger className="text-right font-mono">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="13">13%</SelectItem>
                                                        <SelectItem value="0">0%</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </td>
                                            <td className="px-3 py-2 text-right font-mono font-medium">
                                                {formatCurrency(lineTotal)}
                                            </td>
                                            <td className="px-2">
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-muted-foreground hover:text-red-500"
                                                    onClick={() => removeItem(item.id)}
                                                    disabled={items.length <= 1}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </td>
                                        </tr>
                                    );
                                })}
                                </tbody>
                            </table>
                        </div>
                        {errors.items && <p className="text-xs text-red-500">{errors.items}</p>}
                        {errors.quantity && <p className="text-xs text-red-500">{errors.quantity}</p>}
                    </div>

                    <div className="flex gap-6">
                        <div className="flex-1 space-y-2">
                            <Label htmlFor="notes">Notes</Label>
                            <Textarea
                                id="notes"
                                placeholder="Additional notes for the purchase order"
                                value={formData.notes}
                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                rows={3}
                            />
                        </div>

                        <div className="w-72 space-y-2 rounded-lg bg-secondary/50 p-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span className="font-mono">{formatCurrency(calculations.subtotal)}</span>
                            </div>
                            {calculations.itemDiscounts > 0 && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Item Discounts</span>
                                    <span className="font-mono text-red-600">-{formatCurrency(calculations.itemDiscounts)}</span>
                                </div>
                            )}
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">PO Discount</span>
                                <div className="flex items-center gap-2">
                                    <Input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        max="100"
                                        value={formData.discount_percent}
                                        onChange={(e) => setFormData({ ...formData, discount_percent: e.target.value })}
                                        className="h-8 w-16 text-right font-mono"
                                    />
                                    <span>%</span>
                                </div>
                            </div>
                            {calculations.poDiscount > 0 && (
                                <div className="flex justify-between text-sm">
                                    <span></span>
                                    <span className="font-mono text-red-600">-{formatCurrency(calculations.poDiscount)}</span>
                                </div>
                            )}
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">VAT (13%)</span>
                                <span className="font-mono">{formatCurrency(calculations.totalVat)}</span>
                            </div>
                            <div className="border-t border-border pt-2">
                                <div className="flex justify-between font-medium">
                                    <span>Grand Total</span>
                                    <span className="font-mono text-lg">{formatCurrency(calculations.grandTotal)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="outline">
                            Save as Draft
                        </Button>
                        <Button type="submit">
                            Create & Submit
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}