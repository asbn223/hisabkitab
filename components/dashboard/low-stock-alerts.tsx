'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowRight, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { mockInventoryItems } from '@/lib/mock-data';

export function LowStockAlerts() {
    const lowStockItems = mockInventoryItems.filter(
        (item) => parseFloat(item.stock_quantity) <= parseFloat(item.reorder_level)
    );

    return (
        <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-amber-500" />
                        Low Stock Alerts
                    </CardTitle>
                    <CardDescription>{lowStockItems.length} items need attention</CardDescription>
                </div>
                <Link href="/inventory/low-stock">
                    <Button variant="ghost" size="sm" className="gap-1">
                        View All
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </Link>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {lowStockItems.map((item) => {
                        const stockQty = parseFloat(item.stock_quantity);
                        const reorderLevel = parseFloat(item.reorder_level);
                        const maxStock = parseFloat(item.max_stock_level);
                        const percentage = maxStock > 0 ? (stockQty / maxStock) * 100 : 0;

                        return (
                            <div key={item.id} className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium">{item.code}</p>
                                        <p className="text-sm text-muted-foreground">{item.name}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-amber-600">
                                            {stockQty} {item.unit}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            Reorder at: {reorderLevel} {item.unit}
                                        </p>
                                    </div>
                                </div>
                                <Progress value={percentage} className="h-2" />
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
