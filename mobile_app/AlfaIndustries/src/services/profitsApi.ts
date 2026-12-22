import { api } from '@/config/api';
const qs=(p:Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const profitsApi = {
  getBusinessWorth:    ()=>api.get('/profits/business-worth/'),
  getStats:            ()=>api.get('/profits/stats/'),
  getFlowStats:        ()=>api.get('/profits/flow-stats/'),
  getNetProfitTrend:   (months:number)=>api.get(`/profits/net-profit-trend/?months=${months}`),
  monthly: {
    getAll:    (p={})=>api.get(`/profits/monthly/${qs(p)}`),
    getCurrent:()=>api.get('/profits/monthly/current/'),
    getByPeriod:(period:string)=>api.get(`/profits/monthly/${period}/`),
  },
  payouts: {
    getAll:  (p={})=>api.get(`/profits/payouts/${qs(p)}`),
    getById: (id:number)=>api.get(`/profits/payouts/${id}/`),
    create:  (shareId:number,data:unknown)=>api.post(`/profits/monthly/shares/${shareId}/payouts/`,data),
    delete:  (id:number)=>api.delete(`/profits/payouts/${id}/`),
  },
  ownerPayouts: {
    getAll:  (p={})=>api.get(`/profits/owner-payouts/${qs(p)}`),
    create:  (ownerShareId:number,data:unknown)=>api.post(`/profits/monthly/owner-share/${ownerShareId}/payouts/`,data),
    delete:  (id:number)=>api.delete(`/profits/owner-payouts/${id}/`),
  },
  investorShares: {
    getByInvestor:(investorId:number,p={})=>api.get(`/profits/investors/${investorId}/shares/${qs(p)}`),
  },
};
