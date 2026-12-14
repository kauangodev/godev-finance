type Entry<T>={value:T;updatedAt:number};
const store=new Map<string,Entry<unknown>>();
export const cacheKey=(userId:string,workspace:string,key:string)=>`${userId}:${workspace}:${key}`;
export function readCache<T>(key:string){return store.get(key)?.value as T|undefined}
export function writeCache<T>(key:string,value:T){store.set(key,{value,updatedAt:Date.now()});return value}
export function invalidateCache(prefix:string){Array.from(store.keys()).forEach(key=>{if(key.startsWith(prefix))store.delete(key)})}
