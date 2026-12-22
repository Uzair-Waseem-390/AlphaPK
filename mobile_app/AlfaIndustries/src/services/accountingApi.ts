import { api } from '@/config/api';
const qs=(p:Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const accountingApi = {
  arAging:           (p={})=>api.get(`/accounting/ar-aging/${qs(p)}`),
  apAging:           (p={})=>api.get(`/accounting/ap-aging/${qs(p)}`),
  fixedAssetRegister:(p={})=>api.get(`/accounting/fixed-asset-register/${qs(p)}`),
  cashFlowStatement: (p={})=>api.get(`/accounting/cash-flow-statement/${qs(p)}`),
  incomeStatement:   (p={})=>api.get(`/accounting/income-statement/${qs(p)}`),
  balanceSheet:      (p={})=>api.get(`/accounting/balance-sheet/${qs(p)}`),
};
