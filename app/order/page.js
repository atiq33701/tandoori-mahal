import {PageHero,GoldBtn,SectionTitle} from '@/components/Header';
import {photos,site} from '@/lib/site-data';
import {FaShoppingBag,FaTruck,FaPhoneAlt,FaWhatsapp,FaClock} from 'react-icons/fa';
export const metadata={title:'Order'};
export default function OrderPage(){
 return <>
  <PageHero eyebrow="Order" title={<>Pickup or <span className="italic text-gold-light">Delivery.</span></>} copy="Choose your dishes from the menu and order by phone, so everything stays fresh and confirmed." img={photos.spread}>
   <GoldBtn href="/our-menu">View Our Menu</GoldBtn>
   <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-gold px-6 py-3 text-xs font-bold uppercase tracking-wider"><FaPhoneAlt/> {site.phone}</a>
   <a href={site.whatsappOrderHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black"><FaWhatsapp/> Order on WhatsApp</a>
  </PageHero>
  <section className="mx-auto max-w-site px-5 py-14 lg:px-8">
   <div className="grid gap-6 md:grid-cols-2">
    <article className="rounded-[28px] border border-gold/30 bg-coal p-8">
     <FaShoppingBag className="text-4xl text-gold"/>
     <h2 className="mt-5 font-serif text-4xl">Pickup</h2>
     <p className="mt-3 leading-relaxed text-taupe">Order ahead by phone and pick up at {site.address}. Contactless curbside pickup is also available.</p>
     <div className="mt-7 flex flex-wrap gap-2"><a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-light to-gold px-6 py-3 text-xs font-bold uppercase tracking-wider text-black"><FaPhoneAlt/> Order Pickup</a><a href={site.whatsappPickupHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black"><FaWhatsapp/> WhatsApp</a></div>
    </article>
    <article className="rounded-[28px] border border-gold/30 bg-coal p-8">
     <FaTruck className="text-4xl text-gold"/>
     <h2 className="mt-5 font-serif text-4xl">Delivery</h2>
     <p className="mt-3 leading-relaxed text-taupe">Contactless delivery available. Minimum order: <strong className="text-cream">€20 within 5 km</strong> and <strong className="text-cream">€30 from 5 to 7 km</strong>.</p>
     <div className="mt-7 flex flex-wrap gap-2"><a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-light to-gold px-6 py-3 text-xs font-bold uppercase tracking-wider text-black"><FaPhoneAlt/> Order Delivery</a><a href={site.whatsappDeliveryHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black"><FaWhatsapp/> WhatsApp</a></div>
    </article>
   </div>
   <div className="mt-8 grid gap-4 rounded-[28px] border border-white/10 bg-[#100d09] p-7 sm:grid-cols-3">
    <p className="flex gap-3 text-sm text-taupe"><FaClock className="mt-0.5 shrink-0 text-gold"/>Open daily 11:30–23:30</p>
    <p className="text-sm text-taupe">Lunch specials Mon–Fri 11:30–16:00, except public holidays</p>
    <p className="text-sm text-taupe">Card payment accepted in the restaurant</p>
   </div>
  </section>
 </>;
}
