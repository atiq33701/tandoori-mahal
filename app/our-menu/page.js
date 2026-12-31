import Link from 'next/link';
import {FaArrowRight,FaStar} from 'react-icons/fa';
import {MenuExplorer} from '@/components/Interactive';
import {menuCategories} from '@/lib/menu-data';
import {photos,site} from '@/lib/site-data';
export const metadata={title:'Our Menu',description:'The full Tandoori Mahal menu in Berlin-Köpenick with lunch specials, tandoori grill, curry, biryani, platters and drinks.'};
export default function MenuPage(){
 const count=menuCategories.reduce((n,c)=>n+c.items.length,0);
 return <>
  <section className="pattern-cream overflow-hidden text-[#211a10]">
   <div className="mx-auto grid max-w-site items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-14 lg:px-8">
    <div className="reveal">
     <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-[#8a6a24]">Our Menu</p>
     <h1 className="mt-4 font-serif text-5xl leading-[1.05] md:text-6xl">Halal Indian-Pakistani Menu in Berlin-Köpenick</h1>
     <p className="mt-5 max-w-xl leading-relaxed text-[#5c5040]">{count} dishes and drinks in {menuCategories.length} categories – from lunch specials and specialities from the Pakistani charcoal and tandoori oven to biryani, platters, cocktails and wines. 100% Halal, since 2001 at Amtsstraße 5.</p>
     <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#5c4a1e]"><FaStar className="text-[#b07f1e]"/> {site.rating} · {site.reviews} Google reviews · {site.price} per person</p>
     <div className="mt-8 flex flex-wrap gap-3">
      <Link href="/order" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-light to-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:brightness-110">Order Online <FaArrowRight/></Link>
      <Link href="/reservation" className="inline-flex items-center gap-2 rounded-full border border-[#8a6a24] bg-white/50 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#5c4a1e] transition hover:bg-white">Reserve a Table</Link>
     </div>
    </div>
    <div className="reveal relative mx-auto aspect-square w-full max-w-[520px]">
     <img src={photos.flame} alt="Fresh from the Tandoori Mahal kitchen" className="absolute right-0 top-1/2 aspect-square w-[78%] -translate-y-1/2 rounded-full border-4 border-gold/70 object-cover shadow-2xl"/>
     <img src={photos.kebab} alt="" className="absolute left-0 top-[2%] aspect-square w-[30%] rounded-full border-4 border-[#f6eeda] object-cover shadow-xl"/>
     <img src={photos.spread} alt="" className="absolute left-[4%] top-[38%] aspect-square w-[36%] rounded-full border-4 border-[#f6eeda] object-cover shadow-xl"/>
     <img src={photos.onion} alt="" className="absolute bottom-[2%] left-[10%] aspect-square w-[28%] rounded-full border-4 border-[#f6eeda] object-cover shadow-xl"/>
     <span className="absolute right-[2%] top-[4%] h-14 w-14 rounded-full bg-gradient-to-br from-gold-light to-gold shadow-lg"/>
     <span className="absolute bottom-[10%] right-[42%] h-6 w-6 rounded-full bg-gradient-to-br from-gold-light to-gold shadow"/>
    </div>
   </div>
  </section>
  <MenuExplorer categories={menuCategories}/>
  <section className="bg-[#f3ead6] px-5 pb-16 text-[#211a10] lg:px-8">
   <div className="mx-auto max-w-site rounded-[24px] border border-[#e2d3ae] bg-[#fdfaf2] px-6 py-12 text-center shadow-sm">
    <h2 className="font-serif text-4xl">Ready to order?</h2>
    <p className="mx-auto mt-3 max-w-xl text-[#6b5c46]">Pickup and delivery available. Minimum order €20 within 5 km, €30 from 5 to 7 km. Or reserve a table and enjoy your meal in our restaurant.</p>
    <div className="mt-7 flex flex-wrap justify-center gap-3">
     <Link href="/order" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-light to-gold px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:brightness-110">Order Online</Link>
     <Link href="/reservation" className="inline-flex items-center gap-2 rounded-full border border-[#8a6a24] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#5c4a1e] transition hover:bg-white">Reserve a Table</Link>
    </div>
   </div>
  </section>
 </>;
}
