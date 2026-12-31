import Link from 'next/link';
import {FaArrowRight} from 'react-icons/fa';
import {photos} from '@/lib/site-data';
import {blogPosts} from '@/lib/blog-data';
export const metadata={title:'Blog',description:'Stories and information about Tandoori Mahal dishes in Berlin-Köpenick – Chicken Tikka, Tandoori Biryani, Taza Sabzi and more.'};
export default function BlogPage(){
 return <>
  <section className="relative overflow-hidden">
   <img src={photos.interior6} alt="" className="absolute inset-0 h-full w-full object-cover"/>
   <div className="absolute inset-0 bg-black/70"/>
   <div className="relative mx-auto max-w-site px-5 py-14 text-center lg:px-8">
    <h1 className="font-serif text-6xl md:text-7xl">Blog</h1>
    <p className="mt-4 text-cream/85">News and stories from Tandoori Mahal – click a post to learn more about the dish.</p>
   </div>
  </section>
  <section className="bg-[#f7f3ea] py-14 text-[#211a10]">
   <div className="mx-auto grid max-w-site gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
    {blogPosts.map(p=><Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-[24px] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
     <img src={p.img} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"/>
     <div className="p-6">
      <p className="flex items-center gap-2 text-xs text-[#8a795c]"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold font-bold text-black">T</span> Tandoori Mahal · {p.cat}</p>
      <h2 className="mt-3 font-serif text-2xl leading-snug">{p.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-[#6b5c46]">{p.excerpt}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8a6a24]">Read Article <FaArrowRight/></span>
     </div>
    </Link>)}
   </div>
  </section>
 </>;
}
