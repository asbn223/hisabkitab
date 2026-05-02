// Mock data for frontend development
// This simulates the Django backend responses

import type {
    Account,
    Transaction,
    FiscalYear,
    InventoryItem,
    Customer,
    Invoice,
    Supplier,
    PurchaseOrder,
    DashboardStats,
    TrialBalanceEntry,
    TaxRate, TaxType, PaymentMethod, SupplierPayment, BankAccount, AccountType, BankAccountType,
} from './types';

// Dashboard Stats
export const mockDashboardStats: DashboardStats = {
    total_revenue: '2847500.00',
    total_expenses: '1923450.00',
    net_profit: '924050.00',
    receivables: '456780.00',
    payables: '234560.00',
    cash_balance: '1234567.00',
    low_stock_count: 8,
    pending_invoices: 15,
    overdue_invoices: 3,
};

// Chart of Accounts
export const mockAccounts: Account[] = [
    // Assets
    { id: 1, code: '10000', name: 'Cash & Bank', name_nepali: 'नगद तथा बैंक', type: 'asset', is_system: true, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 2, code: '10100', name: 'Cash in Hand', name_nepali: 'हातमा नगद', type: 'asset', parent_id: 1, is_system: true, is_active: true, opening_balance: '50000', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 3, code: '10200', name: 'Bank Account - NMB', name_nepali: 'बैंक खाता - एनएमबी', type: 'asset', parent_id: 1, is_system: false, is_active: true, opening_balance: '500000', bank_name: 'NMB Bank', bank_account_number: '0123456789', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 4, code: '11000', name: 'Accounts Receivable', name_nepali: 'प्राप्य रकम', type: 'asset', is_system: true, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 5, code: '12000', name: 'Inventory', name_nepali: 'भण्डार', type: 'asset', is_system: true, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 6, code: '13000', name: 'Fixed Assets', name_nepali: 'स्थायी सम्पत्ति', type: 'asset', is_system: false, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },

    // Liabilities
    { id: 10, code: '20000', name: 'Accounts Payable', name_nepali: 'भुक्तानी योग्य', type: 'liability', is_system: true, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 11, code: '21000', name: 'VAT Payable', name_nepali: 'भ्याट तिर्नु पर्ने', type: 'liability', is_system: true, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 12, code: '22000', name: 'TDS Payable', name_nepali: 'टिडिएस तिर्नु पर्ने', type: 'liability', is_system: true, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 13, code: '23000', name: 'Bank Loan', name_nepali: 'बैंक ऋण', type: 'liability', is_system: false, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },

    // Equity
    { id: 20, code: '30000', name: 'Capital', name_nepali: 'पूँजी', type: 'equity', is_system: true, is_active: true, opening_balance: '1000000', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 21, code: '31000', name: 'Retained Earnings', name_nepali: 'संचित आम्दानी', type: 'equity', is_system: true, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },

    // Income
    { id: 30, code: '40000', name: 'Sales Revenue', name_nepali: 'बिक्री आय', type: 'income', is_system: true, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 31, code: '41000', name: 'Service Income', name_nepali: 'सेवा आय', type: 'income', is_system: false, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 32, code: '42000', name: 'Other Income', name_nepali: 'अन्य आय', type: 'income', is_system: false, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },

    // Expenses
    { id: 40, code: '50000', name: 'Cost of Goods Sold', name_nepali: 'बिक्री वस्तुको लागत', type: 'expense', is_system: true, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 41, code: '51000', name: 'Salaries & Wages', name_nepali: 'तलब तथा ज्याला', type: 'expense', is_system: false, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 42, code: '52000', name: 'Rent Expense', name_nepali: 'भाडा खर्च', type: 'expense', is_system: false, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 43, code: '53000', name: 'Utilities', name_nepali: 'उपयोगिता', type: 'expense', is_system: false, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 44, code: '54000', name: 'Office Supplies', name_nepali: 'कार्यालय सामग्री', type: 'expense', is_system: false, is_active: true, opening_balance: '0', created_at: '2024-01-01', updated_at: '2024-01-01' },
];

// Transactions
export const mockTransactions: Transaction[] = [
    {
        id: 1,
        reference_number: 'JV-2081-00001',
        date: '2024-04-15',
        bs_date: '2081-01-02',
        narration: 'Opening cash balance entry',
        status: 'posted',
        total_debit: '50000.00',
        total_credit: '50000.00',
        is_vat_applicable: false,
        vat_amount: '0.00',
        entries: [
            { id: 1, transaction_id: 1, account_id: 2, debit: '50000.00', credit: '0.00', created_at: '2024-04-15' },
            { id: 2, transaction_id: 1, account_id: 20, debit: '0.00', credit: '50000.00', created_at: '2024-04-15' },
        ],
        posted_at: '2024-04-15T10:00:00Z',
        posted_by: 'admin',
        created_at: '2024-04-15T09:00:00Z',
        updated_at: '2024-04-15T10:00:00Z',
    },
    {
        id: 2,
        reference_number: 'JV-2081-00002',
        date: '2024-04-16',
        bs_date: '2081-01-03',
        narration: 'Sales invoice #INV-001 - ABC Traders',
        status: 'posted',
        total_debit: '113000.00',
        total_credit: '113000.00',
        is_vat_applicable: true,
        vat_amount: '13000.00',
        entries: [
            { id: 3, transaction_id: 2, account_id: 4, debit: '113000.00', credit: '0.00', created_at: '2024-04-16' },
            { id: 4, transaction_id: 2, account_id: 30, debit: '0.00', credit: '100000.00', created_at: '2024-04-16' },
            { id: 5, transaction_id: 2, account_id: 11, debit: '0.00', credit: '13000.00', created_at: '2024-04-16' },
        ],
        posted_at: '2024-04-16T11:00:00Z',
        posted_by: 'admin',
        source_type: 'invoice',
        source_id: 1,
        created_at: '2024-04-16T10:30:00Z',
        updated_at: '2024-04-16T11:00:00Z',
    },
    {
        id: 3,
        reference_number: 'JV-2081-00003',
        date: '2024-04-18',
        bs_date: '2081-01-05',
        narration: 'Monthly rent payment to landlord',
        status: 'draft',
        total_debit: '25000.00',
        total_credit: '25000.00',
        is_vat_applicable: false,
        vat_amount: '0.00',
        entries: [
            { id: 6, transaction_id: 3, account_id: 42, debit: '25000.00', credit: '0.00', created_at: '2024-04-18' },
            { id: 7, transaction_id: 3, account_id: 3, debit: '0.00', credit: '25000.00', created_at: '2024-04-18' },
        ],
        created_at: '2024-04-18T14:00:00Z',
        updated_at: '2024-04-18T14:00:00Z',
    },
];

// Fiscal Years
export const mockFiscalYears: FiscalYear[] = [
    { id: 1, year_name: '2080/81', start_date: '2080-04-01', end_date: '2081-03-31', is_closed: true, closed_at: '2024-04-16T12:00:00Z', closed_by: 'admin', created_at: '2023-04-14' },
    { id: 2, year_name: '2081/82', start_date: '2081-04-01', end_date: '2082-03-31', is_closed: false, created_at: '2024-04-14' },
];

// Inventory Items
export const mockInventoryItems: InventoryItem[] = [
    {
        id: 1, code: 'SKU-001', barcode: '9861000000001', name: 'Laptop - Dell Inspiron 15', name_nepali: 'ल्यापटप - डेल इन्स्पिरन १५',
        description: '15.6 inch, Intel i5, 8GB RAM, 512GB SSD', category: 'Electronics', subcategory: 'Computers', brand: 'Dell',
        unit: 'Pcs', unit_nepali: 'थान', is_vat_applicable: true, vat_rate: '13.00',
        selling_price: '85000.00', purchase_price: '72000.00', standard_cost: '72000.00', min_selling_price: '80000.00', max_discount_percent: '10.00',
        stock_quantity: '15', reserved_quantity: '2', available_quantity: '13', reorder_level: '5', reorder_quantity: '10', max_stock_level: '50',
        warehouse_location: 'Main Warehouse', bin_location: 'A-1-01', valuation_method: 'average',
        is_active: true, is_sellable: true, is_purchasable: true, track_inventory: true,
        created_at: '2024-01-15', updated_at: '2024-04-18',
        alternate_unit: '', conversion_factor: '1',
    },
    {
        id: 2, code: 'SKU-002', barcode: '9861000000002', name: 'Printer - HP LaserJet Pro', name_nepali: 'प्रिन्टर - एचपी लेजरजेट प्रो',
        description: 'Mono Laser, WiFi, Duplex', category: 'Electronics', subcategory: 'Printers', brand: 'HP',
        unit: 'Pcs', unit_nepali: 'थान', is_vat_applicable: true, vat_rate: '13.00',
        selling_price: '35000.00', purchase_price: '28000.00', standard_cost: '28000.00', min_selling_price: '32000.00', max_discount_percent: '8.00',
        stock_quantity: '3', reserved_quantity: '0', available_quantity: '3', reorder_level: '5', reorder_quantity: '10', max_stock_level: '30',
        warehouse_location: 'Main Warehouse', bin_location: 'A-1-02', valuation_method: 'average',
        is_active: true, is_sellable: true, is_purchasable: true, track_inventory: true,
        created_at: '2024-01-15', updated_at: '2024-04-18',
        alternate_unit: '', conversion_factor: '1',
    },
    {
        id: 3, code: 'SKU-003', barcode: '9861000000003', name: 'Office Chair - Ergonomic', name_nepali: 'अफिस कुर्सी - एर्गोनोमिक',
        description: 'Mesh back, adjustable height, lumbar support', category: 'Furniture', subcategory: 'Chairs', brand: 'Generic',
        unit: 'Pcs', unit_nepali: 'थान', is_vat_applicable: true, vat_rate: '13.00',
        selling_price: '12000.00', purchase_price: '8500.00', standard_cost: '8500.00', min_selling_price: '10000.00', max_discount_percent: '15.00',
        stock_quantity: '25', reserved_quantity: '5', available_quantity: '20', reorder_level: '10', reorder_quantity: '20', max_stock_level: '100',
        warehouse_location: 'Main Warehouse', bin_location: 'B-2-01', valuation_method: 'average',
        is_active: true, is_sellable: true, is_purchasable: true, track_inventory: true,
        created_at: '2024-02-01', updated_at: '2024-04-18',
        alternate_unit: '', conversion_factor: '1',
    },
    {
        id: 4, code: 'SKU-004', barcode: '9861000000004', name: 'A4 Paper Ream', name_nepali: 'A4 पेपर रिम',
        description: '80 GSM, 500 sheets per ream', category: 'Stationery', subcategory: 'Paper', brand: 'JK Paper',
        unit: 'Ream', unit_nepali: 'रिम', is_vat_applicable: true, vat_rate: '13.00',
        selling_price: '650.00', purchase_price: '520.00', standard_cost: '520.00', min_selling_price: '600.00', max_discount_percent: '5.00',
        stock_quantity: '45', reserved_quantity: '10', available_quantity: '35', reorder_level: '50', reorder_quantity: '100', max_stock_level: '500',
        warehouse_location: 'Main Warehouse', bin_location: 'C-1-01', valuation_method: 'average',
        is_active: true, is_sellable: true, is_purchasable: true, track_inventory: true,
        created_at: '2024-01-20', updated_at: '2024-04-18',
        alternate_unit: 'Box', conversion_factor: '5',
    },
    {
        id: 5, code: 'SKU-005', barcode: '9861000000005', name: 'Mouse - Logitech Wireless', name_nepali: 'माउस - लोजीटेक वायरलेस',
        description: 'USB receiver, 1000 DPI', category: 'Electronics', subcategory: 'Accessories', brand: 'Logitech',
        unit: 'Pcs', unit_nepali: 'थान', is_vat_applicable: true, vat_rate: '13.00',
        selling_price: '1500.00', purchase_price: '1100.00', standard_cost: '1100.00', min_selling_price: '1300.00', max_discount_percent: '10.00',
        stock_quantity: '4', reserved_quantity: '0', available_quantity: '4', reorder_level: '10', reorder_quantity: '25', max_stock_level: '100',
        warehouse_location: 'Main Warehouse', bin_location: 'A-3-01', valuation_method: 'average',
        is_active: true, is_sellable: true, is_purchasable: true, track_inventory: true,
        created_at: '2024-02-10', updated_at: '2024-04-18',
        alternate_unit: '', conversion_factor: '1',
    },
];

// Customers
export const mockCustomers: Customer[] = [
    { id: 1, code: 'CUST-001', name: 'ABC Traders Pvt. Ltd.', name_nepali: 'एबीसी ट्रेडर्स प्रा.लि.', pan_number: '123456789', email: 'info@abctraders.com.np', phone: '01-4123456', mobile: '9841234567', address: 'Thamel, Kathmandu', city: 'Kathmandu', credit_limit: '500000.00', credit_days: 30, outstanding_balance: '113000.00', is_active: true, created_at: '2024-01-01', updated_at: '2024-04-18' },
    { id: 2, code: 'CUST-002', name: 'XYZ Enterprises', name_nepali: 'एक्सवाईजेड इन्टरप्राइजेज', pan_number: '987654321', email: 'contact@xyz.com.np', phone: '01-4567890', mobile: '9851234567', address: 'New Road, Kathmandu', city: 'Kathmandu', credit_limit: '300000.00', credit_days: 15, outstanding_balance: '45000.00', is_active: true, created_at: '2024-01-15', updated_at: '2024-04-18' },
    { id: 3, code: 'CUST-003', name: 'Nepal Trading Co.', name_nepali: 'नेपाल ट्रेडिङ कम्पनी', pan_number: '456789123', email: 'sales@nepaltrading.com', phone: '01-4789012', mobile: '9801234567', address: 'Lazimpat', city: 'Kathmandu', credit_limit: '200000.00', credit_days: 7, outstanding_balance: '0.00', is_active: true, created_at: '2024-02-01', updated_at: '2024-04-18' },
    { id: 4, code: 'CUST-004', name: 'Pokhara Suppliers', name_nepali: 'पोखरा सप्लायर्स', pan_number: '789123456', email: 'info@pokharasuppliers.com', phone: '061-520123', mobile: '9846123456', address: 'Lakeside', city: 'Pokhara', credit_limit: '150000.00', credit_days: 30, outstanding_balance: '78500.00', is_active: true, created_at: '2024-02-15', updated_at: '2024-04-18' },
];

// Invoices
export const mockInvoices: Invoice[] = [
    {
        id: 1, invoice_number: 'INV-2081-00001', customer_id: 1, date: '2024-04-16', bs_date: '2081-01-03', due_date: '2024-05-16',
        status: 'sent', subtotal: '100000.00', discount_amount: '0.00', vat_amount: '13000.00', total_amount: '113000.00',
        paid_amount: '0.00', balance_due: '113000.00', notes: 'Laptop purchase for office', terms: 'Payment due within 30 days',
        items: [
            { id: 1, invoice_id: 1, item_id: 1, description: 'Dell Inspiron 15 Laptop', quantity: '1', unit_price: '85000.00', discount_percent: '0', discount_amount: '0', vat_rate: '13.00', vat_amount: '11050.00', line_total: '96050.00' },
            { id: 2, invoice_id: 1, item_id: 5, description: 'Logitech Wireless Mouse', quantity: '10', unit_price: '1500.00', discount_percent: '0', discount_amount: '0', vat_rate: '13.00', vat_amount: '1950.00', line_total: '16950.00' },
        ],
        created_at: '2024-04-16', updated_at: '2024-04-16',
    },
    {
        id: 2, invoice_number: 'INV-2081-00002', customer_id: 2, date: '2024-04-17', bs_date: '2081-01-04', due_date: '2024-05-02',
        status: 'partial', subtotal: '50000.00', discount_amount: '2500.00', vat_amount: '6175.00', total_amount: '53675.00',
        paid_amount: '30000.00', balance_due: '23675.00', notes: 'Office furniture order',
        items: [
            { id: 3, invoice_id: 2, item_id: 3, description: 'Ergonomic Office Chair', quantity: '5', unit_price: '12000.00', discount_percent: '5', discount_amount: '3000.00', vat_rate: '13.00', vat_amount: '7410.00', line_total: '64410.00' },
        ],
        created_at: '2024-04-17', updated_at: '2024-04-18',
    },
    {
        id: 3, invoice_number: 'INV-2081-00003', customer_id: 3, date: '2024-04-18', bs_date: '2081-01-05', due_date: '2024-04-25',
        status: 'paid', subtotal: '6500.00', discount_amount: '0.00', vat_amount: '845.00', total_amount: '7345.00',
        paid_amount: '7345.00', balance_due: '0.00', notes: 'Stationery supplies',
        items: [
            { id: 4, invoice_id: 3, item_id: 4, description: 'A4 Paper Ream 80 GSM', quantity: '10', unit_price: '650.00', discount_percent: '0', discount_amount: '0', vat_rate: '13.00', vat_amount: '845.00', line_total: '7345.00' },
        ],
        created_at: '2024-04-18', updated_at: '2024-04-19',
    },
];

// Suppliers
export const mockSuppliers: Supplier[] = [
    { id: 1, code: 'SUP-001', name: 'Tech Distributors Nepal', name_nepali: 'टेक डिस्ट्रिब्युटर्स नेपाल', pan_number: '111222333', email: 'orders@techdist.com.np', phone: '01-5123456', mobile: '9823456789', address: 'Teku, Kathmandu', city: 'Kathmandu', credit_limit: '1000000.00', payment_terms: 45, outstanding_balance: '234560.00', is_active: true, created_at: '2024-01-01', updated_at: '2024-04-18' },
    { id: 2, code: 'SUP-002', name: 'Office Solutions Pvt. Ltd.', name_nepali: 'अफिस सोलुसन्स प्रा.लि.', pan_number: '444555666', email: 'supply@officesolutions.com', phone: '01-5234567', mobile: '9812345678', address: 'Tripureshwor', city: 'Kathmandu', credit_limit: '500000.00', payment_terms: 30, outstanding_balance: '0.00', is_active: true, created_at: '2024-01-15', updated_at: '2024-04-18' },
    { id: 3, code: 'SUP-003', name: 'Furniture World', name_nepali: 'फर्निचर वर्ल्ड', pan_number: '777888999', email: 'sales@furnitureworld.com.np', phone: '01-5345678', mobile: '9867890123', address: 'Balaju', city: 'Kathmandu', credit_limit: '300000.00', payment_terms: 30, outstanding_balance: '85000.00', is_active: true, created_at: '2024-02-01', updated_at: '2024-04-18' },
];

// Purchase Orders
export const mockPurchaseOrders: PurchaseOrder[] = [
    {
        id: 1, po_number: 'PO-2081-00001', supplier_id: 1, date: '2024-04-10', bs_date: '2080-12-28', expected_date: '2024-04-20',
        status: 'partial', subtotal: '720000.00', discount_amount: '0.00', vat_amount: '93600.00', total_amount: '813600.00',
        notes: 'Laptop stock replenishment',
        items: [
            { id: 1, purchase_order_id: 1, item_id: 1, description: 'Dell Inspiron 15 Laptop', quantity: '10', received_quantity: '5', unit_price: '72000.00', vat_rate: '13.00', vat_amount: '93600.00', line_total: '813600.00' },
        ],
        created_at: '2024-04-10', updated_at: '2024-04-15',
    },
    {
        id: 2, po_number: 'PO-2081-00002', supplier_id: 2, date: '2024-04-12', bs_date: '2080-12-30', expected_date: '2024-04-18',
        status: 'received', subtotal: '52000.00', discount_amount: '0.00', vat_amount: '6760.00', total_amount: '58760.00',
        notes: 'Paper and stationery stock',
        items: [
            { id: 2, purchase_order_id: 2, item_id: 4, description: 'A4 Paper Ream 80 GSM', quantity: '100', received_quantity: '100', unit_price: '520.00', vat_rate: '13.00', vat_amount: '6760.00', line_total: '58760.00' },
        ],
        created_at: '2024-04-12', updated_at: '2024-04-18',
    },
];

// Trial Balance
export const mockTrialBalance: TrialBalanceEntry[] = [
    { account_code: '10100', account_name: 'Cash in Hand', account_type: 'asset', debit: '50000.00', credit: '0.00' },
    { account_code: '10200', account_name: 'Bank Account - NMB', account_type: 'asset', debit: '475000.00', credit: '0.00' },
    { account_code: '11000', account_name: 'Accounts Receivable', account_type: 'asset', debit: '113000.00', credit: '0.00' },
    { account_code: '12000', account_name: 'Inventory', account_type: 'asset', debit: '850000.00', credit: '0.00' },
    { account_code: '20000', account_name: 'Accounts Payable', account_type: 'liability', debit: '0.00', credit: '234560.00' },
    { account_code: '21000', account_name: 'VAT Payable', account_type: 'liability', debit: '0.00', credit: '13000.00' },
    { account_code: '30000', account_name: 'Capital', account_type: 'equity', debit: '0.00', credit: '1000000.00' },
    { account_code: '40000', account_name: 'Sales Revenue', account_type: 'income', debit: '0.00', credit: '100000.00' },
    { account_code: '52000', account_name: 'Rent Expense', account_type: 'expense', debit: '25000.00', credit: '0.00' },
];

// Monthly Revenue Data for Charts
export const mockMonthlyRevenue = [
    { month: 'Baisakh', revenue: 285000, expenses: 195000 },
    { month: 'Jestha', revenue: 320000, expenses: 210000 },
    { month: 'Ashadh', revenue: 295000, expenses: 185000 },
    { month: 'Shrawan', revenue: 410000, expenses: 275000 },
    { month: 'Bhadra', revenue: 385000, expenses: 245000 },
    { month: 'Ashwin', revenue: 450000, expenses: 290000 },
    { month: 'Kartik', revenue: 520000, expenses: 340000 },
    { month: 'Mangsir', revenue: 480000, expenses: 310000 },
    { month: 'Poush', revenue: 395000, expenses: 255000 },
    { month: 'Magh', revenue: 365000, expenses: 230000 },
    { month: 'Falgun', revenue: 410000, expenses: 265000 },
    { month: 'Chaitra', revenue: 445000, expenses: 285000 },
];

// Account Type Distribution
export const mockAccountTypeDistribution = [
    { name: 'Assets', value: 1488000, fill: 'var(--chart-1)' },
    { name: 'Liabilities', value: 247560, fill: 'var(--chart-4)' },
    { name: 'Equity', value: 1000000, fill: 'var(--chart-2)' },
    { name: 'Income', value: 100000, fill: 'var(--chart-3)' },
    { name: 'Expenses', value: 25000, fill: 'var(--chart-5)' },
];

// Tax Rates

// Mock data aligned to backend tax types
export const mockTaxRates: TaxRate[] = [
    {
        id: 1,
        name: "Standard VAT",
        tax_type: "vat",
        rate: "13.00",
        description: "Nepal standard VAT rate as per IRD",
        is_active: true,
        is_default: true,
    },
    {
        id: 2,
        name: "Excise Duty",
        tax_type: "excise",
        rate: "15.00",
        description: "Excise duty on applicable goods",
        is_active: true,
        is_default: false,
    },
    {
        id: 3,
        name: "Customs Duty",
        tax_type: "customs",
        rate: "10.00",
        description: "Import customs duty",
        is_active: false,
        is_default: false,
    },
    {
        id: 4,
        name: "TDS - Contract Payments",
        tax_type: "tds_other",
        rate: "5.00",
        description: "Section 88 - Contract Payments",
        is_active: true,
        is_default: false,
        section_code: "88",
        threshold_amount: "50000.00",
    },
    {
        id: 5,
        name: "TDS - Salary",
        tax_type: "tds_salary",
        rate: "0.00", // Progressive rate, set per slab
        description: "Section 92 - Salary/Wages TDS",
        is_active: true,
        is_default: false,
        section_code: "92",
    },
];

// Tax type display labels (matches backend TAX_TYPES)
export const TAX_TYPE_LABELS: Record<TaxType, string> = {
    vat: "VAT",
    tds_salary: "TDS - Salary",
    tds_other: "TDS - Other",
    income_tax: "Income Tax",
    excise: "Excise Duty",
    customs: "Customs Duty",
};
// Recent Activity
export const mockRecentActivity = [
    { id: 1, type: 'invoice', action: 'Invoice INV-2081-00003 marked as paid', user: 'Admin', timestamp: '2024-04-19T10:30:00Z' },
    { id: 2, type: 'transaction', action: 'Transaction JV-2081-00003 created', user: 'Admin', timestamp: '2024-04-18T14:00:00Z' },
    { id: 3, type: 'purchase', action: 'GRN received for PO-2081-00002', user: 'Admin', timestamp: '2024-04-18T11:00:00Z' },
    { id: 4, type: 'invoice', action: 'Payment received for INV-2081-00002', user: 'Admin', timestamp: '2024-04-18T09:30:00Z' },
    { id: 5, type: 'inventory', action: 'Stock adjustment for SKU-004', user: 'Admin', timestamp: '2024-04-17T16:00:00Z' },
];


// ----- Mock Data -----

export const MOCK_PAYMENTS: SupplierPayment[] = [
    {
        id: 1,
        supplier_id: 1,
        supplier_name: 'Himalayan Traders Pvt. Ltd.',
        bill_id: 1,
        bill_number: 'BILL-208001-00001',
        date: '2024-04-15',
        bs_date: '2081-01-02',
        amount: '125000.00',
        method: 'bank_transfer',
        reference_number: 'TXN-20240415-001',
        notes: 'Full payment for April supplies',
        created_at: '2024-04-15T10:30:00Z',
    },
    {
        id: 2,
        supplier_id: 2,
        supplier_name: 'Kathmandu Office Supplies',
        bill_id: 2,
        bill_number: 'BILL-208001-00002',
        date: '2024-04-18',
        bs_date: '2081-01-05',
        amount: '45500.00',
        method: 'cheque',
        reference_number: 'CHQ-001234',
        notes: '',
        created_at: '2024-04-18T14:00:00Z',
    },
    {
        id: 3,
        supplier_id: 3,
        supplier_name: 'Nepal Paper Products',
        bill_id: 3,
        bill_number: 'BILL-208001-00003',
        date: '2024-04-20',
        bs_date: '2081-01-07',
        amount: '18750.00',
        method: 'cash',
        reference_number: '',
        notes: 'Petty cash payment',
        created_at: '2024-04-20T09:15:00Z',
    },
    {
        id: 4,
        supplier_id: 1,
        supplier_name: 'Himalayan Traders Pvt. Ltd.',
        bill_id: 4,
        bill_number: 'BILL-208001-00004',
        date: '2024-04-22',
        bs_date: '2081-01-09',
        amount: '67800.00',
        method: 'bank_transfer',
        reference_number: 'TXN-20240422-002',
        notes: 'Partial payment - balance pending',
        created_at: '2024-04-22T11:00:00Z',
    },
];

export const MOCK_SUPPLIERS = [
    { id: 1, name: 'Himalayan Traders Pvt. Ltd.' },
    { id: 2, name: 'Kathmandu Office Supplies' },
    { id: 3, name: 'Nepal Paper Products' },
];

export const MOCK_BILLS = [
    { id: 1, bill_number: 'BILL-208001-00001', supplier_id: 1, amount_due: '0.00' },
    { id: 2, bill_number: 'BILL-208001-00002', supplier_id: 2, amount_due: '0.00' },
    { id: 3, bill_number: 'BILL-208001-00003', supplier_id: 3, amount_due: '0.00' },
    { id: 5, bill_number: 'BILL-208001-00005', supplier_id: 1, amount_due: '89000.00' },
];

// ----- Helpers -----

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
    cash: 'Cash',
    bank_transfer: 'Bank Transfer',
    cheque: 'Cheque',
    esewa: 'eSewa',
    khalti: 'Khalti',
    connectips: 'ConnectIPS',
};

export const PAYMENT_METHOD_COLORS: Record<PaymentMethod, string> = {
    cash: 'bg-green-100 text-green-800',
    bank_transfer: 'bg-blue-100 text-blue-800',
    cheque: 'bg-purple-100 text-purple-800',
    esewa: 'bg-orange-100 text-orange-800',
    khalti: 'bg-violet-100 text-violet-800',
    connectips: 'bg-teal-100 text-teal-800',
};



// ----- Mock Data -----

export const MOCK_ACCOUNTS: BankAccount[] = [
    {
        id: 1,
        account_name: 'Main Current Account',
        bank_name: 'Nepal Investment Bank',
        branch: 'New Road, Kathmandu',
        account_number: '0012345678901',
        account_type: 'current',
        currency: 'NPR',
        opening_balance: '500000.00',
        current_balance: '1245800.50',
        is_active: true,
        is_default: true,
        statement_format: 'nibl',
    },
    {
        id: 2,
        account_name: 'Savings Account',
        bank_name: 'Nabil Bank',
        branch: 'Durbar Marg, Kathmandu',
        account_number: '0098765432100',
        account_type: 'savings',
        currency: 'NPR',
        opening_balance: '200000.00',
        current_balance: '387450.00',
        is_active: true,
        is_default: false,
        statement_format: 'nabil',
    },
    {
        id: 3,
        account_name: 'eSewa Wallet',
        bank_name: 'eSewa',
        branch: '',
        account_number: '9841000000',
        account_type: 'wallet',
        currency: 'NPR',
        opening_balance: '0.00',
        current_balance: '45000.00',
        is_active: true,
        is_default: false,
        statement_format: 'csv',
    },
    {
        id: 4,
        account_name: 'Fixed Deposit',
        bank_name: 'Sanima Bank',
        branch: 'Putalisadak',
        account_number: '0056789012300',
        account_type: 'fixed',
        currency: 'NPR',
        opening_balance: '1000000.00',
        current_balance: '1085000.00',
        is_active: true,
        is_default: false,
        statement_format: 'sanima',
    },
];

// ----- Helpers -----

export const ACCOUNT_TYPE_LABELS: Record<BankAccountType, string> = {
    current: 'Current',
    savings: 'Savings',
    fixed: 'Fixed Deposit',
    wallet: 'Digital Wallet',
    foreign: 'Foreign Currency',
};

export const ACCOUNT_TYPE_COLORS: Record<BankAccountType, string> = {
    current: 'bg-blue-100 text-blue-800',
    savings: 'bg-green-100 text-green-800',
    fixed: 'bg-purple-100 text-purple-800',
    wallet: 'bg-orange-100 text-orange-800',
    foreign: 'bg-teal-100 text-teal-800',
};

export const STATEMENT_FORMATS = [
    { value: 'csv', label: 'CSV' },
    { value: 'excel', label: 'Excel' },
    { value: 'nabil', label: 'Nabil Bank' },
    { value: 'nibl', label: 'NIBL' },
    { value: 'sanima', label: 'Sanima Bank' },
    { value: 'global_ime', label: 'Global IME' },
];
