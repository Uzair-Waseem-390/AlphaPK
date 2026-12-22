import { api } from '@/config/api';

const qs = (p: Record<string, unknown> = {}) => {
  const s = new URLSearchParams(
    Object.fromEntries(Object.entries(p).filter(([,v]) => v != null).map(([k,v]) => [k, String(v)]))
  ).toString();
  return s ? `?${s}` : '';
};

export const billingApi = {
  customers: {
    getAll:              (p = {}) => api.get(`/billing/customers/${qs(p)}`),
    getOutstanding:      (p = {}) => api.get(`/billing/customers/outstanding/${qs(p)}`),
    getOutstandingSummary:(id: number) => api.get(`/billing/customers/${id}/outstanding/`),
    getById:             (id: number) => api.get(`/billing/customers/${id}/`),
    create:              (data: unknown) => api.post('/billing/customers/', data),
    update:              (id: number, data: unknown) => api.patch(`/billing/customers/${id}/`, data),
    delete:              (id: number) => api.delete(`/billing/customers/${id}/`),
  },
  invoices: {
    getAll:         (p = {}) => api.get(`/billing/invoices/${qs(p)}`),
    getDrafts:      (p = {}) => api.get(`/billing/invoices/drafts/${qs(p)}`),
    getConfirmed:   (p = {}) => api.get(`/billing/invoices/confirmed/${qs(p)}`),
    getOutstanding: (p = {}) => api.get(`/billing/invoices/outstanding/${qs(p)}`),
    getDue:         (p = {}) => api.get(`/billing/invoices/due/${qs(p)}`),
    getSummary:     (p = {}) => api.get(`/billing/invoices/summary/${qs(p)}`),
    getSearch:      (p = {}) => api.get(`/billing/invoices/search/${qs(p)}`),
    getById:        (id: number) => api.get(`/billing/invoices/${id}/`),
    create:         (data: unknown) => api.post('/billing/invoices/', data),
    update:         (id: number, data: unknown) => api.patch(`/billing/invoices/${id}/`, data),
    delete:         (id: number) => api.delete(`/billing/invoices/${id}/`),
    confirm:        (id: number) => api.post(`/billing/invoices/${id}/confirm/`),
    getPaymentSummary:(id: number) => api.get(`/billing/invoices/${id}/payment-summary/`),
    updateDueDate:  (id: number, date: string) => api.patch(`/billing/invoices/${id}/due-date/`, { payment_due_date: date }),
    savePDF:        (id: number, data: unknown) => api.post(`/billing/invoices/${id}/pdf/save/`, data),
    getPDFs:        (id: number) => api.get(`/billing/invoices/${id}/pdf/`),
    deletePDF:      (pdfId: number) => api.delete(`/billing/pdf/${pdfId}/`),
  },
  payments: {
    getAll:     (p = {}) => api.get(`/billing/payments/${qs(p)}`),
    getById:    (id: number) => api.get(`/billing/payments/${id}/`),
    getByInvoice:(invoiceId: number, p = {}) => api.get(`/billing/invoices/${invoiceId}/payments/${qs(p)}`),
    create:     (invoiceId: number, data: Record<string, unknown>) =>
      api.post(`/billing/invoices/${invoiceId}/payments/`, { invoice: invoiceId, ...data }),
    delete:     (id: number) => api.delete(`/billing/payments/${id}/`),
  },
  returns: {
    getAll:     (p = {}) => api.get(`/billing/returns/${qs(p)}`),
    getByInvoice:(invoiceId: number, p = {}) => api.get(`/billing/invoices/${invoiceId}/returns/${qs(p)}`),
    create:     (invoiceId: number, data: unknown) =>
      api.post(`/billing/invoices/${invoiceId}/returns/`, { invoice_id: invoiceId, ...(data as object) }),
    accept:     (id: number) => api.post(`/billing/returns/${id}/accept/`),
    update:     (id: number, data: unknown) => api.patch(`/billing/returns/${id}/`, data),
    cancel:     (id: number) => api.delete(`/billing/returns/${id}/`),
  },
  shelves: {
    getCandidates: (productId: number, search = '') =>
      api.get(`/billing/shelves/candidates/?product_id=${productId}${search ? `&search=${search}` : ''}`),
    autoAllocate: (productId: number, quantity: number, excludeShelfIds: number[] = []) =>
      api.post('/billing/shelves/auto-allocate/', { product_id: productId, quantity, exclude_shelf_ids: excludeShelfIds }),
  },
  invoiceItems: {
    setShelfAllocations: (id: number, allocations: unknown) =>
      api.post(`/billing/invoice-items/${id}/shelf-allocations/`, { allocations }),
  },
  returnItems: {
    setShelfAllocations: (id: number, allocations: unknown) =>
      api.post(`/billing/return-items/${id}/shelf-allocations/`, { allocations }),
  },
  getAvailableQuantity: (productId: number, excludeInvoiceId?: number) =>
    api.get(`/billing/available-quantity/${productId}/${excludeInvoiceId ? `?exclude_invoice_id=${excludeInvoiceId}` : ''}`),
};
