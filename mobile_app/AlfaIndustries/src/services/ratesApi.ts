import { api } from '@/config/api';
const qs = (p: Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const ratesApi = {
  getAll:      (p={})=>api.get(`/rates/${qs(p)}`),
  getById:     (id:number)=>api.get(`/rates/${id}/`),
  getUnpriced: (p={})=>api.get(`/rates/unpriced/${qs(p)}`),
  create:      (data:unknown)=>api.post('/rates/',data),
  update:      (id:number,data:unknown)=>api.patch(`/rates/${id}/`,data),
  getHistory:  (productId:number,p={})=>api.get(`/rates/history/${productId}/${qs(p)}`),
  getCost:     (productId:number)=>api.get(`/rates/cost/${productId}/`),
};
