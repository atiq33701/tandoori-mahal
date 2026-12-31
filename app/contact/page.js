import {PageHero,SectionTitle} from '@/components/Header';
import {EnquiryForm} from '@/components/Interactive';
import {photos,site} from '@/lib/site-data';
import {FaMapMarkerAlt,FaPhoneAlt,FaWhatsapp,FaClock} from 'react-icons/fa';
export const metadata={title:'Contact'};
export default function ContactPage(){
 return <>
  <PageHero eyebrow="Contact" title={<>We look forward to <span className="italic text-gold-light">seeing you.</span></>} copy="Reservation, catering, pickup or delivery – call us or write to us here." img={photos.interior2}/>
  <section className="mx-auto max-w-site px-5 py-14 lg:px-8">
   <div className="grid gap-5 md:grid-cols-3">
    {[[FaMapMarkerAlt,'Visit',site.address],[FaPhoneAlt,'Call',site.phone],[FaClock,'Opening Hours',site.hours]].map(([Icon,t,c])=>
     <article key={t} className="rounded-[24px] border border-gold/25 bg-coal p-7"><Icon className="text-3xl text-gold"/><h2 className="mt-4 font-serif text-2xl">{t}</h2><p className="mt-2 text-taupe">{c}</p>{t==='Call'&&<div className="mt-5 flex flex-wrap gap-2"><a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-gold px-4 py-2 text-xs font-bold uppercase tracking-wider"><FaPhoneAlt/> Call</a><a href={site.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black"><FaWhatsapp/> WhatsApp</a></div>}</article>)}
   </div>
   <div className="mt-10 grid gap-8 lg:grid-cols-2">
    <iframe title="Map of Tandoori Mahal" src={site.mapEmbed} loading="lazy" className="min-h-[420px] w-full rounded-[28px] border border-gold/30"/>
    <EnquiryForm title="Write a Message" fields="contact"/>
   </div>
  </section>
 </>;
}
