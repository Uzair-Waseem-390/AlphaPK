import { api } from '@/config/api';

const qs = (p: Record<string, unknown> = {}) => {
  const s = new URLSearchParams(
    Object.fromEntries(Object.entries(p).filter(([,v]) => v != null).map(([k,v]) => [k, String(v)]))
  ).toString();
  return s ? `?${s}` : '';
};

export const purchasesApi = {
  categories: {
    getAll:  (p = {}) => api.get(`/categories/${qs(p)}`),
    create:  (data: unknown) => api.post('/categories/', data),
    update:  (id: number, data: unknown) => api.patch(`/categories/${id}/`, data),
    delete:  (id: number) => api.delete(`/categories/${id}/`),
  },
  shelves: {
    getAll:       (p = {}) => api.get(`/shelves/${qs(p)}`),
    getById:      (id: number) => api.get(`/shelves/${id}/`),
    create:       (data: unknown) => api.post('/shelves/', data),
    update:       (id: number, data: unknown) => api.patch(`/shelves/${id}/`, data),
    delete:       (id: number) => api.delete(`/shelves/${id}/`),
    getStock:     (shelfId: number, p = {}) => api.get(`/shelves/${shelfId}/stock/${qs(p)}`),
    getCandidates:(productId: number, search = '') =>
      api.get(`/shelves/candidates/?product_id=${productId}${search ? `&search=${search}` : ''}`),
    moveStock:    (data: unknown) => api.post('/shelves/move/', data),
    autoAllocate: (productId: number, quantity: number, excludeShelfIds: number[] = []) =>
      api.post('/shelves/auto-allocate/', { product_id: productId, quantity, exclude_shelf_ids: excludeShelfIds }),
  },
  suppliers: {
    getAll:              (p = {}) => api.get(`/suppliers/${qs(p)}`),
    getById:             (id: number) => api.get(`/suppliers/${id}/`),
    create:              (data: unknown) => api.post('/suppliers/', data),
    update:              (id: number, data: unknown) => api.patch(`/suppliers/${id}/`, data),
    delete:              (id: number) => api.delete(`/suppliers/${id}/`),
    getOutstanding:      (p = {}) => api.get(`/suppliers/outstanding/${qs(p)}`),
    getPayableSummary:   (id: number) => api.get(`/suppliers/${id}/payable-summary/`),
    getOutstandingOrders:(id: number) => api.get(`/suppliers/${id}/outstanding-orders/`),
  },
  products: {
    getAll:  (p = {}) => api.get(`/products/${qs(p)}`),
    create:  (data: unknown) => api.post('/products/', data),
    update:  (id: number, data: unknown) => api.patch(`/products/${id}/`, data),
    delete:  (id: number) => api.delete(`/products/${id}/`),
  },
  orders: {
    getAll:          (p = {}) => api.get(`/orders/${qs(p)}`),
    getDrafts:       (p = {}) => api.get(`/orders/drafts/${qs(p)}`),
    getConfirmed:    (p = {}) => api.get(`/orders/confirmed/${qs(p)}`),
    getOutstanding:  (p = {}) => api.get(`/orders/outstanding/${qs(p)}`),
    getById:         (id: number) => api.get(`/orders/${id}/`),
    create:          (data: unknown) => api.post('/orders/', data),
    update:          (id: number, data: unknown) => api.patch(`/orders/${id}/`, data),
    delete:          (id: number) => api.delete(`/orders/${id}/`),
    confirm:         (id: number) => api.post(`/orders/${id}/confirm/`),
    getPaymentSummary:(id: number) => api.get(`/orders/${id}/payment-summary/`),
    savePDF:         (id: number, data: unknown) => api.post(`/orders/${id}/pdf/save/`, data),
    getPDFs:         (id: number) => api.get(`/orders/${id}/pdf/`),
    deletePDF:       (pdfId: number) => api.delete(`/pdf/${pdfId}/`),
  },
  payments: {
    getAll:    (p = {}) => api.get(`/payments/${qs(p)}`),
    getByOrder:(orderId: number, p = {}) => api.get(`/orders/${orderId}/payments/${qs(p)}`),
    create:    (orderId: number, data: Record<string, unknown>) =>
      api.post(`/orders/${orderId}/payments/`, { order: orderId, ...data }),
    delete:    (id: number) => api.delete(`/payments/${id}/`),
  },
  returns: {
    getAll:    (p = {}) => api.get(`/returns/${qs(p)}`),
    getByOrder:(orderId: number, p = {}) => api.get(`/orders/${orderId}/returns/${qs(p)}`),
    create:    (orderId: number, data: unknown) =>
      api.post(`/orders/${orderId}/returns/`, { order_id: orderId, ...(data as object) }),
    accept:    (id: number) => api.post(`/returns/${id}/accept/`),
    update:    (id: number, data: unknown) => api.patch(`/returns/${id}/`, data),
    cancel:    (id: number) => api.delete(`/returns/${id}/`),
  },
  inventory: {
    getAll:       (p = {}) => api.get(`/inventory/${qs(p)}`),
    getStats:     () => api.get('/inventory/stats/'),
    getLowStock:  (p = {}) => api.get(`/inventory/low-stock/${qs(p)}`),
    getOutOfStock:(p = {}) => api.get(`/inventory/out-of-stock/${qs(p)}`),
    getByProduct: (id: number) => api.get(`/inventory/${id}/`),
  },
  lostInventory: {
    getAll:      (p = {}) => api.get(`/lost-inventory/${qs(p)}`),
    getById:     (id: number) => api.get(`/lost-inventory/${id}/`),
    create:      (data: unknown) => api.post('/lost-inventory/', data),
    fifoPreview: (productId: number, quantity: number) =>
      api.get(`/lost-inventory/fifo-preview/?product_id=${productId}&quantity=${quantity}`),
    markFound:   (itemId: number, quantity: number, shelfAllocations: unknown[] = []) =>
      api.post(`/lost-inventory/items/${itemId}/found/`, { quantity, shelf_allocations: shelfAllocations }),
  },
  purchaseItems: {
    setShelfAllocations: (id: number, allocations: unknown) =>
      api.post(`/purchase-items/${id}/shelf-allocations/`, { allocations }),
  },
};
