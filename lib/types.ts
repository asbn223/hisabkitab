// Core Types for Hisabkitab Accounting System

// Account Types
export type AccountType = 'asset' | 'liability' | 'equity' | 'income' | 'expense';

export interface Account {
    id: number;
    code: string;
    name: string;
    name_nepali?: string;
    type: AccountType;
    parent_id?: number;
    parent?: Account;
    children?: Account[];
    is_system: boolean;
    is_active: boolean;
    description?: string;
    opening_balance: string;
    bank_name?: string;
    bank_account_number?: string;
    created_at: string;
    updated_at: string;
}

// Transaction Types
export type TransactionStatus = 'draft' | 'posted' | 'cancelled';

export interface Transaction {
    id: number;
    reference_number: string;
    date: string;
    bs_date: string;
    narration: string;
    status: TransactionStatus;
    total_debit: string;
    total_credit: string;
    is_vat_applicable: boolean;
    vat_amount: string;
    entries: LedgerEntry[];
    created_by?: number;
    posted_at?: string;
    posted_by?: string;
    cancelled_at?: string;
    cancelled_by?: string;
    cancellation_reason?: string;
    source_type?: string;
    source_id?: number;
    created_at: string;
    updated_at: string;
}

export interface LedgerEntry {
    id: number;
    transaction_id: number;
    account_id: number;
    account?: Account;
    debit: string;
    credit: string;
    description?: string;
    created_at: string;
}

// Fiscal Year
export interface FiscalYear {
    id: number;
    year_name: string;
    start_date: string;
    end_date: string;
    is_closed: boolean;
    closed_at?: string;
    closed_by?: string;
    created_at: string;
}

// Inventory Types
export type ValuationMethod = 'fifo' | 'lifo' | 'average' | 'standard';
export type MovementType =
    | 'receipt' | 'issue' | 'adjustment'
    | 'transfer_in' | 'transfer_out'
    | 'return_in' | 'return_out'
    | 'production_in' | 'production_out' | 'damage';

export interface InventoryItem {
    id: number;
    code: string;
    barcode?: string;
    name: string;
    name_nepali?: string;
    description?: string;
    category?: string;
    subcategory?: string;
    brand?: string;
    unit: string;
    unit_nepali?: string;
    alternate_unit?: string;
    conversion_factor: string;
    is_vat_applicable: boolean;
    vat_rate: string;
    selling_price: string;
    purchase_price: string;
    standard_cost: string;
    min_selling_price: string;
    max_discount_percent: string;
    stock_quantity: string;
    reserved_quantity: string;
    available_quantity: string;
    reorder_level: string;
    reorder_quantity: string;
    max_stock_level: string;
    warehouse_location?: string;
    bin_location?: string;
    valuation_method: ValuationMethod;
    is_active: boolean;
    is_sellable: boolean;
    is_purchasable: boolean;
    track_inventory: boolean;
    image_url?: string;
    created_at: string;
    updated_at: string;
}

export interface StockMovement {
    id: number;
    item_id: number;
    item?: InventoryItem;
    movement_type: MovementType;
    reference_number: string;
    date: string;
    bs_date: string;
    quantity: string;
    unit_cost: string;
    total_cost: string;
    balance_after: string;
    notes?: string;
    source_type?: string;
    source_id?: number;
    created_by?: string;
    created_at: string;
}

// Customer & Invoice Types
export interface Customer {
    id: number;
    code: string;
    name: string;
    name_nepali?: string;
    pan_number?: string;
    email?: string;
    phone?: string;
    mobile?: string;
    address?: string;
    city?: string;
    credit_limit: string;
    credit_days: number;
    outstanding_balance: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'partial' | 'overdue' | 'cancelled';

export interface Invoice {
    id: number;
    invoice_number: string;
    customer_id: number;
    customer?: Customer;
    date: string;
    bs_date: string;
    due_date: string;
    status: InvoiceStatus;
    subtotal: string;
    discount_amount: string;
    vat_amount: string;
    total_amount: string;
    paid_amount: string;
    balance_due: string;
    notes?: string;
    terms?: string;
    items: InvoiceItem[];
    created_at: string;
    updated_at: string;
}

export interface InvoiceItem {
    id: number;
    invoice_id: number;
    item_id: number;
    item?: InventoryItem;
    description?: string;
    quantity: string;
    unit_price: string;
    discount_percent: string;
    discount_amount: string;
    vat_rate: string;
    vat_amount: string;
    line_total: string;
}

// Supplier & Purchase Types
export interface Supplier {
    id: number;
    code: string;
    name: string;
    name_nepali?: string;
    pan_number?: string;
    email?: string;
    phone?: string;
    mobile?: string;
    address?: string;
    city?: string;
    credit_limit: string;
    payment_terms: number;
    outstanding_balance: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export type PurchaseOrderStatus = 'draft' | 'submitted' | 'approved' | 'partial' | 'received' | 'cancelled';

export interface PurchaseOrder {
    id: number;
    po_number: string;
    supplier_id: number;
    supplier?: Supplier;
    date: string;
    bs_date: string;
    expected_date?: string;
    status: PurchaseOrderStatus;
    subtotal: string;
    discount_amount: string;
    vat_amount: string;
    total_amount: string;
    notes?: string;
    items: PurchaseOrderItem[];
    created_at: string;
    updated_at: string;
}

export interface PurchaseOrderItem {
    id: number;
    purchase_order_id: number;
    item_id: number;
    item?: InventoryItem;
    description?: string;
    quantity: string;
    received_quantity: string;
    unit_price: string;
    vat_rate: string;
    vat_amount: string;
    line_total: string;
}

// Tax Types
export type TaxType = 'vat' | 'tds_salary' | 'tds_other' | 'income_tax' | 'excise' | 'customs';

export interface TaxRate {
    id: number;
    name: string;           // Display name (e.g., "VAT 13%", "TDS Section 88")
    tax_type: TaxType;      // Renamed from 'type' to match backend
    rate: string;            // Kept as string for form handling, backend stores as Decimal
    description?: string;
    is_active: boolean;      // Matches TDSSection.is_active
    is_default: boolean;     // Frontend-only flag for UI default selection
    section_code?: string;   // For TDS types: '88', '89', '90', etc. (matches TDSSection.section_code)
    threshold_amount?: string; // Matches TDSSection.threshold_amount
}

export interface VATReturn {
    id: number;
    period_start: string;
    period_end: string;
    sales_vat: string;
    purchase_vat: string;
    net_vat: string;
    status: 'draft' | 'filed' | 'paid';
    filed_at?: string;
    created_at: string;
}

// Report Types
export interface TrialBalanceEntry {
    account_code: string;
    account_name: string;
    account_type: AccountType;
    debit: string;
    credit: string;
}

export interface BalanceSheetData {
    as_of: string;
    assets: { code: string; name: string; balance: string }[];
    total_assets: string;
    liabilities: { code: string; name: string; balance: string }[];
    total_liabilities: string;
    equity: { code: string; name: string; balance: string }[];
    total_equity: string;
    liabilities_plus_equity: string;
}

export interface ProfitLossData {
    from_date: string;
    to_date: string;
    income: { code: string; name: string; amount: string }[];
    total_income: string;
    expenses: { code: string; name: string; amount: string }[];
    total_expenses: string;
    net_profit: string;
    is_profit: boolean;
}

// Dashboard Stats
export interface DashboardStats {
    total_revenue: string;
    total_expenses: string;
    net_profit: string;
    receivables: string;
    payables: string;
    cash_balance: string;
    low_stock_count: number;
    pending_invoices: number;
    overdue_invoices: number;
}

// API Response Types
export interface PaginatedResponse<T> {
    count: number;
    next?: string;
    previous?: string;
    results: T[];
}

export interface ApiError {
    error: string;
    detail?: string;
}


// ----- Types -----

export type PaymentMethod = 'cash' | 'bank_transfer' | 'cheque' | 'esewa' | 'khalti' | 'connectips';

export interface SupplierPayment {
    id: number;
    supplier_name: string;
    supplier_id: number;
    bill_number: string;
    bill_id: number;
    date: string;
    bs_date: string;
    amount: string;
    method: PaymentMethod;
    reference_number: string;
    notes: string;
    created_at: string;
}

// ----- Types -----

export type BankAccountType = 'current' | 'savings' | 'fixed' | 'wallet' | 'foreign';

export interface BankAccount {
    id: number;
    account_name: string;
    bank_name: string;
    branch: string;
    account_number: string;
    account_type: BankAccountType;
    currency: string;
    opening_balance: string;
    current_balance: string;
    is_active: boolean;
    is_default: boolean;
    statement_format: string;
}
