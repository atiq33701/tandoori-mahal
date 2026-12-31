import Link from 'next/link';
import {notFound} from 'next/navigation';
import {FaArrowLeft,FaArrowRight,FaPhoneAlt,FaUtensils,FaWhatsapp} from 'react-icons/fa';
import {blogPosts,getPost} from '@/lib/blog-data';
import {site} from '@/lib/site-data';

export function generateStaticParams(){return blogPosts.map(p=>({slug:p.slug}));}
export function generateMetadata({params}){
 const p=getPost(params.slug);
 if(!p)return {title:'Blog'};
 return {title:p.title,description:p.excerpt};
}
export default function BlogArticle({params}){
 const p=getPost(params.slug);
 if(!p)notFound();
 const related=p.related.map(getPost).filter(Boolean);
 return <>
  <section className="relative">
   <img src={p.img} alt="" className="h-[300px] w-full object-cover md:h-[440px]"/>
   <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent"/>
  </section>
  <section className="bg-[#fdfcf9] pb-16 pt-10 text-[#211a10]">
   <div className="mx-auto max-w-3xl px-5">
    <Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-[#b07f1e] hover:underline"><FaArrowLeft/> Back to Blog</Link>
    <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
     <span className="rounded-full bg-gradient-to-r from-gold-light to-gold px-3 py-1.5 font-bold text-black">Tandoori Mahal</span>
     <span className="rounded-full border border-[#d8c9a8] bg-white px-3 py-1.5 font-semibold text-[#6b5c46]">{p.cat}</span>
     <span className="rounded-full border border-[#d8c9a8] bg-white px-3 py-1.5 font-semibold text-[#6b5c46]">{p.dish.name} · {p.dish.price}</span>
    </div>
    <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[#141210] md:text-5xl">{p.title}</h1>
    <p className="mt-4 text-lg leading-relaxed text-[#6f6a61]">{p.excerpt}</p>
    {p.body.map((para,i)=><p key={i} className="mt-6 text-[17px] leading-[1.85] text-[#2c2822]">{para}</p>)}
    <h2 className="mt-10 text-2xl font-extrabold text-[#141210]">{p.heading}</h2>
    <p className="mt-4 text-[17px] leading-[1.85] text-[#2c2822]">{p.after}</p>

    <aside className="mt-10 rounded-[24px] border border-[#e2d3ae] bg-[#f7f0dd] p-6 md:p-7">
     <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-[#8a6a24]"><FaUtensils/> On Our Menu</p>
     <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
      <div>
       <h3 className="font-serif text-3xl">{p.dish.name}</h3>
       <p className="mt-1 text-sm text-[#6b5c46]">Category: {p.dish.category}</p>
       {p.dish.note&&<p className="mt-2 max-w-md text-sm leading-relaxed text-[#6b5c46]">{p.dish.note}</p>}
      </div>
      <span className="rounded-full bg-[#171310] px-4 py-2 font-serif text-lg text-gold-light">{p.dish.price}</span>
     </div>
     <div className="mt-6 flex flex-wrap gap-3">
      <Link href="/our-menu" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-light to-gold px-6 py-3 text-xs font-bold uppercase tracking-wider text-black">View Our Menu <FaArrowRight/></Link>
      <Link href="/order" className="inline-flex items-center gap-2 rounded-full border border-[#b99b57] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#5c4a1e]">Order</Link>
      <a href={site.whatsappOrderHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black"><FaWhatsapp/> Order on WhatsApp</a>
     </div>
     <p className="mt-4 text-xs text-[#8a795c]">Tandoori Mahal, {site.address} · {site.hours} · <a href={site.phoneHref} className="font-semibold underline">{site.phone}</a></p>
    </aside>
   </div>

   {related.length>0&&<div className="mx-auto mt-14 max-w-site px-5 lg:px-8">
    <h2 className="font-serif text-3xl">Discover More Dishes</h2>
    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
     {related.map(r=><Link key={r.slug} href={`/blog/${r.slug}`} className="group overflow-hidden rounded-[24px] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <img src={r.img} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"/>
      <div className="p-6">
       <p className="text-xs text-[#8a795c]">Tandoori Mahal · {r.cat}</p>
       <h3 className="mt-2 font-serif text-xl leading-snug">{r.title}</h3>
       <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8a6a24]">Read Article <FaArrowRight/></span>
      </div>
     </Link>)}
    </div>
    <div className="mt-10 flex flex-wrap gap-3">
     <Link href="/blog" className="inline-flex items-center gap-2 rounded-full border border-[#b99b57] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#5c4a1e]"><FaArrowLeft/> All Blog Posts</Link>
     <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-[#171310] px-6 py-3 text-xs font-bold uppercase tracking-wider text-cream"><FaPhoneAlt/> Reserve a table: {site.phone}</a>
    </div>
   </div>}
  </section>
 </>;
}
