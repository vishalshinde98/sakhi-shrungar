import {createServerFn} from '@tanstack/react-start';
import {z} from 'zod';
import {getCookie,setCookie,setResponseHeader,getRequestUrl} from '@tanstack/react-start/server';
import {products} from './catalog';
const item = z.object({id:z.string().refine(id=>products.some(p=>p.id===id)),quantity:z.number().int().min(1).max(99)});
export const bagSchema = z.object({cart:z.array(item).max(50),wishlist:z.array(z.string().refine(id=>products.some(p=>p.id===id))).max(50)});
function sessionId() {
 setResponseHeader('Cache-Control','private, no-store');
 const current = getCookie('sakhi-guest-v1');
 if(current && z.uuid().safeParse(current).success) return current;
 const id=crypto.randomUUID();
 const secure = getRequestUrl().protocol==='https:';
 setCookie('sakhi-guest-v1',id,{httpOnly:true,secure,sameSite:secure?'none':'lax',partitioned:secure,maxAge:60*60*24*365,path:'/'});
 return id;
}
export const getBag = createServerFn({method:'GET'}).handler(async()=>{
 const id=sessionId();
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {data,error}=await supabaseAdmin.from('shopping_sessions').select('cart,wishlist').eq('id',id).maybeSingle();
 if(error) throw new Error('Your saved bag could not be loaded. Please try again.');
 const parsed=bagSchema.safeParse(data ?? {cart:[],wishlist:[]});
 return parsed.success?parsed.data:{cart:[],wishlist:[]};
});
export const saveBag=createServerFn({method:'POST'}).inputValidator((data:unknown)=>bagSchema.parse(data)).handler(async({data})=>{
 const id=sessionId();
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {error}=await supabaseAdmin.from('shopping_sessions').upsert({id,cart:data.cart,wishlist:data.wishlist,updated_at:new Date().toISOString()});
 if(error) throw new Error('Your bag could not be saved. Please retry.');
 return {saved:true};
});
export const contactSchema=z.object({name:z.string().trim().min(2).max(100),email:z.email().max(254),message:z.string().trim().min(10).max(3000),website:z.string().max(0)});
export const sendContact=createServerFn({method:'POST'}).inputValidator((data:unknown)=>contactSchema.parse(data)).handler(async({data})=>{
 const {supabasePublic}=await import('@/integrations/supabase/client.server');
 const {error}=await supabasePublic.from('contact_submissions').insert({name:data.name,email:data.email,message:data.message});
 if(error) throw new Error('Your message could not be sent. Please try again.');
 return {sent:true};
});
