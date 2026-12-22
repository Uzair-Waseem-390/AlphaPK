import { api } from '@/config/api';
const qs=(p:Record<string,unknown>={})=>{const s=new URLSearchParams(Object.fromEntries(Object.entries(p).filter(([,v])=>v!=null).map(([k,v])=>[k,String(v)]))).toString();return s?`?${s}`:'';};
export const activityLogApi = {
  getAll:  (p={})=>api.get(`/activity-log/events/${qs(p)}`),
  getStats:()=>api.get('/activity-log/stats/'),
  toggle:  (enabled:boolean)=>api.patch('/activity-log/toggle/',{enabled}),
};
