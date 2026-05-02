'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { AddInventoryForm } from '@/components/forms/add-inventory-form';
import { mockInventoryItems } from '@/lib/mock-data';
import type { InventoryItem } from '@/lib/types';
import {
    Package,
    AlertTriangle,
    Eye,
    Edit,
    BarChart,
    Barcode,
    Plus,
} from 'lucide-react';

const formatCurrency = (amount: string) => {
    return `Rs ${parseFloat(amount).toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;
};

export default function InventoryPage() {
    const [categoryFilter, setCategoryFilter] = useState<string>('all');
    const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [items, setItems] = useState(mockInventoryItems);

    const handleAddItem = (itemData: Partial<InventoryItem>) => {
        const newItem: InventoryItem = {
            conversion_factor: "",
            is_purchasable: false,
            is_sellable: false,
            is_vat_applicable: false,
            max_discount_percent: "",
            max_stock_level: "",
            reorder_quantity: "",
            standard_cost: "",
            id: items.length + 1,
            code: itemData.code || '',
            name: itemData.name || '',
            name_nepali: itemData.name_nepali || '',
            description: itemData.description || '',
            category: itemData.category || '',
            brand: itemData.brand || '',
            unit: itemData.unit || 'Pcs',
            barcode: itemData.barcode || '',
            purchase_price: itemData.purchase_price || '0.00',
            selling_price: itemData.selling_price || '0.00',
            min_selling_price: itemData.min_selling_price || '0.00',
            vat_rate: itemData.vat_rate || '13',
            stock_quantity: itemData.stock_quantity || '0',
            available_quantity: itemData.stock_quantity || '0',
            reserved_quantity: '0',
            reorder_level: itemData.reorder_level || '10',
            valuation_method: (itemData.valuation_method as 'fifo' | 'lifo' | 'standard') || 'fifo',
            warehouse_location: itemData.warehouse_location || '',
            bin_location: itemData.bin_location || '',
            track_inventory: itemData.track_inventory ?? true,
            is_active: itemData.is_active ?? true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };
        setItems([newItem, ...items]);
    };

    const categories = [...new Set(items.map((i) => i.category).filter(Boolean))];

    const filteredItems = categoryFilter === 'all'
        ? items
        : items.filter((i) => i.category === categoryFilter);

    const isLowStock = (item: InventoryItem) =>
        parseFloat(item.stock_quantity) <= parseFloat(item.reorder_level);

    const columns = [
        {
            key: 'code',
            header: 'SKU',
            render: (item: InventoryItem) => (
                <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <span className="font-mono font-medium">{item.code}</span>
                </div>
            ),
        },
        {
            key: 'name',
            header: 'Product',
            render: (item: InventoryItem) => (
                <div>
                    <p className="font-medium">{item.name}</p>
                    {item.name_nepali && (
                        <p className="text-xs text-muted-foreground">{item.name_nepali}</p>
                    )}
                </div>
            ),
        },
        {
            key: 'category',
            header: 'Category',
            render: (item: InventoryItem) => (
                <Badge variant="outline">{item.category || 'Uncategorized'}</Badge>
            ),
        },
        {
            key: 'stock_quantity',
            header: 'Stock',
            className: 'text-right',
            render: (item: InventoryItem) => (
                <div className="flex items-center justify-end gap-2">
                    {isLowStock(item) && (
                        <AlertTriangle className="h-4 w-4 text-amber-500" />
                    )}
                    <span className={`font-mono ${isLowStock(item) ? 'text-amber-600 font-medium' : ''}`}>
            {parseFloat(item.stock_quantity).toLocaleString()} {item.unit}
          </span>
                </div>
            ),
        },
        {
            key: 'purchase_price',
            header: 'Cost',
            className: 'text-right font-mono',
            render: (item: InventoryItem) => formatCurrency(item.purchase_price),
        },
        {
            key: 'selling_price',
            header: 'Selling Price',
            className: 'text-right font-mono',
            render: (item: InventoryItem) => formatCurrency(item.selling_price),
        },
        {
            key: 'value',
            header: 'Stock Value',
            className: 'text-right font-mono font-medium',
            render: (item: InventoryItem) => {
                const value = parseFloat(item.stock_quantity) * parseFloat(item.purchase_price);
                return formatCurrency(value.toString());
            },
        },
        {
            key: 'actions',
            header: '',
            className: 'w-24',
            render: (item: InventoryItem) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedItem(item);
                        }}
                    >
                        <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="h-4 w-4" />
                    </Button>
                </div>
            ),
        },
    ];

    // Summary stats
    const stats = {
        totalItems: items.length,
        lowStock: items.filter(isLowStock).length,
        totalValue: items.reduce(
            (sum, item) => sum + parseFloat(item.stock_quantity) * parseFloat(item.purchase_price),
            0
        ),
        totalSku: items.filter((i) => i.track_inventory).length,
    };

    return (
        <AppLayout>
            <div className="space-y-6">
                <PageHeader
                    title="Inventory Items"
                    description="Manage your products and stock levels"
                />
                <Button onClick={() => setShowAddForm(true)} className="gap-2">
                    <Plus className="h-4 w-4" />
                    New Item
                </Button>

                {/* Summary Cards */}
                <div className="grid grid-cols-4 gap-4">
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-primary/10 p-3">
                                    <Package className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Items</p>
                                    <p className="text-2xl font-bold">{stats.totalItems}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-amber-100 p-3">
                                    <AlertTriangle className="h-6 w-6 text-amber-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Low Stock</p>
                                    <p className="text-2xl font-bold text-amber-600">{stats.lowStock}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-green-100 p-3">
                                    <BarChart className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Stock Value</p>
                                    <p className="text-2xl font-bold">{formatCurrency(stats.totalValue.toString())}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-blue-100 p-3">
                                    <Barcode className="h-6 w-6 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Tracked SKUs</p>
                                    <p className="text-2xl font-bold">{stats.totalSku}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-4">
                    <Select
                        value={categoryFilter}
                        onValueChange={setCategoryFilter}
                    >
                        <SelectTrigger className="w-48">
                            <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            {categories.map((category) => (
                                <SelectItem key={category} value={category!}>
                                    {category}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Items Table */}
                <DataTable
                    data={filteredItems}
                    columns={columns}
                    searchPlaceholder="Search items by code, name, or barcode..."
                    searchKeys={['code', 'name', 'barcode', 'name_nepali']}
                    pageSize={10}
                />

                {/* Item Detail Modal */}
                <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
                    <DialogContent className="max-w-2xl">
                        {selectedItem && (
                            <>
                                <DialogHeader>
                                    <DialogTitle className="flex items-center gap-2">
                                        <Package className="h-5 w-5" />
                                        {selectedItem.name}
                                    </DialogTitle>
                                    <DialogDescription>
                                        SKU: {selectedItem.code} | Barcode: {selectedItem.barcode || 'N/A'}
                                    </DialogDescription>
                                </DialogHeader>

                                <div className="grid gap-6 md:grid-cols-2">
                                    {/* Stock Info */}
                                    <div className="space-y-4">
                                        <h4 className="font-medium">Stock Information</h4>
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Stock Quantity</span>
                                                <span className={`font-medium ${isLowStock(selectedItem) ? 'text-amber-600' : ''}`}>
                          {parseFloat(selectedItem.stock_quantity).toLocaleString()} {selectedItem.unit}
                        </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Available</span>
                                                <span className="font-medium">
                          {parseFloat(selectedItem.available_quantity).toLocaleString()} {selectedItem.unit}
                        </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Reserved</span>
                                                <span className="font-medium">
                          {parseFloat(selectedItem.reserved_quantity).toLocaleString()} {selectedItem.unit}
                        </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Reorder Level</span>
                                                <span className="font-medium">
                          {parseFloat(selectedItem.reorder_level).toLocaleString()} {selectedItem.unit}
                        </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Pricing */}
                                    <div className="space-y-4">
                                        <h4 className="font-medium">Pricing</h4>
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Purchase Price</span>
                                                <span className="font-mono font-medium">{formatCurrency(selectedItem.purchase_price)}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Selling Price</span>
                                                <span className="font-mono font-medium">{formatCurrency(selectedItem.selling_price)}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Min. Selling Price</span>
                                                <span className="font-mono font-medium">{formatCurrency(selectedItem.min_selling_price)}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">VAT Rate</span>
                                                <span className="font-medium">{selectedItem.vat_rate}%</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <div className="space-y-4 md:col-span-2">
                                        <h4 className="font-medium">Details</h4>
                                        <div className="grid gap-2 md:grid-cols-3">
                                            <div className="rounded-lg bg-secondary/50 p-3">
                                                <p className="text-xs text-muted-foreground">Category</p>
                                                <p className="font-medium">{selectedItem.category || 'N/A'}</p>
                                            </div>
                                            <div className="rounded-lg bg-secondary/50 p-3">
                                                <p className="text-xs text-muted-foreground">Brand</p>
                                                <p className="font-medium">{selectedItem.brand || 'N/A'}</p>
                                            </div>
                                            <div className="rounded-lg bg-secondary/50 p-3">
                                                <p className="text-xs text-muted-foreground">Valuation Method</p>
                                                <p className="font-medium uppercase">{selectedItem.valuation_method}</p>
                                            </div>
                                            <div className="rounded-lg bg-secondary/50 p-3">
                                                <p className="text-xs text-muted-foreground">Location</p>
                                                <p className="font-medium">{selectedItem.warehouse_location || 'N/A'}</p>
                                            </div>
                                            <div className="rounded-lg bg-secondary/50 p-3">
                                                <p className="text-xs text-muted-foreground">Bin</p>
                                                <p className="font-medium">{selectedItem.bin_location || 'N/A'}</p>
                                            </div>
                                            <div className="rounded-lg bg-secondary/50 p-3">
                                                <p className="text-xs text-muted-foreground">Track Inventory</p>
                                                <p className="font-medium">{selectedItem.track_inventory ? 'Yes' : 'No'}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2">
                                    <Button variant="outline">View Movements</Button>
                                    <Button variant="outline">Adjust Stock</Button>
                                    <Button>Edit Item</Button>
                                </div>
                            </>
                        )}
                    </DialogContent>
                </Dialog>

                <AddInventoryForm
                    open={showAddForm}
                    onOpenChange={setShowAddForm}
                    onSubmit={handleAddItem}
                />
            </div>
        </AppLayout>
    );
}
