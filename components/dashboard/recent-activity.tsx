'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, ShoppingCart, Package, Wallet, ArrowRightLeft } from 'lucide-react';
import { mockRecentActivity } from '@/lib/mock-data';
import { formatDistanceToNow } from 'date-fns';

const activityIcons: Record<string, React.ElementType> = {
    invoice: FileText,
    transaction: ArrowRightLeft,
    purchase: ShoppingCart,
    inventory: Package,
    payment: Wallet,
};

const activityColors: Record<string, string> = {
    invoice: 'bg-blue-100 text-blue-600',
    transaction: 'bg-purple-100 text-purple-600',
    purchase: 'bg-orange-100 text-orange-600',
    inventory: 'bg-green-100 text-green-600',
    payment: 'bg-emerald-100 text-emerald-600',
};

export function RecentActivity() {
    return (
        <Card className="border-border">
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest actions in your account</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {mockRecentActivity.map((activity) => {
                        const Icon = activityIcons[activity.type] || FileText;
                        const colorClass = activityColors[activity.type] || 'bg-gray-100 text-gray-600';

                        return (
                            <div key={activity.id} className="flex items-start gap-4">
                                <div className={`rounded-lg p-2 ${colorClass}`}>
                                    <Icon className="h-4 w-4" />
                                </div>
                                <div className="flex-1 space-y-1">
                                    <p className="text-sm font-medium leading-none">{activity.action}</p>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <span>by {activity.user}</span>
                                        <span>•</span>
                                        <span>{formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
