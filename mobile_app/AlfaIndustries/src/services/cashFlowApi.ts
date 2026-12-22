import { api } from '@/config/api';
const qs=(p:Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const cashFlowApi = {
  expenseCategories: {
    getAll:  (p={})=>api.get(`/cash-flow/expense-categories/${qs(p)}`),
    create:  (data:unknown)=>api.post('/cash-flow/expense-categories/',data),
    update:  (id:number,data:unknown)=>api.patch(`/cash-flow/expense-categories/${id}/`,data),
    delete:  (id:number)=>api.delete(`/cash-flow/expense-categories/${id}/`),
  },
  expenses: {
    getAll:    (p={})=>api.get(`/cash-flow/expenses/${qs(p)}`),
    getSummary:(p={})=>api.get(`/cash-flow/expenses/summary/${qs(p)}`),
    getById:   (id:number)=>api.get(`/cash-flow/expenses/${id}/`),
    create:    (data:unknown)=>api.post('/cash-flow/expenses/',data),
    update:    (id:number,data:unknown)=>api.patch(`/cash-flow/expenses/${id}/`,data),
    delete:    (id:number)=>api.delete(`/cash-flow/expenses/${id}/`),
  },
  getStats:             ()=>api.get('/cash-flow/stats/'),
  getGrossProfitTrend:  (months:number)=>api.get(`/cash-flow/gross-profit-trend/?months=${months}`),
};
