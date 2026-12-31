import {PageHero,GoldBtn} from '@/components/Header';
import {photos} from '@/lib/site-data';
export const metadata={title:'Our Story'};
export default function StoryPage(){
 return <>
  <section className="bg-cream text-[#211a10]">
   <div className="mx-auto grid max-w-site items-center gap-12 px-5 py-14 md:grid-cols-2 lg:px-8">
    <div>
     <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-gold-dark">Our Story</p>
     <h1 className="mt-4 font-serif text-5xl leading-tight md:text-6xl">The Story Behind Tandoori Mahal</h1>
     <p className="mt-5 leading-relaxed text-[#5c5040]">In Berlin-Köpenick since 2001: authentic Indian-Pakistani cuisine, 100% Halal and over 25 years of experience.</p>
    </div>
    <div className="relative mx-auto w-full max-w-lg">
     <img src={photos.interior7} alt="Dining room" className="aspect-square w-full rounded-full border border-gold object-cover"/>
     <img src={photos.kebab} alt="Speciality" className="absolute -left-4 top-8 h-32 w-32 rounded-full border-4 border-cream object-cover"/>
     <img src={photos.onion} alt="Starter" className="absolute -bottom-4 left-10 h-28 w-28 rounded-full border-4 border-cream object-cover"/>
    </div>
   </div>
  </section>
  <section className="mx-auto max-w-3xl px-5 py-16 text-lg leading-relaxed text-cream/90">
   <p><span className="float-left mr-3 font-serif text-7xl leading-[0.85] text-gold-light">S</span>ince 2001, Tandoori Mahal has delighted its guests in Berlin-Köpenick with authentic Indian-Pakistani cuisine. The restaurant was founded by Jamshed Awais Bhatti – with the aim of combining traditional recipes, fresh ingredients and warm hospitality in one place.</p>
   <p className="mt-6">The house is known for Chicken Tikka, Tandoori Biryani and fresh Taza Sabzi. Many specialities are made in the Pakistani charcoal oven, the tandoori, and served with basmati rice, salad and three sauces.</p>
   <blockquote className="my-10 border-l-2 border-gold pl-6 font-serif text-3xl italic text-gold-light">Good Food · Good Mood</blockquote>
   <p>Whether it is lunch specials on a weekday, a family dinner in the evening, pickup, delivery or catering for a celebration: at Tandoori Mahal guests find a wide choice – from mild korma dishes and medium-hot masala specialities to vegetarian and vegan options.</p>
   <p className="mt-6">The dining room with its arches, chandeliers and red accents creates a calm, cosy atmosphere. Families are welcome, children have their own dishes, and access is wheelchair friendly.</p>
   <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {[['Since 2001','In Berlin-Köpenick'],['25+ years','Experience'],['100% Halal','Indian-Pakistani'],['4.4 / 610','Google reviews']].map(([t,c])=>
     <div key={t} className="rounded-3xl border border-gold/30 bg-coal p-6 text-center"><strong className="block font-serif text-2xl text-gold-light">{t}</strong><span className="mt-1 block text-sm text-taupe">{c}</span></div>)}
   </div>
   <div className="mt-14 text-center">
    <h2 className="font-serif text-4xl">Taste our story.</h2>
    <div className="mt-7 flex flex-wrap justify-center gap-3"><GoldBtn href="/our-menu">View Our Menu</GoldBtn><GoldBtn href="/reservation" outline>Reserve a Table</GoldBtn></div>
   </div>
  </section>
 </>;
}
