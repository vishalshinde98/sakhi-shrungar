import cream from '@/assets/face-cream.png.asset.json';
import image1 from '@/assets/image_1.png.asset.json';
import image2 from '@/assets/image_2.png.asset.json';
import image3 from '@/assets/image_3.png.asset.json';
import image4 from '@/assets/image_4.png.asset.json';
import image5 from '@/assets/image_5.png.asset.json';
import lipstick from '@/assets/lipstick.png.asset.json';
import image6 from '@/assets/image_6.png.asset.json';
import image7 from '@/assets/image_7.png.asset.json';
import image8 from '@/assets/image_8.png.asset.json';
import image9 from '@/assets/image_9.png.asset.json';
import image10 from '@/assets/image_10.png.asset.json';
import image11 from '@/assets/image_11.png.asset.json';
import image12 from '@/assets/image_12.png.asset.json';
export const heroImage = image1.url;
export const categories = [
 {name:'Cosmetics', image:image2.url, lines:['Lipsticks · Makeup Kits','Face Products · Beauty Essentials']},
 {name:'Jewellery', image:image3.url, lines:['Earrings · Necklaces','Jewellery Sets · Traditional Jewellery']},
 {name:'Bangles', image:image4.url, lines:['Traditional Bangles · Designer Bangles','Bridal Bangles · Daily Wear Bangles']},
 {name:'Hair Accessories', image:image5.url, lines:['Hair Clips · Hair Bands','Scrunchies · Hair Pins']},
];
export type Product = {id:string; name:string; category:string; price:number; original:number; rating:string; image:string; description:string};
export const products: Product[] = [
 {id:'velvet-lipstick',name:'Velvet Magenta Matte Lipstick',category:'Cosmetics',price:449,original:599,rating:'4.9',image:lipstick.url,description:'A rich magenta shade with a velvety matte finish. A beautiful finishing touch for everyday looks and festive occasions.'},
 {id:'kundan-jhumkas',name:'Kundan Pearl Jhumka Earrings',category:'Jewellery',price:699,original:999,rating:'4.8',image:image6.url,description:'Gold-tone kundan jhumkas with delicate pearl accents. Includes a matching pair of earrings; keep dry and store separately.'},
 {id:'bridal-bangles',name:'Rani Gold Bridal Bangle Set (4 Pc)',category:'Bangles',price:1199,original:1499,rating:'4.9',image:image7.url,description:'Four coordinated magenta and gold-tone bangles with festive detailing. Confirm your bangle size with us before ordering.'},
 {id:'silk-scrunchies',name:'Mulberry Silk Scrunchie Trio',category:'Hair Accessories',price:299,original:399,rating:'4.7',image:image8.url,description:'Three soft scrunchies in mulberry, blush and cream. A pretty way to style a ponytail or keep your hair gently gathered.'},
 {id:'rose-palette',name:'Rose Glow Eye & Blush Palette',category:'Cosmetics',price:899,original:1199,rating:'4.8',image:image9.url,description:'A coordinated selection of rose-inspired eye and blush shades in one convenient palette, from everyday neutrals to festive shimmer.'},
 {id:'pearl-choker',name:'Meenakari Pearl Choker Set',category:'Jewellery',price:1499,original:1999,rating:'4.9',image:image10.url,description:'An ornate gold-tone choker with pearl detailing and matching earrings. A coordinated jewellery set for your celebratory wardrobe.'},
 {id:'barrette-clips',name:'Gold Pearl Barrette Clip Duo',category:'Hair Accessories',price:349,original:499,rating:'4.7',image:image11.url,description:'Two pearl-accented gold-tone barrettes to complement a half-up style, side sweep or a polished bun.'},
 {id:'kohl-liner',name:'Intense Kohl Kajal & Liner Duo',category:'Cosmetics',price:399,original:499,rating:'4.8',image:image12.url,description:'A versatile eye-defining duo for a soft everyday line or a bold evening look. Follow the product packaging for application and care.'},
 {id:'rose-face-cream',name:'Rose Nourishing Face Cream',category:'Cosmetics',price:549,original:699,rating:'4.8',image:cream.url,description:'A rose-inspired face cream for your everyday beauty routine. Confirm the ingredients, skin suitability and pack size before ordering.'},
 {id:'makeup-kit',name:'Everyday Beauty Makeup Kit',category:'Cosmetics',price:1599,original:1999,rating:'4.8',image:image2.url,description:'A coordinated beauty collection featuring makeup essentials. Collection photograph shown; confirm the kit contents and shades on WhatsApp.'},
 {id:'traditional-bangles',name:'Traditional Gold Bangle Set',category:'Bangles',price:799,original:999,rating:'4.8',image:image4.url,description:'A traditional gold-tone bangle collection with intricate detailing. Please confirm size and available colours before ordering.'},
 {id:'kundan-necklace',name:'Classic Kundan Necklace',category:'Jewellery',price:1299,original:1599,rating:'4.8',image:image3.url,description:'A classic kundan-inspired necklace for festive outfits. The collection photograph shows styling inspiration; confirm the included pieces before ordering.'},
 {id:'hair-band',name:'Pearl Hair Band',category:'Hair Accessories',price:249,original:349,rating:'4.7',image:image5.url,description:'A pearl-accented hair accessory for simple everyday styling. Collection photograph shown; confirm the available style before ordering.'},
];
export type CartItem = {id:string; quantity:number};
export type Bag = {cart:CartItem[]; wishlist:string[]};
export const money = (value:number) => '₹' + value.toLocaleString('en-IN');
export function filterProducts(category:string,query:string,all=false) {
 const base = category === 'All' && !query.trim() && !all ? products.slice(0,8) : products;
 return base.filter(p => (category === 'All' || p.category === category) && `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(query.trim().toLowerCase()));
}
export function subtotal(cart:CartItem[]) {return cart.reduce((sum,item)=> sum + (products.find(p=>p.id===item.id)?.price ?? 0)*item.quantity,0);}
export function orderMessage(cart:CartItem[]) {return ['Hello Sakhi Shrungar! I would like to order:',...cart.map(i=>{const p=products.find(p=>p.id===i.id);return `${p?.name ?? i.id} × ${i.quantity} — ${money((p?.price??0)*i.quantity)}`;}),`Product total: ${money(subtotal(cart))}`,'Please confirm availability, sizes, delivery charges and the final total.','Name:','Delivery address:','PIN code:'].join('\n');}
// No unverified phone number is ever used as an order destination.
export const storeContact: {whatsapp:string; email:string; instagram:string; facebook:string} = {whatsapp:'919146423216',email:'',instagram:'',facebook:''};
