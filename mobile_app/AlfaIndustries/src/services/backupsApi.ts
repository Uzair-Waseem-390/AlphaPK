import { api } from '@/config/api';
const qs=(p:Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const backupsApi = {
  getStats:          ()=>api.get('/backups/stats/'),
  getHistory:        (p={})=>api.get(`/backups/history/${qs(p)}`),
  fullRemote:        ()=>api.post('/backups/full/remote/',{}),
  incrementalRemote: ()=>api.post('/backups/incremental/remote/',{}),
};
