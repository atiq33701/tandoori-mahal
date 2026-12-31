'use client';
import Link from 'next/link';
import {FaPhoneAlt,FaWhatsapp,FaMapMarkerAlt,FaClock,FaArrowUp,FaArrowRight,FaCheckCircle} from 'react-icons/fa';
import {site,nav,moreNav} from '@/lib/site-data';
import {GoldBtn} from './Header';

export default function Footer(){
 const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
 const today=days[new Date().getDay()];
 const links=[...nav,...moreNav];
 return <footer className="border-t border-gold/25 bg-[#070605] pb-16 lg:pb-0">
  <div className="mx-auto grid max-w-site gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
   <div>
    <div className="flex items-center gap-3">
     <img src={site.logo} alt="Tandoori Mahal Logo" className="h-14 w-14 rounded-full border border-gold object-cover"/>
     <span className="font-serif text-2xl">Tandoori <span className="italic text-gold-light">Mahal</span></span>
    </div>
    <p className="mt-4 text-sm leading-relaxed text-taupe">Authentic Indian-Pakistani cuisine in Berlin-Köpenick – since 2001, with tandoori specialities from the charcoal oven.</p>
    <div className="mt-5 flex items-center gap-3 rounded-2xl border border-gold/50 p-4">
     <FaCheckCircle className="shrink-0 text-2xl text-gold"/>
     <span><strong className="block text-cream">100% Halal</strong><span className="text-xs text-taupe">Indian Cuisine · Café · Cocktail Bar</span></span>
    </div>
   </div>
   <div>
    <h3 className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Explore</h3>
    <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
     {links.map(([label,href])=><Link key={href+label} href={href} className="text-taupe transition hover:text-gold-light">{label}</Link>)}
    </div>
   </div>
   <div>
    <h3 className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Visit Us</h3>
    <p className="mt-5 flex gap-2 text-sm text-taupe"><FaMapMarkerAlt className="mt-0.5 shrink-0 text-gold"/>{site.address}</p>
    <a href={site.maps} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-light">Get Directions <FaArrowRight/></a>
    <h4 className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-cream"><FaClock className="text-gold"/> Opening Hours</h4>
    <div className="mt-3 space-y-2 text-sm">
     <p className="flex items-center justify-between rounded-full bg-gold/15 px-3 py-2"><span>{today}</span><span className="flex items-center gap-2">11:30–23:30 <span className="rounded-full bg-gold px-2 py-0.5 text-[9px] font-bold text-black">TODAY</span></span></p>
     <p className="flex justify-between px-3 text-taupe"><span>Monday–Sunday</span><span>11:30–23:30</span></p>
     <p className="flex justify-between px-3 text-taupe"><span>Lunch Mon–Fri</span><span>11:30–16:00</span></p>
    </div>
   </div>
   <div>
    <h3 className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Contact</h3>
    <a href={site.phoneHref} className="mt-5 flex items-center gap-2 text-taupe hover:text-gold-light"><FaPhoneAlt className="text-gold"/>{site.phone}</a>
    <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-2 font-semibold text-[#25d366] hover:text-gold-light"><FaWhatsapp className="text-lg"/>WhatsApp: {site.phone}</a>
    <p className="mt-3 text-sm text-taupe">Pickup & Delivery<br/>Minimum order €20 within 5 km<br/>€30 from 5 to 7 km</p>
    <div className="mt-6 grid gap-3">
     <GoldBtn href="/order">Order Online</GoldBtn>
     <GoldBtn href="/reservation" outline>Reserve a Table</GoldBtn>
    </div>
   </div>
  </div>
  <div className="border-t border-white/10">
   <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-taupe lg:px-8">
    <span>© {new Date().getFullYear()} Tandoori Mahal · Amtsstraße 5, 12555 Berlin</span>
    <span className="hidden md:block">Good Food · Good Mood</span>
    <button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} className="flex items-center gap-2 font-bold uppercase tracking-wider text-cream">Back to top <FaArrowUp className="text-gold"/></button>
   </div>
  </div>
 </footer>;
}
