import { api } from '@/config/api';
const qs=(p:Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const reportsApi = {
  invoices:           (p={})=>api.get(`/reports/invoices/${qs(p)}`),
  cashCollected:      (p={})=>api.get(`/reports/cash-collected/${qs(p)}`),
  expenses:           (p={})=>api.get(`/reports/expenses/${qs(p)}`),
  lostInventory:      (p={})=>api.get(`/reports/lost-inventory/${qs(p)}`),
  purchaseReturns:    (p={})=>api.get(`/reports/purchase-returns/${qs(p)}`),
  customerReturns:    (p={})=>api.get(`/reports/customer-returns/${qs(p)}`),
  profitMargin:       (p={})=>api.get(`/reports/profit-margin/${qs(p)}`),
  inventoryValuation: (p={})=>api.get(`/reports/inventory-valuation/${qs(p)}`),
  salesTaxInput:      (p={})=>api.get(`/reports/sales-tax/input/${qs(p)}`),
  salesTaxOutput:     (p={})=>api.get(`/reports/sales-tax/output/${qs(p)}`),
  recurringExpenses:  (p={})=>api.get(`/reports/recurring-expenses/${qs(p)}`),
  netProfit:          (p={})=>api.get(`/reports/net-profit/${qs(p)}`),
  assetDepreciation:  (p={})=>api.get(`/reports/asset-depreciation/${qs(p)}`),
  stockMovement:      (p={})=>api.get(`/reports/stock-movement/${qs(p)}`),
  creditCustomers:    (p={})=>api.get(`/reports/credit-customers/${qs(p)}`),
};
