import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import Link from 'next/link';

interface PageHeaderProps {
    title: string;
    description?: string;
    action?: {
        label: string;
        href?: string;
        onClick?: () => void;
    };
    children?: React.ReactNode;
}

export function PageHeader({ title, description, action, children }: PageHeaderProps) {
    return (
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
                {description && (
                    <p className="text-muted-foreground">{description}</p>
                )}
            </div>
            <div className="flex items-center gap-3">
                {children}
                {action && (
                    action.href ? (
                        <Link href={action.href}>
                            <Button className="gap-2">
                                <Plus className="h-4 w-4" />
                                {action.label}
                            </Button>
                        </Link>
                    ) : (
                        <Button onClick={action.onClick} className="gap-2">
                            <Plus className="h-4 w-4" />
                            {action.label}
                        </Button>
                    )
                )}
            </div>
        </div>
    );
}
