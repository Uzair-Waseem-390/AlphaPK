import { api } from '@/config/api';
const qs=(p:Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const paymentMethodsApi = {
  getAll:        (p={})=>api.get(`/payment-methods/${qs(p)}`),
  getById:       (id:number)=>api.get(`/payment-methods/${id}/`),
  create:        (data:unknown)=>api.post('/payment-methods/',data),
  update:        (id:number,data:unknown)=>api.patch(`/payment-methods/${id}/`,data),
  delete:        (id:number)=>api.delete(`/payment-methods/${id}/`),
  getAllocations: (methodId:number,p={})=>api.get(`/payment-methods/${methodId}/allocations/${qs(p)}`),
  transfers: {
    getAll:  (p={})=>api.get(`/payment-methods/transfers/${qs(p)}`),
    getById: (id:number)=>api.get(`/payment-methods/transfers/${id}/`),
    create:  (data:unknown)=>api.post('/payment-methods/transfers/',data),
    delete:  (id:number)=>api.delete(`/payment-methods/transfers/${id}/`),
  },
};
