import Link from 'next/link';
import {FaStar,FaMapMarkerAlt,FaPhoneAlt,FaClock,FaUtensils,FaLeaf,FaTruck,FaUsers,FaArrowRight} from 'react-icons/fa';
import {FcGoogle} from 'react-icons/fc';
import {site,photos,signatures,faqs,gallery} from '@/lib/site-data';
import {GoldBtn,Eyebrow,SectionTitle} from '@/components/Header';
import {PosterCarousel,Faq} from '@/components/Interactive';

export const metadata={title:'Home'};

export default function Home(){
 return <>
 {/* Hero */}
 <section className="relative overflow-hidden">
  <img src={photos.taj} alt="Tandoori Mahal dining room with dishes" className="absolute inset-0 h-full w-full object-cover"/>
  <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/68 to-black/25"/>
  <div className="relative mx-auto max-w-site px-5 py-14 md:py-14 lg:px-8">
   <div className="reveal max-w-2xl">
    <Eyebrow>Indian-Pakistani · 100% Halal · Berlin-Köpenick</Eyebrow>
    <h1 className="mt-4 font-serif text-5xl leading-[1.04] md:text-7xl">Halal Restaurant in <span className="italic text-gold-light">Köpenick</span></h1>
    <p className="mt-5 max-w-xl leading-relaxed text-cream/90">Since 2001, Tandoori Mahal has served authentic Indian-Pakistani specialities – from Chicken Tikka out of the charcoal oven to fragrant Tandoori Biryani.</p>
    <div className="mt-8 flex flex-wrap gap-3">
     <GoldBtn href="/order">Order Online <FaArrowRight/></GoldBtn>
     <GoldBtn href="/reservation" outline>Reserve a Table</GoldBtn>
    </div>
    <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm text-cream/90">
     <span className="flex items-center gap-2"><FaStar className="text-gold"/>{site.rating} · {site.reviews} Google reviews</span>
     <span className="flex items-center gap-2"><FaClock className="text-gold"/>{site.hours}</span>
     <span>{site.price} per person</span>
    </div>
   </div>
  </div>
 </section>

 <div className="pt-8"><PosterCarousel/></div>

 {/* New / lunch specials */}
 <section className="mx-auto max-w-site px-5 py-16 lg:px-8">
  <SectionTitle eyebrow="Lunch Specials" title="Fresh at lunch, fair in price." copy="Monday to Friday except public holidays, 11:30–16:00. All lunch dishes are served with basmati rice, salad and soup of the day."/>
  <div className="mt-10 grid gap-6 md:grid-cols-2">
   {[
    {img:photos.kebab,tag:'Lunch Classic',name:'Chicken Tikka & Grill',desc:'From the Pakistani charcoal oven, served with three sauces.',price:'from 6,50 €'},
    {img:photos.table,tag:'Vegetarian',name:'Taza Sabzi & mehr',desc:'Fresh vegetables, paneer and daal – many vegetarian and vegan options.',price:'from 6,50 €'},
   ].map(c=><article key={c.name} className="group grid overflow-hidden rounded-[28px] border border-gold/25 bg-coal sm:grid-cols-2">
    <img src={c.img} alt={c.name} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-full"/>
    <div className="p-7">
     <span className="rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black">{c.tag}</span>
     <h3 className="mt-4 font-serif text-3xl">{c.name}</h3>
     <p className="mt-3 text-sm leading-relaxed text-taupe">{c.desc}</p>
     <p className="mt-4 font-serif text-xl text-gold-light">{c.price}</p>
     <Link href="/our-menu" className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-cream underline decoration-gold underline-offset-4">View Lunch Menu</Link>
    </div>
   </article>)}
  </div>
 </section>

 {/* Signatures */}
 <section className="bg-[#100d09] py-16">
  <div className="mx-auto max-w-site px-5 lg:px-8">
   <div className="flex flex-wrap items-end justify-between gap-5">
    <SectionTitle eyebrow="Signature Dishes" title="One family, endless flavour." copy="Our best-known dishes – honestly spiced, freshly prepared and at home in Köpenick for over 25 years."/>
    <GoldBtn href="/our-menu" outline>Full Menu</GoldBtn>
   </div>
   <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {signatures.map(d=><article key={d.name} className="group overflow-hidden rounded-[24px] border border-gold/20 bg-coal transition hover:-translate-y-1">
     <div className="relative overflow-hidden"><img src={d.img} alt={d.name} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"/>
     <span className="absolute left-4 top-4 rounded-full bg-black/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-light">{d.tag}</span></div>
     <div className="p-6">
      <h3 className="font-serif text-2xl">{d.name}</h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-taupe">{d.desc}</p>
      <div className="mt-4 flex items-center justify-between"><span className="font-serif text-xl text-gold-light">{d.price}</span><Link href="/our-menu" className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">View Menu <FaArrowRight/></Link></div>
     </div>
    </article>)}
   </div>
  </div>
 </section>

 {/* Lunch band */}
 <section className="bg-cream py-16 text-[#211a10]">
  <div className="mx-auto grid max-w-site items-center gap-10 px-5 md:grid-cols-2 lg:px-8">
   <img src={photos.interior1} alt="Dining room" className="arch aspect-[4/3] w-full border border-gold object-cover"/>
   <div>
    <SectionTitle dark eyebrow="Lunch in Köpenick" title="A royal feast awaits." copy="From soups and salads to tandoori grill and biryani: discover the full menu – many dishes with basmati rice and salad."/>
    <ul className="mt-6 space-y-3 text-[#5c5040]">
     <li className="flex gap-3"><FaUtensils className="mt-1 text-gold-dark"/> Dine-in, pickup, delivery and catering</li>
     <li className="flex gap-3"><FaLeaf className="mt-1 text-gold-dark"/> Vegetarian and vegan options</li>
     <li className="flex gap-3"><FaUsers className="mt-1 text-gold-dark"/> Family-friendly, high chairs, wheelchair accessible</li>
     <li className="flex gap-3"><FaTruck className="mt-1 text-gold-dark"/> Delivery from €20 within 5 km, from €30 up to 7 km</li>
    </ul>
    <div className="mt-8"><GoldBtn href="/our-menu">Open Our Menu</GoldBtn></div>
   </div>
  </div>
 </section>

 {/* Story teaser */}
 <section className="mx-auto grid max-w-site items-center gap-12 px-5 py-14 md:grid-cols-2 lg:px-8">
  <div className="relative">
   <img src={photos.interior7} alt="Restaurant" className="w-[78%] rounded-[24px] border border-gold/30 object-cover"/>
   <img src={photos.flame} alt="Fresh preparation" className="absolute -bottom-10 right-0 aspect-[3/4] w-[46%] rounded-[24px] border-4 border-ink object-cover"/>
  </div>
  <div className="pt-8 md:pt-0">
   <SectionTitle eyebrow="Our Story" title="The story behind Tandoori Mahal" copy="Founded by Jamshed Awais Bhatti, Tandoori Mahal has delighted Berlin-Köpenick since 2001 with authentic Indian-Pakistani cuisine and over 25 years of experience."/>
   <Link href="/our-story" className="mt-7 inline-block text-xs font-bold uppercase tracking-wider underline decoration-gold underline-offset-4">Read Our Full Story</Link>
  </div>
 </section>

 {/* Menu teaser */}
 <section className="bg-[#100d09] py-16">
  <div className="mx-auto max-w-site px-5 lg:px-8">
   <SectionTitle eyebrow="Our Menu" title="From the tandoori oven to dessert." copy="Soups, starters with three sauces, grill, curry, biryani, platters, kids dishes and a wide drinks selection."/>
   <div className="no-scrollbar mt-10 flex gap-5 overflow-x-auto pb-3">
    {signatures.slice(0,5).map(d=><Link key={d.name} href="/our-menu" className="group w-64 shrink-0 overflow-hidden rounded-[24px] border border-gold/20 bg-coal">
     <img src={d.img} alt={d.name} className="aspect-[4/3] w-full object-cover transition group-hover:scale-105"/>
     <span className="block p-5"><strong className="font-serif text-xl">{d.name}</strong><span className="mt-2 line-clamp-2 block text-sm text-taupe">{d.desc}</span><span className="mt-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-light">View Menu <FaArrowRight/></span></span>
    </Link>)}
   </div>
  </div>
 </section>

 {/* Reviews */}
 <section className="mx-auto max-w-site px-5 py-14 text-center lg:px-8">
  <Eyebrow center>Guest Reviews</Eyebrow>
  <div className="mt-5 flex items-center justify-center gap-4">
   <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white"><FcGoogle className="text-4xl"/></span>
   <span className="font-serif text-7xl">{site.rating}</span>
   <span className="text-left"><span className="flex text-gold">{[1,2,3,4].map(i=><FaStar key={i}/>)}<FaStar className="opacity-35"/></span><span className="mt-1 block text-sm text-taupe">on Google</span></span>
  </div>
  <p className="mt-4 text-taupe">Based on {site.reviews} Google reviews · {site.price} per person</p>
  <div className="mx-auto mt-8 grid max-w-4xl gap-4 text-left md:grid-cols-3">
   {['“The Chicken Korma is tender, the sauce nutty and creamy.”','“Friendly staff, great service.”','“As a Sri Lankan I love spicy food – I was not disappointed here.”'].map(q=><blockquote key={q} className="rounded-3xl border border-gold/25 bg-coal p-6 text-sm leading-relaxed text-cream/90">{q}</blockquote>)}
  </div>
  <div className="mt-8 flex flex-wrap justify-center gap-3">
   <GoldBtn href={site.maps} outline>Read Reviews</GoldBtn>
   <GoldBtn href={site.maps}>Write a Review</GoldBtn>
  </div>
 </section>

 {/* Visit */}
 <section className="bg-[#100d09] py-16">
  <div className="mx-auto max-w-site px-5 lg:px-8">
   <SectionTitle eyebrow="Visit Us" title="Find us in Köpenick." copy="Walk-ins are welcome – please reserve ahead for weekends and evenings."/>
   <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
    <iframe title="Map of Tandoori Mahal" src={site.mapEmbed} loading="lazy" className="min-h-[380px] w-full rounded-[28px] border border-gold/30"/>
    <div className="space-y-7">
     <div><h3 className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Location</h3>
      <p className="mt-3 flex gap-2 text-taupe"><FaMapMarkerAlt className="mt-1 text-gold"/>{site.address}</p>
      <a href={site.maps} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 font-semibold text-gold-light">Get Directions <FaArrowRight/></a></div>
     <div><h3 className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Contact</h3>
      <a href={site.phoneHref} className="mt-3 flex gap-2 text-taupe hover:text-gold-light"><FaPhoneAlt className="mt-1 text-gold"/>{site.phone}</a></div>
     <div><h3 className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Opening Hours</h3>
      <p className="mt-3 flex justify-between border-b border-white/10 pb-2 text-taupe"><span>Monday–Sunday</span><span>11:30–23:30</span></p>
      <p className="mt-2 flex justify-between text-taupe"><span>Lunch Mon–Fri</span><span>11:30–16:00</span></p></div>
     <div className="flex flex-wrap gap-3"><GoldBtn href="/reservation">Reserve a Table</GoldBtn><GoldBtn href="/contact" outline>All Contact Details</GoldBtn></div>
    </div>
   </div>
  </div>
 </section>

 {/* Gallery strip */}
 <section className="mx-auto max-w-site px-5 py-14 lg:px-8">
  <SectionTitle center eyebrow="Gallery" title="Follow the flavour." copy="Pictures from our dining room, counter and kitchen – straight from Tandoori Mahal."/>
  <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
   {gallery.slice(0,6).map(([src,cap])=><Link key={src} href="/gallery" className="group overflow-hidden rounded-3xl border border-gold/20">
    <img src={src} alt={cap} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"/>
   </Link>)}
  </div>
  <div className="mt-8 text-center"><GoldBtn href="/gallery" outline>Open Gallery</GoldBtn></div>
 </section>

 {/* Blog teaser */}
 <section className="bg-[#100d09] py-16">
  <div className="mx-auto max-w-site px-5 lg:px-8">
   <div className="flex flex-wrap items-end justify-between gap-5">
    <SectionTitle eyebrow="From the Blog" title="Stories from the kitchen."/>
    <GoldBtn href="/blog" outline>Visit the Blog</GoldBtn>
   </div>
   <div className="mt-10 grid gap-5 md:grid-cols-3">
    {[
     ['Halal in Köpenick','What 100% Halal means with us – and why Chicken Tikka is one of our classics.','/blog/chicken-tikka-charcoal-oven'],
     ['Lunch at Tandoori Mahal','Basmati rice, salad and soup of the day: our lunch specials Monday to Friday.','/blog/lunch-specials-basmati-rice-salad-soup'],
     ['Tandoori Biryani','Fragrant rice, rich spices and specialities from the charcoal oven.','/blog/tandoori-biryani'],
    ].map(([t,c,href])=><Link key={t} href={href} className="rounded-[24px] border border-gold/20 bg-coal p-7 transition hover:-translate-y-1">
     <Eyebrow>Guide</Eyebrow><h3 className="mt-3 font-serif text-2xl leading-snug">{t}</h3><p className="mt-3 text-sm leading-relaxed text-taupe">{c}</p>
    </Link>)}
   </div>
  </div>
 </section>

 {/* FAQ */}
 <section className="mx-auto max-w-site px-5 py-14 lg:px-8">
  <SectionTitle center eyebrow="FAQ" title="Good to know."/>
  <div className="mx-auto mt-10 max-w-4xl"><Faq items={faqs}/></div>
 </section>
 </>;
}
