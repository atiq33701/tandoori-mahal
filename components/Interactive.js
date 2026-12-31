'use client';
import Link from 'next/link';
import {useEffect,useMemo,useRef,useState} from 'react';
import {FaChevronLeft,FaChevronRight,FaPlus,FaMinus,FaSearch,FaTimes,FaPhoneAlt,FaWhatsapp,FaCheckCircle,FaSearchPlus,FaBars,FaCheck,FaInfoCircle} from 'react-icons/fa';
import {photos,site} from '@/lib/site-data';
import {assignMenuPhotos} from '@/lib/menu-photos';
import {GoldBtn,Eyebrow} from './Header';

export function PosterCarousel(){
 const slides=[
  {img:photos.interior1,eyebrow:'Lunch Specials',title:'Monday to Friday, 11:30–16:00',copy:'All lunch dishes with basmati rice, salad and soup of the day – except public holidays.',href:'/our-menu',cta:'View Lunch Menu'},
  {img:photos.spread,eyebrow:'Delivery & Pickup',title:'Your favourite food, at home too',copy:'Minimum order €20 within 5 km and €30 from 5 to 7 km. Simply call and order.',href:'/order',cta:'How to Order'},
  {img:photos.birthday,eyebrow:'Catering & Celebrations',title:'Traditional flavour, unforgettable celebration',copy:'Catering for family, friends and companies – talk to us about your event.',href:'/catering',cta:'Request Catering'},
 ];
 const [i,setI]=useState(0);
 useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%slides.length),6000);return ()=>clearInterval(t);},[]);
 const s=slides[i];
 return <section className="bg-ink px-5 pb-4 lg:px-8">
  <div className="relative mx-auto max-w-site overflow-hidden rounded-[28px] border border-gold/30">
   <img key={s.img} src={s.img} alt="" className="h-[420px] w-full object-cover md:h-[460px]"/>
   <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-transparent"/>
   <div className="absolute inset-0 flex max-w-2xl flex-col justify-center p-7 md:p-12">
    <Eyebrow>{s.eyebrow}</Eyebrow>
    <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{s.title}</h2>
    <p className="mt-4 max-w-lg text-cream/85">{s.copy}</p>
    <div className="mt-7"><GoldBtn href={s.href}>{s.cta}</GoldBtn></div>
   </div>
   <button aria-label="Previous image" onClick={()=>setI((i+slides.length-1)%slides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-gold/60 bg-black/70 p-3"><FaChevronLeft/></button>
   <button aria-label="Next image" onClick={()=>setI((i+1)%slides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-gold/60 bg-black/70 p-3"><FaChevronRight/></button>
   <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">{slides.map((_,n)=><button key={n} aria-label={`Image ${n+1}`} onClick={()=>setI(n)} className={`h-2 rounded-full transition-all ${n===i?'w-8 bg-gold':'w-2 bg-white/50'}`}/>)}</div>
  </div>
 </section>;
}

export function Faq({items}){
 const [open,setOpen]=useState(0);
 return <div className="divide-y divide-white/10 border-y border-white/10">
  {items.map(([q,a],i)=><div key={q}>
   <button onClick={()=>setOpen(open===i?-1:i)} className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold text-cream">
    {q}{open===i?<FaMinus className="shrink-0 text-gold"/>:<FaPlus className="shrink-0 text-gold"/>}
   </button>
   {open===i&&<p className="max-w-3xl pb-6 leading-relaxed text-taupe">{a}</p>}
  </div>)}
 </div>;
}


export function MenuExplorer({categories}){
 const [query,setQuery]=useState(''); const [active,setActive]=useState('all');
 const [selected,setSelected]=useState(null); const [photoView,setPhotoView]=useState(false);
 const [browse,setBrowse]=useState(false); const [searchOpen,setSearchOpen]=useState(false);
 const refs=useRef({}); const pillsRef=useRef(null); const pillRefs=useRef({}); const lockRef=useRef(0);
 const photoMap=useMemo(()=>assignMenuPhotos(categories),[categories]);
 const photoFor=(c,it)=>photoMap.get(`${c.id}:${it._idx}`)||null;
 const shown=useMemo(()=>{
  const q=query.trim().toLowerCase();
  return categories.map(c=>({...c,items:c.items.map((it,_idx)=>({...it,_idx})).filter(it=>!q||`${it.name} ${it.desc||''}`.toLowerCase().includes(q))})).filter(c=>c.items.length);
 },[categories,query]);
 const go=id=>{setActive(id);setBrowse(false);lockRef.current=Date.now()+1200;
  if(id==='all')window.scrollTo({top:(refs.current.top?.offsetTop||0)-150,behavior:'smooth'});
  else refs.current[id]?.scrollIntoView({behavior:'smooth',block:'start'});};
 const scrollPills=dir=>pillsRef.current?.scrollBy({left:dir*320,behavior:'smooth'});
 const closeItem=()=>{setSelected(null);setPhotoView(false);};
 useEffect(()=>{
  const onKey=e=>{if(e.key==='Escape'){closeItem();setBrowse(false);}};
  window.addEventListener('keydown',onKey);return ()=>window.removeEventListener('keydown',onKey);
 },[]);
 useEffect(()=>{
  const sections=shown.map(c=>refs.current[c.id]).filter(Boolean);
  if(!sections.length)return;
  const obs=new IntersectionObserver(entries=>{
   if(Date.now()<lockRef.current)return;
   const hit=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];
   if(hit)setActive(hit.target.dataset.cat);
  },{rootMargin:'-190px 0px -55% 0px',threshold:0});
  sections.forEach(el=>obs.observe(el));
  return ()=>obs.disconnect();
 },[shown]);
 useEffect(()=>{
  const pill=pillRefs.current[active],bar=pillsRef.current;
  if(pill&&bar)bar.scrollTo({left:pill.offsetLeft-bar.clientWidth/2+pill.clientWidth/2,behavior:'smooth'});
 },[active]);
 const pillCls=id=>`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition ${active===id?'border-transparent bg-gradient-to-r from-gold-light to-gold text-black shadow':'border-[#ddd0ae] bg-[#fdfaf2] text-[#4a3f2c] hover:bg-sand'}`;
 return <div ref={el=>refs.current.top=el}>
  <div className="sticky top-[104px] z-30 border-y border-[#e2d3ae] bg-[#f7efdd]/95 text-[#211a10] backdrop-blur">
   <div className="mx-auto flex max-w-site items-center gap-2 px-5 py-3 lg:px-8">
    <button onClick={()=>setBrowse(true)} aria-label="Browse menu" className="shrink-0 rounded-full border border-[#ddd0ae] bg-[#fdfaf2] p-2.5 transition hover:bg-sand"><FaBars/></button>
    <button onClick={()=>scrollPills(-1)} aria-label="Scroll categories back" className="hidden shrink-0 rounded-full border border-[#ddd0ae] bg-[#fdfaf2] p-2.5 transition hover:bg-sand sm:block"><FaChevronLeft/></button>
    <div ref={pillsRef} className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto">
     <button ref={el=>pillRefs.current.all=el} onClick={()=>go('all')} className={pillCls('all')}>All</button>
     {categories.map(c=><button key={c.id} ref={el=>pillRefs.current[c.id]=el} onClick={()=>go(c.id)} className={pillCls(c.id)}>{c.name}</button>)}
    </div>
    <button onClick={()=>scrollPills(1)} aria-label="Scroll categories forward" className="hidden shrink-0 rounded-full border border-[#ddd0ae] bg-[#fdfaf2] p-2.5 transition hover:bg-sand sm:block"><FaChevronRight/></button>
    <button onClick={()=>setSearchOpen(v=>!v)} aria-label="Search dishes" className={`shrink-0 rounded-full border p-2.5 transition ${searchOpen?'border-transparent bg-gradient-to-r from-gold-light to-gold text-black':'border-[#ddd0ae] bg-[#fdfaf2] hover:bg-sand'}`}><FaSearch/></button>
   </div>
   {searchOpen&&<div className="mx-auto max-w-site px-5 pb-3 lg:px-8">
    <label className="relative block">
     <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#8a795c]"/>
     <input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search dishes, e.g. Chicken Tikka…" className="w-full rounded-full border border-[#d8c9a8] bg-white py-2.5 pl-11 pr-4 text-sm outline-none focus:border-gold"/>
    </label>
   </div>}
  </div>

  {browse&&<div className="fixed inset-0 z-[80] bg-black/60" onClick={()=>setBrowse(false)}>
   <aside className="absolute left-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-[#fdf8ec] text-[#211a10] shadow-2xl" onClick={e=>e.stopPropagation()}>
    <div className="flex items-center justify-between border-b border-[#e2d3ae] px-6 py-5">
     <span className="font-serif text-2xl">Browse Menu</span>
     <button onClick={()=>setBrowse(false)} aria-label="Close" className="rounded-full p-2 transition hover:bg-sand"><FaTimes/></button>
    </div>
    <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Menu categories">
     <button onClick={()=>go('all')} className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-semibold transition ${active==='all'?'bg-gradient-to-r from-gold-light to-gold text-black':'hover:bg-sand'}`}>All Categories{active==='all'&&<FaCheck/>}</button>
     {categories.map(c=><button key={c.id} onClick={()=>go(c.id)} className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-semibold transition ${active===c.id?'bg-gradient-to-r from-gold-light to-gold text-black':'hover:bg-sand'}`}>{c.name}{active===c.id&&<FaCheck/>}</button>)}
    </nav>
   </aside>
  </div>}

  <div className="bg-[#f3ead6] text-[#211a10]">
   <div className="mx-auto max-w-site px-5 py-10 lg:px-8">
    {shown.length===0&&<p className="py-16 text-center text-[#5c5040]">No dish found. Please change your search or call us: {site.phone}</p>}
    {shown.map(c=><section key={c.id} data-cat={c.id} ref={el=>refs.current[c.id]=el} className="scroll-mt-44 py-7">
     <h2 className="font-serif text-4xl uppercase tracking-wide">{c.name}</h2>
     {c.note&&<p className="mt-2 max-w-3xl text-xs font-semibold uppercase tracking-[0.14em] text-[#6b5c46]">{c.note}</p>}
     <div className="mt-6 grid gap-4 md:grid-cols-2">
      {c.items.map((it,i)=><button key={it.name+i} onClick={()=>{setSelected({...it,category:c.name,photo:photoFor(c,it)});setPhotoView(false);}} className="group relative flex items-start gap-4 rounded-2xl border border-[#e3d5b3] bg-[#fdfaf2] p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
       {photoFor(c,it)&&<img src={photoFor(c,it)} alt="" loading="lazy" className="h-[72px] w-[72px] shrink-0 rounded-full border border-[#e3d5b3] object-cover"/>}
       <span className="min-w-0 flex-1 pr-6">
        <strong className="block text-[17px] font-bold leading-snug">{it.name}</strong>
        {it.badges?.length>0&&<span className="mt-1.5 flex flex-wrap gap-1.5">{it.badges.map(b=><span key={b} className="inline-flex items-center gap-1 rounded-full border border-[#c9a24b] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#8a6a24]"><FaInfoCircle/>{b}</span>)}</span>}
        {it.desc&&<span className="mt-1.5 line-clamp-2 block text-sm leading-relaxed text-[#6b5c46]">{it.desc}</span>}
        {it.price?<span className="mt-2.5 block font-semibold text-[#7a5c1e]">{it.price}</span>:<span className="mt-2.5 block text-xs text-[#8a795c]">Price on current menu</span>}
       </span>
       <span className="absolute right-4 top-5 flex h-6 w-6 items-center justify-center rounded-full bg-sand text-[10px] text-[#8a6a24] transition group-hover:bg-gold group-hover:text-black"><FaChevronRight/></span>
      </button>)}
     </div>
    </section>)}
   </div>
  </div>

  {selected&&<div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4" onClick={closeItem}>
   <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-[24px] bg-[#fdf8ec] text-[#211a10] shadow-2xl" onClick={e=>e.stopPropagation()}>
    {!photoView?<>
     {selected.photo?<div className="relative">
      <img src={selected.photo} alt="Photo from our restaurant" className="h-60 w-full object-cover sm:h-72"/>
      <button onClick={closeItem} aria-label="Close" className="absolute right-3 top-3 rounded-full bg-black/45 p-2 text-white transition hover:bg-black/70"><FaTimes/></button>
      <button onClick={()=>setPhotoView(true)} className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-black/75 px-4 py-2 text-sm font-semibold text-white transition hover:bg-black"><FaSearchPlus/> View Photo</button>
     </div>:<div className="flex justify-end px-4 pt-4"><button onClick={closeItem} aria-label="Close" className="rounded-full bg-black/10 p-2 text-[#211a10] transition hover:bg-black/20"><FaTimes/></button></div>}
     <div className="p-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#8a6a24]">{selected.category}</p>
      <h3 className="mt-2 text-2xl font-extrabold leading-snug">{selected.name}</h3>
      <span className="mt-3 inline-block rounded-lg bg-[#171310] px-3 py-1.5 font-serif text-lg text-gold-light">{selected.price||'Price on current menu'}</span>
      {selected.badges?.length>0&&<div className="mt-4 flex flex-wrap gap-2">{selected.badges.map(b=><span key={b} className="inline-flex items-center gap-1 rounded-full border border-[#c9a24b] px-2.5 py-1 text-[11px] font-bold uppercase text-[#8a6a24]"><FaInfoCircle/>{b}</span>)}</div>}
      <p className="mt-4 line-clamp-3 leading-relaxed text-[#5c5040]">{selected.desc||'Freshly prepared at Tandoori Mahal.'}</p>
      <div className="mt-6">
       <GoldBtn href="/order">Order Now</GoldBtn>
      </div>
     </div>
    </>:<div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4" onClick={closeItem}>
      <img src={selected.photo} alt="Photo from our restaurant" className="max-h-[92vh] max-w-full rounded-2xl object-contain" onClick={e=>e.stopPropagation()}/>
      <button onClick={closeItem} aria-label="Close" className="absolute right-5 top-5 rounded-full border border-white/40 bg-black/60 p-3 text-white transition hover:bg-black"><FaTimes/></button>
     </div>}
   </div>
  </div>}
 </div>;
}

export function GalleryGrid({items}){
 const [i,setI]=useState(null); const [shownCount,setShownCount]=useState(36);
 return <>
  <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
   {items.slice(0,shownCount).map(([src,cap],n)=><button key={src+n} onClick={()=>setI(n)} className="group relative mb-4 block w-full overflow-hidden rounded-3xl border border-gold/25">
    <img src={src} alt={cap} loading="lazy" className="w-full object-cover transition duration-500 group-hover:scale-105"/>
    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 to-transparent p-4 pt-12 text-left text-sm"><span>{cap}</span><FaSearchPlus className="text-gold-light"/></span>
   </button>)}
  </div>
  {shownCount<items.length&&<div className="mt-8 text-center"><button onClick={()=>setShownCount(v=>Math.min(items.length,v+36))} className="rounded-full bg-gradient-to-r from-gold-light to-gold px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:brightness-110">Load More Photos ({items.length-shownCount} more)</button></div>}
  {i!==null&&<div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm" onClick={()=>setI(null)}>
   <button aria-label="Close" className="absolute right-5 top-5 rounded-full border border-gold/60 p-3"><FaTimes/></button>
   <button aria-label="Previous photo" onClick={e=>{e.stopPropagation();setI((i+items.length-1)%items.length);}} className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-gold/60 bg-black/70 p-3"><FaChevronLeft/></button>
   <figure className="max-h-full text-center" onClick={e=>e.stopPropagation()}>
    <img src={items[i][0]} alt={items[i][1]} className="mx-auto max-h-[82vh] rounded-2xl object-contain"/>
    <figcaption className="mt-4 text-sm text-cream">{items[i][1]} · {i+1}/{items.length}</figcaption>
   </figure>
   <button aria-label="Next photo" onClick={e=>{e.stopPropagation();setI((i+1)%items.length);}} className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-gold/60 bg-black/70 p-3"><FaChevronRight/></button>
  </div>}
 </>;
}

export function CateringTabs(){
 const tabs=[
  ['Weddings',photos.spread,['Festive platters for your guests','Vegetarian and grill specialities','Personal arrangements by phone']],
  ['Company Parties',photos.spread,['Lunch and evening catering','Halal, vegetarian and vegan possible','Pickup or delivery by arrangement']],
  ['Birthdays',photos.birthday,['Family-friendly selection','Kids dishes and desserts','Cosy dining room in Köpenick']],
  ['Community',photos.interior1,['Large platters to share','Traditional Indian-Pakistani cuisine','In Berlin-Köpenick since 2001']],
 ];
 const [i,setI]=useState(0);
 return <div>
  <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
   {tabs.map(([label],n)=><button key={label} onClick={()=>setI(n)} className={`whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider ${n===i?'bg-gradient-to-r from-gold-light to-gold text-black':'border border-gold/50 text-cream'}`}>{label}</button>)}
  </div>
  <div className="mt-6 grid overflow-hidden rounded-[28px] border border-gold/30 bg-coal md:grid-cols-2">
   <img src={tabs[i][1]} alt={tabs[i][0]} className="h-72 w-full object-cover md:h-full"/>
   <div className="p-8 md:p-10">
    <h3 className="font-serif text-3xl">{tabs[i][0]}</h3>
    <ul className="mt-5 space-y-3 text-taupe">{tabs[i][2].map(x=><li key={x} className="flex gap-3"><FaCheckCircle className="mt-1 shrink-0 text-gold"/>{x}</li>)}</ul>
    <div className="mt-7"><GoldBtn href="#anfrage">Request Catering</GoldBtn></div>
   </div>
  </div>
 </div>;
}

const inputCls='w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-cream outline-none placeholder:text-taupe/70 focus:border-gold';
export function EnquiryForm({title='Send Enquiry',fields='catering'}){
 const [done,setDone]=useState(false);
 if(done)return <div className="rounded-[28px] border border-gold/50 bg-coal p-8 text-center">
  <FaCheckCircle className="mx-auto text-4xl text-gold"/>
  <h3 className="mt-4 font-serif text-3xl">Thank You!</h3>
  <p className="mx-auto mt-3 max-w-md text-taupe">Your details have been noted on this page. Please confirm your enquiry briefly by phone on {site.phone} so we can finalise everything.</p>
  <div className="mt-6 flex flex-wrap justify-center gap-2"><a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-light to-gold px-6 py-3 text-xs font-bold uppercase tracking-wider text-black"><FaPhoneAlt/> Call Now</a><a href={site.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black"><FaWhatsapp/> Message on WhatsApp</a></div>
 </div>;
 return <form onSubmit={e=>{e.preventDefault();setDone(true);}} className="rounded-[28px] border border-gold/30 bg-coal p-6 md:p-8">
  <h3 className="font-serif text-3xl">{title}</h3>
  <div className="mt-6 grid gap-4 sm:grid-cols-2">
   <input required placeholder="Name *" className={inputCls}/>
   <input required type="tel" placeholder="Phone *" className={inputCls}/>
   <input type="email" placeholder="Email" className={inputCls}/>
   {fields==='catering'&&<><input type="date" aria-label="Event date" className={inputCls}/><input type="number" min="1" placeholder="Number of guests" className={inputCls}/>
   <select className={inputCls} defaultValue=""><option value="" disabled>Choose occasion</option><option>Wedding</option><option>Company Party</option><option>Birthday</option><option>Community</option><option>Other</option></select></>}
   {fields==='contact'&&<input placeholder="Subject" className={inputCls}/>}
   {fields==='career'&&<input placeholder="Desired position" className={inputCls}/>}
   {fields==='franchise'&&<><input placeholder="City" className={inputCls}/><input placeholder="Experience in hospitality" className={inputCls}/></>}
  </div>
  <textarea rows="4" placeholder="Your message" className={`${inputCls} mt-4`}/>
  <button className="mt-5 w-full rounded-full bg-gradient-to-r from-gold-light to-gold px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:brightness-110">Send Enquiry</button>
 </form>;
}

export function ReservationForm(){
 const [guests,setGuests]=useState(2); const [type,setType]=useState('Single Table'); const [pref,setPref]=useState('No Preference'); const [done,setDone]=useState(false);
 if(done)return <div className="rounded-[28px] border border-gold/50 bg-coal p-10 text-center">
  <FaCheckCircle className="mx-auto text-5xl text-gold"/>
  <h2 className="mt-4 font-serif text-4xl">Reservation Noted</h2>
  <p className="mx-auto mt-3 max-w-lg text-taupe">{type} for {guests} {guests===1?'guest':'guests'} · {pref}. Please call briefly to confirm: {site.phone}.</p>
  <div className="mt-7 flex flex-wrap justify-center gap-2"><a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-light to-gold px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-black"><FaPhoneAlt/> Confirm Reservation</a><a href={site.whatsappReservationHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-black"><FaWhatsapp/> Confirm on WhatsApp</a></div>
 </div>;
 return <form onSubmit={e=>{e.preventDefault();setDone(true);}} className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
  <div className="rounded-[28px] border border-gold/30 bg-coal p-6 md:p-8">
   <h2 className="font-serif text-3xl">Choose Your Table</h2>
   <p className="mt-2 text-sm text-taupe">Choose reservation type, date and number of guests – then confirm by phone.</p>
   <div className="mt-6 grid grid-cols-3 gap-2">
    {['Single Table','Group','Event'].map(t=><button type="button" key={t} onClick={()=>setType(t)} className={`rounded-full px-3 py-2.5 text-xs font-bold uppercase ${type===t?'bg-gold text-black':'border border-white/20'}`}>{t}</button>)}
   </div>
   <div className="mt-5 grid gap-4 sm:grid-cols-2">
    <label className="text-sm text-taupe">Date<input required type="date" className={`${inputCls} mt-2`}/></label>
    <label className="text-sm text-taupe">Time<input required type="time" min="11:30" max="23:00" className={`${inputCls} mt-2`}/></label>
   </div>
   <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/15 bg-black/40 px-4 py-3">
    <span className="text-sm text-taupe">Guests</span>
    <span className="flex items-center gap-4">
     <button type="button" aria-label="Fewer guests" onClick={()=>setGuests(Math.max(1,guests-1))} className="rounded-full border border-gold/60 p-2"><FaMinus/></button>
     <strong className="w-6 text-center text-xl">{guests}</strong>
     <button type="button" aria-label="More guests" onClick={()=>setGuests(Math.min(40,guests+1))} className="rounded-full border border-gold/60 p-2"><FaPlus/></button>
    </span>
   </div>
   <div className="mt-5 grid gap-4 sm:grid-cols-2">
    <input required placeholder="Name *" className={inputCls}/>
    <input required type="tel" placeholder="Phone *" className={inputCls}/>
   </div>
   <p className="mt-5 text-sm font-semibold">Table preference</p>
   <div className="mt-3 flex flex-wrap gap-2">
    {['By the Window','Quiet Corner','Near Entrance','No Preference'].map(p=><button type="button" key={p} onClick={()=>setPref(p)} className={`rounded-full px-4 py-2 text-xs font-bold ${pref===p?'bg-gold text-black':'border border-white/20'}`}>{p}</button>)}
   </div>
   <button className="mt-7 w-full rounded-full bg-gradient-to-r from-gold-light to-gold px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black">Note Reservation</button>
  </div>
  <div className="relative overflow-hidden rounded-[28px] border border-gold/30">
   <img src={photos.interior6} alt="Tandoori Mahal dining room" className="h-full min-h-[420px] w-full object-cover"/>
   <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-7 pt-20">
    <p className="font-serif text-2xl">Cosy, family-friendly, wheelchair accessible</p>
    <p className="mt-2 text-sm text-cream/85">{site.address} · {site.hours}</p>
   </div>
  </div>
 </form>;
}
