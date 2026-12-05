import {ENDINGS, BY_ID} from './endings.js?v=1.0.10';
export const STORAGE_KEY='asobeat_slime_loop_v1';
export function cleanRecord(raw) {
 const data=raw && typeof raw==='object' ? raw : {};
 const result={version:1,seen:Array.isArray(data.seen)?[...new Set(data.seen.filter(id=>Object.hasOwn(BY_ID,id)))]:[],
  attempts:Number.isSafeInteger(data.attempts)&&data.attempts>=0?Math.min(data.attempts,1000000):0,
  muted:typeof data.muted==='boolean'?data.muted:false,completeShown:false,pending:null};
 result.completeShown=data.completeShown===true&&result.seen.length===ENDINGS.length;
 if(data.pending&&Object.hasOwn(BY_ID,data.pending.id)&&result.seen.includes(data.pending.id)&&result.attempts>0){result.pending={id:data.pending.id,fresh:data.pending.fresh===true,complete:data.pending.complete===true&&result.seen.length===ENDINGS.length};}
 return result;
}
export function readRecord(storage) {
 try{return {record:cleanRecord(JSON.parse(storage.getItem(STORAGE_KEY)||'{}')),available:true};}
 catch{return {record:cleanRecord({}),available:false};}
}
export function writeRecord(storage,record) {
 try{storage.setItem(STORAGE_KEY,JSON.stringify(cleanRecord(record)));return true;}catch{return false;}
}
export function discover(record,id) {
 if(!Object.hasOwn(BY_ID,id))throw Error('Unknown ending');
 const fresh=!record.seen.includes(id);
 return {record:{...record,seen:fresh?[...record.seen,id]:[...record.seen],attempts:Math.min(record.attempts+1,1000000)},fresh,complete:fresh&&record.seen.length+1===ENDINGS.length};
}
