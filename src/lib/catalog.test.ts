import {describe,it,expect} from 'vitest';
import {filterProducts,subtotal,orderMessage} from './catalog';
import {bagSchema,contactSchema} from './shopping.functions';
describe('shopping rules',()=>{
 it('shows eight featured products and filters by category',()=>{expect(filterProducts('All','')).toHaveLength(8);expect(filterProducts('Bangles','').every(p=>p.category==='Bangles')).toBe(true);expect(filterProducts('Bangles','')).toHaveLength(2);});
 it('searches products case insensitively',()=>{expect(filterProducts('All','VELVET MAGENTA')).toHaveLength(1);expect(filterProducts('All','not a product')).toHaveLength(0);});
 it('calculates quantity totals and removal',()=>{expect(subtotal([{id:'velvet-lipstick',quantity:2},{id:'kundan-jhumkas',quantity:1}])).toBe(1597);expect(subtotal([])).toBe(0);});
 it('includes each quantity and total in WhatsApp orders',()=>{expect(orderMessage([{id:'velvet-lipstick',quantity:2}])).toContain('× 2 — ₹898');expect(orderMessage([{id:'velvet-lipstick',quantity:2}])).toContain('Product total: ₹898');});
 it('rejects invalid cart quantities and unknown products',()=>{expect(bagSchema.safeParse({cart:[{id:'velvet-lipstick',quantity:0}],wishlist:[]}).success).toBe(false);expect(bagSchema.safeParse({cart:[{id:'unknown',quantity:1}],wishlist:[]}).success).toBe(false);});
 it('validates contact messages',()=>{expect(contactSchema.safeParse({name:'Ananya',email:'ananya@example.com',message:'Please help me choose a bangle size.',website:''}).success).toBe(true);expect(contactSchema.safeParse({name:'A',email:'invalid',message:'Hi',website:''}).success).toBe(false);});
});
