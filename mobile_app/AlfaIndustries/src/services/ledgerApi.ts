import { api } from '@/config/api';
const qs=(p:Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const ledgerApi = {
  suppliers: {
    getAll:         (p={})=>api.get(`/ledger/${qs(p)}`),
    getById:        (id:number,p={})=>api.get(`/ledger/${id}/${qs(p)}`),
    getBySupplier:  (supplierId:number,p={})=>api.get(`/ledger/supplier/${supplierId}/${qs(p)}`),
    savePDF:        (id:number,data:unknown)=>api.post(`/ledger/${id}/pdf/save/`,data),
    getPDFs:        (id:number)=>api.get(`/ledger/${id}/pdf/`),
    deletePDF:      (pdfId:number)=>api.delete(`/ledger/pdf/${pdfId}/`),
    delete:         (id:number)=>api.delete(`/ledger/${id}/`),
  },
  customers: {
    getAll:         (p={})=>api.get(`/ledger/customers/${qs(p)}`),
    getById:        (id:number,p={})=>api.get(`/ledger/customers/${id}/${qs(p)}`),
    getByCustomer:  (customerId:number,p={})=>api.get(`/ledger/customers/by-customer/${customerId}/${qs(p)}`),
    savePDF:        (id:number,data:unknown)=>api.post(`/ledger/customers/${id}/pdf/save/`,data),
    getPDFs:        (id:number)=>api.get(`/ledger/customers/${id}/pdf/`),
    deletePDF:      (pdfId:number)=>api.delete(`/ledger/customers/pdf/${pdfId}/`),
  },
};
