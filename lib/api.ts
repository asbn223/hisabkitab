// API Configuration for Hisabkitab
// This connects to the Django REST Framework backend

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

interface RequestOptions extends RequestInit {
    params?: Record<string, string | number | boolean | undefined>;
}

class ApiClient {
    private readonly baseUrl: string;
    private token: string | null = null;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    setToken(token: string | null) {
        this.token = token;
    }

    private buildUrl(endpoint: string, params?: Record<string, string | number | boolean | undefined>): string {
        const url = new URL(`${this.baseUrl}${endpoint}`);
        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                if (value !== undefined) {
                    url.searchParams.append(key, String(value));
                }
            });
        }
        return url.toString();
    }

    private async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
        const { params, ...fetchOptions } = options;
        const url = this.buildUrl(endpoint, params);

        const headers: HeadersInit = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        if (this.token) {
            (headers as Record<string, string>)['Authorization'] = `Bearer ${this.token}`;
        }

        const response = await fetch(url, {
            ...fetchOptions,
            headers,
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ error: 'Request failed' }));
            throw new Error(error.error || error.detail || 'Request failed');
        }

        return response.json();
    }

    async get<T>(endpoint: string, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
        return this.request<T>(endpoint, { method: 'GET', params });
    }

    async post<T>(endpoint: string, data?: unknown): Promise<T> {
        return this.request<T>(endpoint, {
            method: 'POST',
            body: data ? JSON.stringify(data) : undefined,
        });
    }

    async put<T>(endpoint: string, data: unknown): Promise<T> {
        return this.request<T>(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async patch<T>(endpoint: string, data: unknown): Promise<T> {
        return this.request<T>(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(data),
        });
    }

    async delete<T>(endpoint: string): Promise<T> {
        return this.request<T>(endpoint, { method: 'DELETE' });
    }
}

export const api = new ApiClient(API_BASE_URL);

// API Endpoints
export const endpoints = {
    // Accounts
    accounts: '/accounts/accounts/',
    accountDetail: (id: number) => `/accounts/accounts/${id}/`,
    accountLedger: (id: number) => `/accounts/accounts/${id}/ledger/`,
    balanceSheet: '/accounts/accounts/balance_sheet/',
    profitLoss: '/accounts/accounts/profit_loss/',

    // Transactions
    transactions: '/accounts/transactions/',
    transactionDetail: (id: number) => `/accounts/transactions/${id}/`,
    transactionPost: (id: number) => `/accounts/transactions/${id}/post/`,
    transactionCancel: (id: number) => `/accounts/transactions/${id}/cancel/`,
    trialBalance: '/accounts/transactions/trial_balance/',

    // Ledger
    ledger: '/accounts/ledger/',

    // Fiscal Years
    fiscalYears: '/accounts/fiscal-years/',
    fiscalYearDetail: (id: number) => `/accounts/fiscal-years/${id}/`,
    fiscalYearClose: (id: number) => `/accounts/fiscal-years/${id}/close/`,

    // Inventory
    inventoryItems: '/inventory/items/',
    inventoryItemDetail: (id: number) => `/inventory/items/${id}/`,
    inventoryItemMovements: (id: number) => `/inventory/items/${id}/movements/`,
    inventoryItemAdjust: (id: number) => `/inventory/items/${id}/adjust/`,
    lowStock: '/inventory/items/low_stock/',
    inventoryCategories: '/inventory/items/categories/',
    inventoryValuation: '/inventory/items/valuation/',
    stockMovements: '/inventory/movements/',
    stockReservations: '/inventory/reservations/',
    inventoryCounts: '/inventory/counts/',

    // Sales / Customers
    customers: '/sales/customers/',
    customerDetail: (id: number) => `/sales/customers/${id}/`,
    invoices: '/sales/invoices/',
    invoiceDetail: (id: number) => `/sales/invoices/${id}/`,
    invoicePayments: '/sales/payments/',
    creditNotes: '/sales/credit-notes/',

    // Purchases / Suppliers
    suppliers: '/purchases/suppliers/',
    supplierDetail: (id: number) => `/purchases/suppliers/${id}/`,
    purchaseRequisitions: '/purchases/requisitions/',
    purchaseOrders: '/purchases/purchase-orders/',
    purchaseOrderDetail: (id: number) => `/purchases/purchase-orders/${id}/`,
    goodsReceiptNotes: '/purchases/grns/',
    supplierBills: '/purchases/supplier-bills/',
    supplierPayments: '/purchases/supplier-payments/',

    // Payments
    paymentGateways: '/payments/gateways/',
    paymentTransactions: '/payments/transactions/',
    bankAccounts: '/payments/bank-accounts/',
    bankStatements: '/payments/bank-statements/',

    // Tax
    taxConfig: '/tax/config/',
    taxPeriods: '/tax/periods/',
    vatReturns: '/tax/vat-returns/',
    vatTransactions: '/tax/vat-transactions/',
    tdsSections: '/tax/tds-sections/',
    tdsDeductions: '/tax/tds-deductions/',
    tdsReturns: '/tax/tds-returns/',
    taxDeposits: '/tax/deposits/',
    taxCertificates: '/tax/certificates/',

    // Reports
    reports: '/reports/reports/',
    savedReports: '/reports/saved/',
    reportExports: '/reports/exports/',

    // Tenants
    tenants: '/tenants/',
    tenantDetail: (id: number) => `/tenants/${id}/`,
    tenantUsers: '/tenants/users/',
};

// SWR fetcher
export const fetcher = <T>(url: string): Promise<T> => api.get<T>(url);
