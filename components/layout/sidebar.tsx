'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    BookOpen,
    Package,
    ShoppingCart,
    Truck,
    Calculator,
    Building2,
    BarChart3,
    Settings,
    ChevronDown,
    ChevronRight,
    Wallet,
    LogOut,
    X,
} from 'lucide-react';

interface NavItem {
    label: string;
    href?: string;
    icon: React.ElementType;
    children?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
    {
        label: 'Dashboard',
        href: '/',
        icon: LayoutDashboard,
    },
    {
        label: 'Accounts',
        icon: BookOpen,
        children: [
            { label: 'Chart of Accounts', href: '/accounts' },
            { label: 'Journal Vouchers', href: '/accounts/transactions' },
            { label: 'Ledger', href: '/accounts/ledger' },
            { label: 'Fiscal Years', href: '/accounts/fiscal-years' },
        ],
    },
    {
        label: 'Inventory',
        icon: Package,
        children: [
            { label: 'Items', href: '/inventory' },
            { label: 'Stock Movements', href: '/inventory/movements' },
            { label: 'Stock Count', href: '/inventory/count' },
            { label: 'Low Stock Alerts', href: '/inventory/low-stock' },
        ],
    },
    {
        label: 'Sales',
        icon: ShoppingCart,
        children: [
            { label: 'Customers', href: '/sales/customers' },
            { label: 'Invoices', href: '/sales/invoices' },
            { label: 'Payments Received', href: '/sales/payments' },
            { label: 'Credit Notes', href: '/sales/credit-notes' },
        ],
    },
    {
        label: 'Purchases',
        icon: Truck,
        children: [
            { label: 'Suppliers', href: '/purchases/suppliers' },
            { label: 'Purchase Orders', href: '/purchases/orders' },
            { label: 'Goods Receipt', href: '/purchases/grn' },
            { label: 'Bills', href: '/purchases/bills' },
            { label: 'Payments', href: '/purchases/payments' },
        ],
    },
    {
        label: 'Banking',
        icon: Building2,
        children: [
            { label: 'Bank Accounts', href: '/banking/accounts' },
            { label: 'Transactions', href: '/banking/transactions' },
            { label: 'Bank Statements', href: '/banking/statements' },
            { label: 'Reconciliation', href: '/banking/reconciliation' },
        ],
    },
    {
        label: 'Tax',
        icon: Calculator,
        children: [
            { label: 'Tax Config', href: '/tax/config' },
            { label: 'Tax Periods', href: '/tax/periods' },
            { label: 'VAT Returns', href: '/tax/vat' },
            { label: 'TDS Deductions', href: '/tax/tds' },
            { label: 'TDS Returns', href: '/tax/tds-returns' },
            { label: 'Tax Deposits', href: '/tax/deposits' },
            { label: 'Certificates', href: '/tax/certificates' },
        ],
    },
    {
        label: 'Reports',
        icon: BarChart3,
        children: [
            { label: 'Trial Balance', href: '/reports/trial-balance' },
            { label: 'Balance Sheet', href: '/reports/balance-sheet' },
            { label: 'Profit & Loss', href: '/reports/profit-loss' },
            { label: 'Cash Flow', href: '/reports/cash-flow' },
            { label: 'General Ledger', href: '/reports/ledger' },
            { label: 'Receivables Aging', href: '/reports/receivables' },
            { label: 'Payables Aging', href: '/reports/payables' },
            { label: 'Sales Report', href: '/reports/sales' },
            { label: 'Inventory Report', href: '/reports/inventory' },
            { label: 'Saved Reports', href: '/reports/saved' },
        ],
    },
    {
        label: 'Settings',
        href: '/settings',
        icon: Settings,
    },
];

interface SidebarProps {
    mobileOpen?: boolean;
    onMobileClose?: () => void;
}

export function Sidebar({ mobileOpen = false, onMobileClose }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const [expandedItems, setExpandedItems] = useState<string[]>(['Accounts', 'Sales']);

    const toggleExpand = (label: string) => {
        setExpandedItems(prev =>
            prev.includes(label) ? prev.filter(i => i !== label) : [...prev, label]
        );
    };

    const isActive = (href: string) => {
        if (href === '/') return pathname === '/';
        return pathname.startsWith(href);
    };

    const isParentActive = (item: NavItem) => {
        if (item.href) return isActive(item.href);
        return item.children?.some(child => isActive(child.href));
    };

    const handleLogout = () => {
        localStorage.removeItem('auth_token');
        router.push('/login');
    };

    const handleNavClick = () => {
        // Close mobile sidebar on navigation
        if (onMobileClose) onMobileClose();
    };

    const sidebarContent = (
        <aside className="flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground">
            {/* Logo */}
            <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary">
                    <Wallet className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="min-w-0">
                    <h1 className="text-lg font-semibold text-white">Hisabkitab</h1>
                    <p className="text-xs text-sidebar-muted">Accounting System</p>
                </div>
                {/* Mobile close button */}
                {onMobileClose && (
                    <button
                        onClick={onMobileClose}
                        className="ml-auto text-sidebar-muted hover:text-white transition-colors lg:hidden"
                        aria-label="Close menu"
                    >
                        <X className="h-5 w-5" />
                    </button>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 sidebar-scrollbar">
                <ul className="space-y-1">
                    {navItems.map(item => (
                        <li key={item.label}>
                            {item.children ? (
                                <div>
                                    <button
                                        onClick={() => toggleExpand(item.label)}
                                        className={cn(
                                            'flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                                            isParentActive(item)
                                                ? 'bg-sidebar-accent text-white'
                                                : 'text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-white'
                                        )}
                                    >
                                        <span className="flex items-center gap-3">
                                            <item.icon className="h-5 w-5 shrink-0" />
                                            {item.label}
                                        </span>
                                        {expandedItems.includes(item.label) ? (
                                            <ChevronDown className="h-4 w-4 shrink-0" />
                                        ) : (
                                            <ChevronRight className="h-4 w-4 shrink-0" />
                                        )}
                                    </button>
                                    {expandedItems.includes(item.label) && (
                                        <ul className="mt-1 space-y-1 pl-11">
                                            {item.children.map(child => (
                                                <li key={child.href}>
                                                    <Link
                                                        href={child.href}
                                                        onClick={handleNavClick}
                                                        className={cn(
                                                            'block rounded-lg px-3 py-2 text-sm transition-colors',
                                                            isActive(child.href)
                                                                ? 'bg-primary text-primary-foreground'
                                                                : 'text-sidebar-muted hover:bg-sidebar-accent/50 hover:text-white'
                                                        )}
                                                    >
                                                        {child.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            ) : (
                                <Link
                                    href={item.href!}
                                    onClick={handleNavClick}
                                    className={cn(
                                        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                                        isActive(item.href!)
                                            ? 'bg-primary text-primary-foreground'
                                            : 'text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-white'
                                    )}
                                >
                                    <item.icon className="h-5 w-5 shrink-0" />
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Footer */}
            <div className="border-t border-sidebar-border p-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sidebar-accent text-sm font-medium text-white">
                        A
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">Admin User</p>
                        <p className="truncate text-xs text-sidebar-muted">admin@company.com</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        title="Logout"
                        className="shrink-0 text-sidebar-muted hover:text-white transition-colors"
                    >
                        <LogOut className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </aside>
    );

    return (
        <>
            {/* Desktop sidebar — always visible on lg+ */}
            <div className="hidden lg:fixed lg:left-0 lg:top-0 lg:z-40 lg:flex lg:h-screen">
                {sidebarContent}
            </div>

            {/* Mobile sidebar — slide-in drawer */}
            {/* Backdrop */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    onClick={onMobileClose}
                    aria-hidden="true"
                />
            )}
            {/* Drawer */}
            <div
                className={cn(
                    'fixed left-0 top-0 z-50 h-full transform transition-transform duration-300 ease-in-out lg:hidden',
                    mobileOpen ? 'translate-x-0' : '-translate-x-full'
                )}
            >
                {sidebarContent}
            </div>
        </>
    );
}