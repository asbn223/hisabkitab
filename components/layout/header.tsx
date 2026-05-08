'use client';

import { useState } from 'react';
import { Bell, Search, Calendar, Sun, Moon, ChevronDown, Plus, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AddInvoiceForm } from '@/components/forms/add-invoice-form';
import { AddPurchaseOrderForm } from '@/components/forms/add-purchase-order-form';
import { AddTransactionForm } from '@/components/forms/add-transaction-form';
import { AddCustomerForm } from '@/components/forms/add-customer-form';
import { AddInventoryForm } from '@/components/forms/add-inventory-form';

// Bikram Sambat date conversion helper (simplified)
function getCurrentBSDate(): string {
    const today = new Date();
    const bsYear = today.getFullYear() + 57;
    const months = ['Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'];
    const bsMonth = months[today.getMonth()];
    const bsDay = today.getDate();
    return `${bsDay} ${bsMonth} ${bsYear}`;
}

interface HeaderProps {
    onMobileMenuClick?: () => void;
}

export function Header({ onMobileMenuClick }: HeaderProps) {
    const [isDark, setIsDark] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const bsDate = getCurrentBSDate();

    // Quick Action form states
    const [invoiceOpen, setInvoiceOpen] = useState(false);
    const [purchaseOrderOpen, setPurchaseOrderOpen] = useState(false);
    const [journalEntryOpen, setJournalEntryOpen] = useState(false);
    const [customerOpen, setCustomerOpen] = useState(false);
    const [inventoryOpen, setInventoryOpen] = useState(false);

    const toggleTheme = () => {
        setIsDark(!isDark);
        document.documentElement.classList.toggle('dark');
    };

    return (
        <>
            <header className="sticky top-0 z-30 border-b border-border bg-card">
                {/* Main header row */}
                <div className="flex h-16 items-center justify-between gap-2 px-4 sm:px-6">
                    {/* Left: Hamburger (mobile) + Search (desktop) */}
                    <div className="flex items-center gap-3 min-w-0">
                        {/* Hamburger — mobile only */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="shrink-0 lg:hidden"
                            onClick={onMobileMenuClick}
                            aria-label="Open menu"
                        >
                            <Menu className="h-5 w-5" />
                        </Button>

                        {/* Search — hidden on small mobile, shown sm+ */}
                        <div className="relative hidden sm:block w-56 md:w-72 lg:w-80">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search transactions, customers..."
                                className="pl-10 bg-secondary border-0"
                            />
                        </div>

                        {/* Search icon — mobile only (xs) */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="shrink-0 sm:hidden"
                            onClick={() => setSearchOpen(v => !v)}
                            aria-label="Search"
                        >
                            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
                        </Button>
                    </div>

                    {/* Right side actions */}
                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        {/* BS Date — hidden on very small screens */}
                        <div className="hidden md:flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-sm">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{bsDate}</span>
                        </div>

                        {/* Quick Actions */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button size="sm" className="gap-1 sm:gap-2">
                                    <Plus className="h-4 w-4" />
                                    <span className="hidden sm:inline">New</span>
                                    <ChevronDown className="h-3 w-3 hidden sm:inline" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                                <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onSelect={() => setInvoiceOpen(true)}>
                                    New Invoice
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => setPurchaseOrderOpen(true)}>
                                    New Purchase Order
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => setJournalEntryOpen(true)}>
                                    Journal Voucher
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => setCustomerOpen(true)}>
                                    New Customer
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => setInventoryOpen(true)}>
                                    New Item
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {/* Theme Toggle */}
                        <Button variant="ghost" size="icon" onClick={toggleTheme}>
                            {isDark ? (
                                <Sun className="h-5 w-5" />
                            ) : (
                                <Moon className="h-5 w-5" />
                            )}
                        </Button>

                        {/* Notifications */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="relative">
                                    <Bell className="h-5 w-5" />
                                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
                                        3
                                    </span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-72 sm:w-80">
                                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="flex flex-col items-start gap-1">
                                    <span className="font-medium">Invoice Overdue</span>
                                    <span className="text-xs text-muted-foreground">
                                        INV-2081-00001 is 5 days overdue
                                    </span>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex flex-col items-start gap-1">
                                    <span className="font-medium">Low Stock Alert</span>
                                    <span className="text-xs text-muted-foreground">
                                        8 items are below reorder level
                                    </span>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex flex-col items-start gap-1">
                                    <span className="font-medium">VAT Return Due</span>
                                    <span className="text-xs text-muted-foreground">
                                        Monthly VAT return due in 3 days
                                    </span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {/* Fiscal Year Selector — hidden on mobile */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm" className="gap-1 hidden sm:flex">
                                    <span className="hidden md:inline">FY </span>2081/82
                                    <ChevronDown className="h-3 w-3" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Fiscal Year</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>2081/82 (Current)</DropdownMenuItem>
                                <DropdownMenuItem>2080/81</DropdownMenuItem>
                                <DropdownMenuItem>2079/80</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                {/* Mobile search bar — expands below header on small screens */}
                {searchOpen && (
                    <div className="border-t border-border px-4 py-3 sm:hidden">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search transactions, customers, items..."
                                className="pl-10 bg-secondary border-0 w-full"
                                autoFocus
                            />
                        </div>
                    </div>
                )}
            </header>

            {/* Quick Action Forms */}
            <AddInvoiceForm
                open={invoiceOpen}
                onOpenChange={setInvoiceOpen}
                onSubmit={(data) => {
                    console.log('New invoice:', data);
                    setInvoiceOpen(false);
                }}
            />
            <AddPurchaseOrderForm
                open={purchaseOrderOpen}
                onOpenChange={setPurchaseOrderOpen}
                onSubmit={(data) => {
                    console.log('New purchase order:', data);
                    setPurchaseOrderOpen(false);
                }}
            />
            <AddTransactionForm
                open={journalEntryOpen}
                onOpenChange={setJournalEntryOpen}
                onSubmit={(data) => {
                    console.log('New journal entry:', data);
                    setJournalEntryOpen(false);
                }}
            />
            <AddCustomerForm
                open={customerOpen}
                onOpenChange={setCustomerOpen}
                onSubmit={(data) => {
                    console.log('New customer:', data);
                    setCustomerOpen(false);
                }}
            />
            <AddInventoryForm
                open={inventoryOpen}
                onOpenChange={setInventoryOpen}
                onSubmit={(data) => {
                    console.log('New inventory item:', data);
                    setInventoryOpen(false);
                }}
            />
        </>
    );
}