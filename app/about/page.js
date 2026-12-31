import {PageHero,GoldBtn,SectionTitle} from '@/components/Header';
import {photos} from '@/lib/site-data';
import {FaLeaf,FaHeart,FaUsers} from 'react-icons/fa';
export const metadata={title:'About'};
export default function AboutPage(){
 return <>
  <PageHero eyebrow="About" title={<>Indian-Pakistani cuisine, <span className="italic text-gold-light">with heart.</span></>} copy="Tandoori Mahal in Berlin-Köpenick has stood for 100% Halal, fresh ingredients and charcoal-oven specialities since 2001." img={photos.interior4}>
   <GoldBtn href="/our-menu">Our Menu</GoldBtn><GoldBtn href="/reservation" outline>Reserve</GoldBtn>
  </PageHero>
  <section className="mx-auto grid max-w-site items-center gap-12 px-5 py-16 md:grid-cols-2 lg:px-8">
   <img src={photos.taj} alt="Restaurant" className="arch aspect-[4/3] w-full border border-gold/50 object-cover"/>
   <div>
    <SectionTitle eyebrow="Welcome" title="A meeting place for lovers of Indian cuisine." copy="Founded by Jamshed Awais Bhatti, Tandoori Mahal has been a fixture in Köpenick for over 25 years – known for Chicken Tikka, Tandoori Biryani and fresh Taza Sabzi."/>
    <div className="mt-8 grid grid-cols-3 gap-4 text-center">
     {[['2001','founded'],['4.4','Google'],['610','reviews']].map(([n,l])=><div key={l} className="rounded-3xl border border-gold/25 bg-coal p-5"><strong className="block font-serif text-3xl text-gold-light">{n}</strong><span className="text-xs uppercase tracking-wider text-taupe">{l}</span></div>)}
    </div>
   </div>
  </section>
  <section className="bg-cream py-16 text-[#211a10]">
   <div className="mx-auto max-w-site px-5 lg:px-8">
    <div className="grid gap-5 md:grid-cols-2">
     <article className="rounded-[28px] bg-white/80 p-8"><h2 className="font-serif text-3xl">Our Mission</h2><p className="mt-3 leading-relaxed text-[#5c5040]">Authentic Indian-Pakistani dishes at fair prices – fresh, halal and prepared with care, to enjoy here, for pickup or delivery.</p></article>
     <article className="rounded-[28px] bg-white/80 p-8"><h2 className="font-serif text-3xl">Our Vision</h2><p className="mt-3 leading-relaxed text-[#5c5040]">To remain a favourite meeting place in Berlin-Köpenick, where family, friends and colleagues enjoy traditional flavour in a cosy atmosphere.</p></article>
    </div>
    <h2 className="mt-14 text-center font-serif text-4xl">Our Values</h2>
    <div className="mt-8 grid gap-5 md:grid-cols-3">
     {[[FaLeaf,'Fresh & halal','100% Halal with many vegetarian and vegan options.'],[FaHeart,'With care','Specialities like Chicken Masala and Tandoori Biryani, made with attention to detail.'],[FaUsers,'For everyone','Family-friendly, wheelchair accessible, with room for groups.']].map(([Icon,t,c])=>
      <article key={t} className="rounded-[24px] border border-[#e2d3ae] bg-white/70 p-7 text-center"><Icon className="mx-auto text-3xl text-gold-dark"/><h3 className="mt-4 font-serif text-2xl">{t}</h3><p className="mt-2 text-sm text-[#6b5c46]">{c}</p></article>)}
    </div>
   </div>
  </section>
 </>;
}
