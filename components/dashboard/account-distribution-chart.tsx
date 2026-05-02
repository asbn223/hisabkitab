'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { mockAccountTypeDistribution } from '@/lib/mock-data';

const COLORS = [
    'hsl(var(--chart-1))',
    'hsl(var(--chart-4))',
    'hsl(var(--chart-2))',
    'hsl(var(--chart-3))',
    'hsl(var(--chart-5))',
];

const formatCurrency = (value: number) => {
    if (value >= 100000) {
        return `Rs ${(value / 100000).toFixed(2)}L`;
    }
    if (value >= 1000) {
        return `Rs ${(value / 1000).toFixed(0)}K`;
    }
    return `Rs ${value}`;
};

export function AccountDistributionChart() {
    return (
        <Card className="border-border">
            <CardHeader>
                <CardTitle>Account Distribution</CardTitle>
    <CardDescription>Balance by account type</CardDescription>
    </CardHeader>
    <CardContent>
    <div className="h-72">
    <ResponsiveContainer width="100%" height="100%">
    <PieChart>
        <Pie
            data={mockAccountTypeDistribution}
    cx="50%"
    cy="50%"
    innerRadius={60}
    outerRadius={100}
    paddingAngle={2}
    dataKey="value"
    nameKey="name"
        >
        {mockAccountTypeDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
))}
    </Pie>
    <Tooltip
    contentStyle={{
        backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px',
            padding: '12px',
    }}
    formatter={(value: number, name: string) => [formatCurrency(value), name]}
    />
    <Legend
    layout="vertical"
    align="right"
    verticalAlign="middle"
    iconType="circle"
    iconSize={10}
    />
    </PieChart>
    </ResponsiveContainer>
    </div>
    </CardContent>
    </Card>
);
}
