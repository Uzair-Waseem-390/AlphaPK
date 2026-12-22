import { api } from '@/config/api';
const qs=(p:Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const assetsApi = {
  getStats: ()=>api.get('/assets/stats/'),
  categories: {
    getAll:  (p={})=>api.get(`/assets/categories/${qs(p)}`),
    getById: (id:number)=>api.get(`/assets/categories/${id}/`),
    create:  (data:unknown)=>api.post('/assets/categories/',data),
    update:  (id:number,data:unknown)=>api.patch(`/assets/categories/${id}/`,data),
    delete:  (id:number)=>api.delete(`/assets/categories/${id}/`),
  },
  items: {
    getAll:            (p={})=>api.get(`/assets/items/${qs(p)}`),
    getById:           (id:number)=>api.get(`/assets/items/${id}/`),
    create:            (data:unknown)=>api.post('/assets/items/',data),
    revalue:           (id:number,data:unknown)=>api.post(`/assets/items/${id}/revalue/`,data),
    dispose:           (id:number,data:unknown)=>api.post(`/assets/items/${id}/dispose/`,data),
    getValuationEntries:(p={})=>api.get(`/assets/items/valuation-entries/${qs(p)}`),
  },
  disposals: {
    getAll: (p={})=>api.get(`/assets/disposals/${qs(p)}`),
  },
  payments: {
    getAll:  (p={})=>api.get(`/assets/payments/${qs(p)}`),
    getById: (id:number)=>api.get(`/assets/payments/${id}/`),
  },
};
