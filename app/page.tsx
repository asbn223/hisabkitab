'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { StatCard } from '@/components/dashboard/stat-card';
import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { AccountDistributionChart } from '@/components/dashboard/account-distribution-chart';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { PendingInvoices } from '@/components/dashboard/pending-invoices';
import { LowStockAlerts } from '@/components/dashboard/low-stock-alerts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AddAccountForm } from '@/components/forms/add-account-form';
import { AddTransactionForm } from '@/components/forms/add-transaction-form';
import { AddInventoryForm } from '@/components/forms/add-inventory-form';
import { AddCustomerForm } from '@/components/forms/add-customer-form';
import { AddSupplierForm } from '@/components/forms/add-supplier-form';
import { AddInvoiceForm } from '@/components/forms/add-invoice-form';
import { AddPurchaseOrderForm } from '@/components/forms/add-purchase-order-form';
import { mockDashboardStats, mockAccounts, mockTransactions, mockInventoryItems, mockCustomers, mockSuppliers, mockInvoices, mockPurchaseOrders } from '@/lib/mock-data';
import type { Account, Transaction, InventoryItem, Customer, Supplier, Invoice, PurchaseOrder } from '@/lib/types';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  CreditCard,
  Receipt,
  AlertCircle,
  FileText,
  Package,
  Plus,
  Users,
  Truck,
  BookOpen,
  ShoppingCart,
} from 'lucide-react';

const formatCurrency = (amount: string) => {
  const value = parseFloat(amount);
  if (value >= 100000) {
    return `Rs ${(value / 100000).toFixed(2)}L`;
  }
  return `Rs ${value.toLocaleString('en-NP')}`;
};

type FormType = 'account' | 'transaction' | 'inventory' | 'customer' | 'supplier' | 'invoice' | 'purchase-order' | null;

export default function DashboardPage() {
  const stats = mockDashboardStats;
  const [activeForm, setActiveForm] = useState<FormType>(null);

  // Local state for data (in real app, this would be fetched/managed via SWR)
  const [accounts, setAccounts] = useState(mockAccounts);
  const [transactions, setTransactions] = useState(mockTransactions);
  const [inventoryItems, setInventoryItems] = useState(mockInventoryItems);
  const [customers, setCustomers] = useState(mockCustomers);
  const [suppliers, setSuppliers] = useState(mockSuppliers);
  const [invoices, setInvoices] = useState(mockInvoices);
  const [purchaseOrders, setPurchaseOrders] = useState(mockPurchaseOrders);

  const handleAddAccount = (data: Partial<Account>) => {
    const newAccount: Account = {
      id: accounts.length + 1,
      code: data.code || '',
      name: data.name || '',
      name_nepali: data.name_nepali || '',
      type: data.type || 'asset',
      parent_id: data.parent_id,
      opening_balance: data.opening_balance || '0.00',
      is_system: false,
      is_active: data.is_active ?? true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setAccounts([...accounts, newAccount]);
  };

  const handleAddTransaction = (data: { date: string; reference_number: string; narration: string; entries: { account_id: string; debit: string; credit: string }[] }) => {
    const totalDebit = data.entries.reduce((sum, e) => sum + (parseFloat(e.debit) || 0), 0);
    const totalCredit = data.entries.reduce((sum, e) => sum + (parseFloat(e.credit) || 0), 0);

    const newTransaction: Transaction = {
      is_vat_applicable: false, vat_amount: "",
      id: transactions.length + 1,
      date: data.date,
      bs_date: '2081-01-15',
      reference_number: data.reference_number || `JV-${String(transactions.length + 1).padStart(4, '0')}`,
      narration: data.narration,
      total_debit: totalDebit.toFixed(2),
      total_credit: totalCredit.toFixed(2),
      status: 'draft',
      entries: data.entries.map((e, i) => ({
        id: i + 1,
        transaction_id: transactions.length + 1,
        account_id: parseInt(e.account_id),
        debit: e.debit || '0.00',
        credit: e.credit || '0.00',
        description: '',
        created_at: new Date().toISOString(),
      })),
      created_by: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const handleAddInventory = (data: Partial<InventoryItem>) => {
    const newItem: InventoryItem = {
      conversion_factor: "",
      is_purchasable: false,
      is_sellable: false,
      is_vat_applicable: false,
      max_discount_percent: "",
      max_stock_level: "",
      reorder_quantity: "",
      standard_cost: "",
      id: inventoryItems.length + 1,
      code: data.code || '',
      name: data.name || '',
      name_nepali: data.name_nepali || '',
      description: data.description || '',
      category: data.category || '',
      brand: data.brand || '',
      unit: data.unit || 'Pcs',
      barcode: data.barcode || '',
      purchase_price: data.purchase_price || '0.00',
      selling_price: data.selling_price || '0.00',
      min_selling_price: data.min_selling_price || '0.00',
      vat_rate: data.vat_rate || '13',
      stock_quantity: data.stock_quantity || '0',
      available_quantity: data.stock_quantity || '0',
      reserved_quantity: '0',
      reorder_level: data.reorder_level || '10',
      valuation_method: (data.valuation_method as 'fifo' | 'lifo' | 'standard') || 'fifo',
      warehouse_location: data.warehouse_location || '',
      bin_location: data.bin_location || '',
      track_inventory: data.track_inventory ?? true,
      is_active: data.is_active ?? true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setInventoryItems([newItem, ...inventoryItems]);
  };

  const handleAddCustomer = (data: Partial<Customer>) => {
    const newCustomer: Customer = {
      id: customers.length + 1,
      code: data.code || `CUST-${String(customers.length + 1).padStart(4, '0')}`,
      name: data.name || '',
      name_nepali: data.name_nepali || '',
      pan_number: data.pan_number || '',
      email: data.email || '',
      phone: data.phone || '',
      mobile: data.mobile || '',
      address: data.address || '',
      city: data.city || '',
      credit_limit: data.credit_limit || '0.00',
      credit_days: data.credit_days || 30,
      outstanding_balance: data.outstanding_balance || '0.00',
      is_active: data.is_active ?? true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setCustomers([newCustomer, ...customers]);
  };

  const handleAddSupplier = (data: Partial<Supplier>) => {
    const newSupplier: Supplier = {
      id: suppliers.length + 1,
      code: data.code || `SUPP-${String(suppliers.length + 1).padStart(4, '0')}`,
      name: data.name || '',
      name_nepali: data.name_nepali || '',
      pan_number: data.pan_number || '',
      email: data.email || '',
      phone: data.phone || '',
      mobile: data.mobile || '',
      address: data.address || '',
      city: data.city || '',
      credit_limit: data.credit_limit || '0.00',
      payment_terms: data.payment_terms || 30,
      outstanding_balance: data.outstanding_balance || '0.00',
      is_active: data.is_active ?? true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setSuppliers([newSupplier, ...suppliers]);
  };

  const handleAddInvoice = (data: { customer_id: string; date: string; due_date: string; items: { item_id: string; quantity: string; unit_price: string; discount_percent: string; vat_rate: string }[]; notes: string; discount_percent: string }) => {
    let subtotal = 0;
    let totalVat = 0;
    let totalDiscount = 0;

    const invoiceItems = data.items.map((item, i) => {
      const qty = parseFloat(item.quantity) || 0;
      const price = parseFloat(item.unit_price) || 0;
      const discountPercent = parseFloat(item.discount_percent) || 0;
      const vatRate = parseFloat(item.vat_rate) || 0;

      const lineTotal = qty * price;
      const lineDiscount = lineTotal * (discountPercent / 100);
      const taxableAmount = lineTotal - lineDiscount;
      const lineVat = taxableAmount * (vatRate / 100);

      subtotal += lineTotal;
      totalDiscount += lineDiscount;
      totalVat += lineVat;

      return {
        id: i + 1,
        invoice_id: invoices.length + 1,
        item_id: parseInt(item.item_id),
        description: '',
        quantity: item.quantity,
        unit_price: item.unit_price,
        discount_percent: item.discount_percent,
        discount_amount: lineDiscount.toFixed(2),
        vat_rate: item.vat_rate,
        vat_amount: lineVat.toFixed(2),
        line_total: (taxableAmount + lineVat).toFixed(2),
      };
    });

    const invoiceDiscount = subtotal * (parseFloat(data.discount_percent) || 0) / 100;
    totalDiscount += invoiceDiscount;
    const grandTotal = subtotal - totalDiscount + totalVat;

    const newInvoice: Invoice = {
      id: invoices.length + 1,
      customer_id: parseInt(data.customer_id),
      invoice_number: `INV-${String(invoices.length + 1).padStart(4, '0')}`,
      date: data.date,
      bs_date: '2081-01-15',
      due_date: data.due_date || data.date,
      subtotal: subtotal.toFixed(2),
      discount_amount: totalDiscount.toFixed(2),
      vat_amount: totalVat.toFixed(2),
      total_amount: grandTotal.toFixed(2),
      paid_amount: '0.00',
      balance_due: grandTotal.toFixed(2),
      status: 'draft',
      notes: data.notes,
      items: invoiceItems,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setInvoices([newInvoice, ...invoices]);
  };

  const handleAddPurchaseOrder = (data: { supplier_id: string; date: string; expected_date: string; items: { item_id: string; quantity: string; unit_price: string; discount_percent: string; vat_rate: string }[]; notes: string; discount_percent: string }) => {
    let subtotal = 0;
    let totalVat = 0;
    let totalDiscount = 0;

    const poItems = data.items.map((item, i) => {
      const qty = parseFloat(item.quantity) || 0;
      const price = parseFloat(item.unit_price) || 0;
      const discountPercent = parseFloat(item.discount_percent) || 0;
      const vatRate = parseFloat(item.vat_rate) || 0;

      const lineTotal = qty * price;
      const lineDiscount = lineTotal * (discountPercent / 100);
      const taxableAmount = lineTotal - lineDiscount;
      const lineVat = taxableAmount * (vatRate / 100);

      subtotal += lineTotal;
      totalDiscount += lineDiscount;
      totalVat += lineVat;

      return {
        id: i + 1,
        purchase_order_id: purchaseOrders.length + 1,
        item_id: parseInt(item.item_id),
        description: '',
        quantity: item.quantity,
        received_quantity: '0',
        unit_price: item.unit_price,
        discount_percent: item.discount_percent,
        discount_amount: lineDiscount.toFixed(2),
        vat_rate: item.vat_rate,
        vat_amount: lineVat.toFixed(2),
        line_total: (taxableAmount + lineVat).toFixed(2),
      };
    });

    const poDiscount = subtotal * (parseFloat(data.discount_percent) || 0) / 100;
    totalDiscount += poDiscount;
    const grandTotal = subtotal - totalDiscount + totalVat;

    const newPO: PurchaseOrder = {
      id: purchaseOrders.length + 1,
      supplier_id: parseInt(data.supplier_id),
      po_number: `PO-${String(purchaseOrders.length + 1).padStart(4, '0')}`,
      date: data.date,
      bs_date: '2081-01-15',
      subtotal: subtotal.toFixed(2),
      discount_amount: totalDiscount.toFixed(2),
      vat_amount: totalVat.toFixed(2),
      total_amount: grandTotal.toFixed(2),
      status: 'draft',
      notes: data.notes,
      items: poItems,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setPurchaseOrders([newPO, ...purchaseOrders]);
  };

  const quickActions = [
    { label: 'New Invoice', icon: FileText, form: 'invoice' as FormType, color: 'text-green-600' },
    { label: 'New Purchase Order', icon: ShoppingCart, form: 'purchase-order' as FormType, color: 'text-blue-600' },
    { label: 'Add Customer', icon: Users, form: 'customer' as FormType, color: 'text-purple-600' },
    { label: 'Add Supplier', icon: Truck, form: 'supplier' as FormType, color: 'text-orange-600' },
    { label: 'Add Item', icon: Package, form: 'inventory' as FormType, color: 'text-teal-600' },
    { label: 'Journal Entry', icon: BookOpen, form: 'transaction' as FormType, color: 'text-indigo-600' },
    { label: 'New Account', icon: CreditCard, form: 'account' as FormType, color: 'text-amber-600' },
  ];

  return (
      <AppLayout>
        <div className="space-y-6">
          {/* Page Header */}
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back! Here&apos;s an overview of your business.
            </p>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action) => (
                    <Button
                        key={action.label}
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        onClick={() => setActiveForm(action.form)}
                    >
                      <action.icon className={`h-4 w-4 ${action.color}`} />
                      {action.label}
                    </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
                title="Total Revenue"
                value={formatCurrency(stats.total_revenue)}
                change={12.5}
                changeLabel="vs last month"
                icon={TrendingUp}
                iconColor="text-green-600"
                trend="up"
            />
            <StatCard
                title="Total Expenses"
                value={formatCurrency(stats.total_expenses)}
                change={8.2}
                changeLabel="vs last month"
                icon={TrendingDown}
                iconColor="text-red-500"
                trend="up"
            />
            <StatCard
                title="Net Profit"
                value={formatCurrency(stats.net_profit)}
                change={15.3}
                changeLabel="vs last month"
                icon={Wallet}
                iconColor="text-primary"
                trend="up"
            />
            <StatCard
                title="Cash Balance"
                value={formatCurrency(stats.cash_balance)}
                icon={CreditCard}
                iconColor="text-blue-600"
            />
          </div>

          {/* Secondary Stats */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
                title="Receivables"
                value={formatCurrency(stats.receivables)}
                icon={Receipt}
                iconColor="text-amber-600"
            />
            <StatCard
                title="Payables"
                value={formatCurrency(stats.payables)}
                icon={FileText}
                iconColor="text-orange-600"
            />
            <StatCard
                title="Pending Invoices"
                value={stats.pending_invoices.toString()}
                icon={AlertCircle}
                iconColor="text-blue-600"
            />
            <StatCard
                title="Low Stock Items"
                value={stats.low_stock_count.toString()}
                icon={Package}
                iconColor="text-red-500"
            />
          </div>

          {/* Charts Row */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <RevenueChart />
            </div>
            <div>
              <AccountDistributionChart />
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div>
              <RecentActivity />
            </div>
            <div>
              <PendingInvoices />
            </div>
            <div>
              <LowStockAlerts />
            </div>
          </div>

          {/* Form Dialogs */}
          <AddAccountForm
              open={activeForm === 'account'}
              onOpenChange={(open) => !open && setActiveForm(null)}
              onSubmit={handleAddAccount}
          />
          <AddTransactionForm
              open={activeForm === 'transaction'}
              onOpenChange={(open) => !open && setActiveForm(null)}
              onSubmit={handleAddTransaction}
          />
          <AddInventoryForm
              open={activeForm === 'inventory'}
              onOpenChange={(open) => !open && setActiveForm(null)}
              onSubmit={handleAddInventory}
          />
          <AddCustomerForm
              open={activeForm === 'customer'}
              onOpenChange={(open) => !open && setActiveForm(null)}
              onSubmit={handleAddCustomer}
          />
          <AddSupplierForm
              open={activeForm === 'supplier'}
              onOpenChange={(open) => !open && setActiveForm(null)}
              onSubmit={handleAddSupplier}
          />
          <AddInvoiceForm
              open={activeForm === 'invoice'}
              onOpenChange={(open) => !open && setActiveForm(null)}
              onSubmit={handleAddInvoice}
          />
          <AddPurchaseOrderForm
              open={activeForm === 'purchase-order'}
              onOpenChange={(open) => !open && setActiveForm(null)}
              onSubmit={handleAddPurchaseOrder}
          />
        </div>
      </AppLayout>
  );
}
