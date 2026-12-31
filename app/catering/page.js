import {PageHero,GoldBtn,SectionTitle} from '@/components/Header';
import {CateringTabs,EnquiryForm} from '@/components/Interactive';
import {photos,site} from '@/lib/site-data';
import {FaUsers,FaUtensils,FaTruck} from 'react-icons/fa';
export const metadata={title:'Catering'};
export default function CateringPage(){
 return <>
  <PageHero eyebrow="Catering" title={<>Traditional flavour, <span className="italic text-gold-light">an unforgettable celebration.</span></>} copy="We take care of your next celebration, so you can relax, enjoy and spend time with your guests." img={photos.spread}>
   <GoldBtn href="#anfrage">Request Catering</GoldBtn><GoldBtn href="/our-menu" outline>View Our Menu</GoldBtn>
  </PageHero>
  <section className="mx-auto max-w-site px-5 py-8 lg:px-8">
   <div className="grid gap-4 rounded-[28px] border border-gold/30 bg-coal p-6 sm:grid-cols-3">
    {[[FaUsers,'For groups & events','Family, friends and companies'],[FaUtensils,'Tandoori specialities','From the charcoal oven'],[FaTruck,'Pickup & delivery','By arrangement in Berlin']].map(([Icon,t,c])=>
     <div key={t} className="flex gap-4"><Icon className="mt-1 text-2xl text-gold"/><span><strong className="block">{t}</strong><span className="text-sm text-taupe">{c}</span></span></div>)}
   </div>
  </section>
  <section className="mx-auto max-w-site px-5 py-14 lg:px-8">
   <SectionTitle eyebrow="Occasions" title="Perfect for every occasion." copy="From weddings to company parties – build your menu from grill, curry, biryani, vegetarian dishes and desserts."/>
   <div className="mt-9"><CateringTabs/></div>
  </section>
  <section className="bg-cream py-16 text-[#211a10]">
   <div className="mx-auto max-w-site px-5 lg:px-8">
    <SectionTitle dark eyebrow="Platters to Share" title="Large platters for your guests." copy="Vegetarian Platter, Shahi Platter, Grill Platter and Tandoori Mahal Platter – details and prices are on our menu."/>
    <div className="mt-9 grid gap-5 md:grid-cols-3">
     {[['Vegetarian Platter','For 2–4 people','from 42,00 €'],['Shahi Platter','For 2–4 people','from 49,90 €'],['Grill Platter','With aperitif, soup, grill and dessert','from 52,00 €']].map(([t,c,p])=>
      <article key={t} className="rounded-[24px] border border-[#e2d3ae] bg-white/80 p-7"><h3 className="font-serif text-2xl">{t}</h3><p className="mt-2 text-sm text-[#6b5c46]">{c}</p><p className="mt-4 font-serif text-xl text-[#8a6a24]">{p}</p></article>)}
    </div>
   </div>
  </section>
  <section id="anfrage" className="mx-auto grid max-w-site scroll-mt-32 gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8">
   <div>
    <SectionTitle eyebrow="Enquiry" title="Let us plan your celebration." copy="Tell us the occasion, number of guests and dishes you would like. For large groups and weekends, we recommend enquiring early."/>
    <a href={site.phoneHref} className="mt-7 inline-block font-serif text-3xl text-gold-light">{site.phone}</a>
    <p className="mt-3 text-taupe">{site.address}<br/>{site.hours}</p>
   </div>
   <EnquiryForm title="Request Catering" fields="catering"/>
  </section>
 </>;
}
