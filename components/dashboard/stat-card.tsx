import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string;
    change?: number;
    changeLabel?: string;
    icon: React.ElementType;
    iconColor?: string;
    trend?: 'up' | 'down';
}

export function StatCard({
                             title,
                             value,
                             change,
                             changeLabel,
                             icon: Icon,
                             iconColor = 'text-primary',
                             trend,
                         }: StatCardProps) {
    return (
        <Card className="border-border">
            <CardContent className="p-6">
                <div className="flex items-start justify-between">
                    <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">{title}</p>
                        <p className="text-2xl font-bold tracking-tight">{value}</p>
                        {change !== undefined && (
                            <div className="flex items-center gap-1 text-sm">
                                {trend === 'up' ? (
                                    <TrendingUp className="h-4 w-4 text-green-600" />
                                ) : trend === 'down' ? (
                                    <TrendingDown className="h-4 w-4 text-red-600" />
                                ) : null}
                                <span
                                    className={cn(
                                        'font-medium',
                                        trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-muted-foreground'
                                    )}
                                >
                  {change > 0 ? '+' : ''}{change}%
                </span>
                                {changeLabel && (
                                    <span className="text-muted-foreground">{changeLabel}</span>
                                )}
                            </div>
                        )}
                    </div>
                    <div className={cn('rounded-lg bg-secondary p-3', iconColor)}>
                        <Icon className="h-6 w-6" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
