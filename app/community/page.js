import {PageHero,GoldBtn,SectionTitle} from '@/components/Header';
import {photos} from '@/lib/site-data';
export const metadata={title:'Community'};
export default function CommunityPage(){
 return <>
  <PageHero eyebrow="Community" title={<>Together at the <span className="italic text-gold-light">table.</span></>} copy="Since 2001, Tandoori Mahal has been a meeting place in Berlin-Köpenick – for families, friends, colleagues and everyone who loves Indian-Pakistani cuisine." img={photos.interior8}>
   <GoldBtn href="/catering">Request Catering</GoldBtn><GoldBtn href="/contact" outline>Contact</GoldBtn>
  </PageHero>
  <section className="mx-auto max-w-site px-5 py-16 lg:px-8">
   <SectionTitle eyebrow="Together" title="A place for every occasion."/>
   <div className="mt-10 grid gap-6 md:grid-cols-3">
    {[[photos.interior1,'Family meals','Kids dishes, high chairs and large platters to share.'],[photos.birthday,'Celebrations & catering','From a small gathering to a company party – personal advice included.'],[photos.interior11,'Open to everyone','Family-friendly, LGBTQ+ friendly and wheelchair accessible.']].map(([img,t,c])=>
     <article key={t} className="group overflow-hidden rounded-[24px] border border-gold/25 bg-coal">
      <img src={img} alt={t} className="aspect-[4/3] w-full object-cover transition group-hover:scale-105"/>
      <div className="p-6"><h3 className="font-serif text-2xl">{t}</h3><p className="mt-2 text-sm text-taupe">{c}</p></div>
     </article>)}
   </div>
   <div className="mt-12 grid gap-5 md:grid-cols-3">
    {['“The Chicken Korma is tender, the sauce nutty and creamy.”','“Friendly staff, great service.”','“Very well-rounded flavour, lovingly prepared.”'].map(q=>
     <blockquote key={q} className="rounded-[24px] border border-gold/25 bg-coal p-7 font-serif text-xl italic leading-relaxed">{q}<span className="mt-4 block font-sans text-xs not-italic uppercase tracking-wider text-taupe">Google review</span></blockquote>)}
   </div>
  </section>
 </>;
}
