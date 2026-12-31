'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState} from 'react';
import {FaPhoneAlt,FaWhatsapp,FaMapMarkerAlt,FaBars,FaTimes,FaStar} from 'react-icons/fa';
import {site,nav,moreNav} from '@/lib/site-data';

export function GoldBtn({href,children,outline=false,className=''}) {
 return <Link href={href} className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] transition hover:brightness-110 ${outline?'border border-gold text-cream bg-black/30':'bg-gradient-to-r from-gold-light to-gold text-black'} ${className}`}>{children}</Link>;
}
export function Eyebrow({children,center=false}) {
 return <p className={`text-[11px] font-bold uppercase tracking-[0.32em] text-gold ${center?'text-center':''}`}>{children}</p>;
}
export function SectionTitle({eyebrow,title,copy,center=false,dark=false}) {
 return <div className={`reveal ${center?'mx-auto text-center':''} max-w-3xl`}>
  <Eyebrow center={center}>{eyebrow}</Eyebrow>
  <h2 className={`mt-3 font-serif text-4xl leading-tight md:text-5xl ${dark?'text-[#211a10]':'text-cream'}`}>{title}</h2>
  {copy&&<p className={`mt-4 leading-relaxed ${dark?'text-[#5c5040]':'text-taupe'}`}>{copy}</p>}
 </div>;
}
export function PageHero({eyebrow,title,copy,img,children}) {
 return <section className="pattern relative overflow-hidden bg-ink">
  <div className="mx-auto grid max-w-site items-center gap-10 px-5 py-10 md:grid-cols-2 md:py-14 lg:px-8">
   <div className="reveal">
    <Eyebrow>{eyebrow}</Eyebrow>
    <h1 className="mt-4 font-serif text-5xl leading-[1.05] text-cream md:text-6xl">{title}</h1>
    {copy&&<p className="mt-5 max-w-xl leading-relaxed text-taupe">{copy}</p>}
    {children&&<div className="mt-8 flex flex-wrap gap-3">{children}</div>}
   </div>
   {img&&<div className="reveal relative mx-auto w-full max-w-md">
     <img src={img} alt="Tandoori Mahal" className="arch aspect-[4/5] w-full border border-gold/60 object-cover"/>
     <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-gold/50 bg-black/85 px-4 py-2 text-xs">
       <FaStar className="text-gold"/> {site.rating} · {site.reviews} Google reviews · 100% Halal
     </div>
   </div>}
  </div>
 </section>;
}

export default function Header(){
 const path=usePathname(); const [open,setOpen]=useState(false);
 return <>
 <header className="sticky top-0 z-50 shadow-lg shadow-black/40">
  <div className="bg-black text-[11px] text-taupe">
   <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-5 py-2 lg:px-8">
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
     <a href={site.phoneHref} className="flex items-center gap-2 hover:text-gold-light"><FaPhoneAlt className="text-gold"/>{site.phone}</a>
     <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-semibold text-[#25d366] hover:text-gold-light"><FaWhatsapp className="text-sm"/>WhatsApp</a>
     <a href={site.maps} target="_blank" rel="noreferrer" className="hidden items-center gap-2 hover:text-gold-light sm:flex"><FaMapMarkerAlt className="text-gold"/>{site.address}</a>
    </div>
    <span className="hidden md:block">{site.hours}</span>
   </div>
  </div>
  <div className="border-b border-gold/25 bg-ink/95 backdrop-blur">
   <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-5 py-3 lg:px-8">
    <Link href="/" className="flex items-center gap-3">
     <img src={site.logo} alt="Tandoori Mahal Logo" className="h-12 w-12 rounded-full border border-gold object-cover"/>
     <span className="leading-none"><span className="block font-serif text-xl text-cream">Tandoori <span className="italic text-gold-light">Mahal</span></span>
     <span className="mt-1 block text-[9px] uppercase tracking-[0.22em] text-taupe">Berlin-Köpenick · since 2001</span></span>
    </Link>
    <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
     {nav.map(([label,href])=>(
      <Link key={href} href={href} className={`border-b-2 pb-1 text-[11px] font-bold uppercase tracking-[0.13em] transition hover:text-gold-light ${path===href?'border-gold text-gold-light':'border-transparent text-cream'}`}>{label}</Link>
     ))}
    </nav>
    <div className="hidden items-center gap-2 lg:flex">
     <GoldBtn href="/reservation" outline className="!px-4 !py-2.5">Reserve a Table</GoldBtn>
     <GoldBtn href="/order" className="!px-4 !py-2.5">Order Online</GoldBtn>
    </div>
    <button onClick={()=>setOpen(true)} aria-label="Open menu" className="rounded-full border border-gold/50 p-3 text-cream xl:hidden"><FaBars/></button>
   </div>
  </div>
 </header>
 {open&&<div className="fixed inset-0 z-[70] bg-black/70" onClick={()=>setOpen(false)}>
  <aside className="absolute right-0 top-0 h-full w-[86%] max-w-sm overflow-y-auto bg-coal p-6 shadow-2xl" onClick={e=>e.stopPropagation()}>
   <div className="flex items-center justify-between">
    <span className="font-serif text-2xl">Menu</span>
    <button onClick={()=>setOpen(false)} aria-label="Close menu" className="rounded-full border border-gold/50 p-2"><FaTimes/></button>
   </div>
   <nav className="mt-8 space-y-1">
    {nav.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)} className={`block rounded-lg px-3 py-3 font-serif text-xl ${path===href?'text-gold-light':'text-cream'}`}>{path===href?'• ':''}{label}</Link>)}
   </nav>
   <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.3em] text-taupe">More</p>
   <div className="mt-3 grid grid-cols-2 gap-2">
    {moreNav.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)} className="rounded-lg bg-white/5 px-3 py-3 text-sm">{label}</Link>)}
   </div>
   <div className="mt-8 grid gap-3">
    <GoldBtn href="/order">Order Online</GoldBtn>
    <GoldBtn href="/reservation" outline>Reserve a Table</GoldBtn>
   </div>
   <p className="mt-8 text-sm text-taupe">{site.phone}<br/>{site.address}</p>
   <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#25d366]/70 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#25d366]"><FaWhatsapp/> Message on WhatsApp</a>
  </aside>
 </div>}
 <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-gold/30 bg-black/95 text-center text-[11px] font-bold uppercase tracking-wider lg:hidden">
  <a href={site.phoneHref} className="py-3.5">Call</a>
  <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1 py-3.5 text-[#25d366]"><FaWhatsapp/> WhatsApp</a>
  <Link href="/order" className="bg-gradient-to-r from-gold-light to-gold py-3.5 text-black">Order</Link>
  <Link href="/reservation" className="py-3.5">Reserve</Link>
 </div>
 </>;
}
