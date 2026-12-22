import { api } from '@/config/api';
const qs=(p:Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const cashManagementApi = {
  getStats: ()=>api.get('/cash-management/stats/'),
  adjustments: {
    getAll:  (p={})=>api.get(`/cash-management/adjustments/${qs(p)}`),
    getById: (id:number)=>api.get(`/cash-management/adjustments/${id}/`),
    create:  (data:unknown)=>api.post('/cash-management/adjustments/',data),
    delete:  (id:number)=>api.delete(`/cash-management/adjustments/${id}/`),
  },
  investors: {
    getAll:             (p={})=>api.get(`/cash-management/investors/${qs(p)}`),
    getById:            (id:number)=>api.get(`/cash-management/investors/${id}/`),
    create:             (data:unknown)=>api.post('/cash-management/investors/',data),
    update:             (id:number,data:unknown)=>api.patch(`/cash-management/investors/${id}/`,data),
    delete:             (id:number)=>api.delete(`/cash-management/investors/${id}/`),
    getValuationEntries:(p={})=>api.get(`/cash-management/investors/valuation-entries/${qs(p)}`),
  },
  investorTransactions: {
    getAll:  (p={})=>api.get(`/cash-management/investor-transactions/${qs(p)}`),
    getById: (id:number)=>api.get(`/cash-management/investor-transactions/${id}/`),
    create:  (data:unknown)=>api.post('/cash-management/investor-transactions/',data),
    delete:  (id:number)=>api.delete(`/cash-management/investor-transactions/${id}/`),
  },
  ownerTransactions: {
    getAll:  (p={})=>api.get(`/cash-management/owner-transactions/${qs(p)}`),
    getById: (id:number)=>api.get(`/cash-management/owner-transactions/${id}/`),
    create:  (data:unknown)=>api.post('/cash-management/owner-transactions/',data),
    delete:  (id:number)=>api.delete(`/cash-management/owner-transactions/${id}/`),
  },
};
