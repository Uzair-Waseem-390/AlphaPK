import { api } from '@/config/api';
const qs=(p:Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const recurringExpensesApi = {
  getFlowStats:     ()=>api.get('/recurring-expenses/stats/flow/'),
  getMonthlyStats:  (p={})=>api.get(`/recurring-expenses/stats/monthly/${qs(p)}`),
  getMonthDetail:   (period:string)=>api.get(`/recurring-expenses/stats/monthly/${period}/`),
  categories: {
    getAll:  (p={})=>api.get(`/recurring-expenses/categories/${qs(p)}`),
    create:  (data:unknown)=>api.post('/recurring-expenses/categories/',data),
    update:  (id:number,data:unknown)=>api.patch(`/recurring-expenses/categories/${id}/`,data),
    delete:  (id:number)=>api.delete(`/recurring-expenses/categories/${id}/`),
  },
  templates: {
    getAll:      (p={})=>api.get(`/recurring-expenses/templates/${qs(p)}`),
    getById:     (id:number)=>api.get(`/recurring-expenses/templates/${id}/`),
    create:      (data:unknown)=>api.post('/recurring-expenses/templates/',data),
    update:      (id:number,data:unknown)=>api.patch(`/recurring-expenses/templates/${id}/`,data),
    delete:      (id:number)=>api.delete(`/recurring-expenses/templates/${id}/`),
    getPendingDues:(p={})=>api.get(`/recurring-expenses/templates/pending-dues/${qs(p)}`),
  },
  assignments: {
    getAll:  (p={})=>api.get(`/recurring-expenses/assignments/${qs(p)}`),
    getById: (id:number)=>api.get(`/recurring-expenses/assignments/${id}/`),
    create:  (data:unknown)=>api.post('/recurring-expenses/assignments/',data),
    bulkCreate:(data:unknown)=>api.post('/recurring-expenses/assignments/bulk/',data),
    delete:  (id:number)=>api.delete(`/recurring-expenses/assignments/${id}/`),
  },
  payments: {
    getAll:  (p={})=>api.get(`/recurring-expenses/payments/${qs(p)}`),
    getById: (id:number)=>api.get(`/recurring-expenses/payments/${id}/`),
    create:  (data:unknown)=>api.post('/recurring-expenses/payments/',data),
    delete:  (id:number)=>api.delete(`/recurring-expenses/payments/${id}/`),
  },
};
