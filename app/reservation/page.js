import {PageHero} from '@/components/Header';
import {ReservationForm} from '@/components/Interactive';
import {photos,site} from '@/lib/site-data';
import {FaPhoneAlt,FaWhatsapp} from 'react-icons/fa';
export const metadata={title:'Reservation'};
export default function ReservationPage(){
 return <>
  <PageHero eyebrow="Reservation" title={<>Reserve your <span className="italic text-gold-light">table.</span></>} copy="Single table, group or event – choose date, time and number of guests. Final confirmation is by phone." img={photos.interior3}>
   <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-gold px-6 py-3 text-xs font-bold uppercase tracking-wider"><FaPhoneAlt/> {site.phone}</a>
   <a href={site.whatsappReservationHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black"><FaWhatsapp/> Reserve on WhatsApp</a>
  </PageHero>
  <section className="mx-auto max-w-site px-5 py-14 lg:px-8"><ReservationForm/></section>
 </>;
}
