import { api } from '@/config/api';
const qs=(p:Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const taxesApi = {
  getStats:       ()=>api.get('/taxes/stats/'),
  gstPayments: {
    getAll:  (p={})=>api.get(`/taxes/payments/${qs(p)}`),
    getById: (id:number)=>api.get(`/taxes/payments/${id}/`),
    create:  (data:unknown)=>api.post('/taxes/payments/',data),
    delete:  (id:number)=>api.delete(`/taxes/payments/${id}/`),
  },
  whtPayments: {
    getAll:  (p={})=>api.get(`/taxes/wht-payments/${qs(p)}`),
    getById: (id:number)=>api.get(`/taxes/wht-payments/${id}/`),
    create:  (data:unknown)=>api.post('/taxes/wht-payments/',data),
    delete:  (id:number)=>api.delete(`/taxes/wht-payments/${id}/`),
  },
};
