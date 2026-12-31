import {PageHero,SectionTitle} from '@/components/Header';
import {EnquiryForm,Faq} from '@/components/Interactive';
import {photos} from '@/lib/site-data';
import {FaUtensils,FaLeaf,FaUsers,FaStar,FaTruck,FaHeart} from 'react-icons/fa';
export const metadata={title:'Franchise'};
export default function FranchisePage(){
 return <>
  <PageHero eyebrow="Franchise" title={<>Interested in <span className="italic text-gold-light">Tandoori Mahal?</span></>} copy="In Berlin-Köpenick since 2001, 100% Halal and over 25 years of experience. For franchise enquiries, talk to us personally – terms are discussed individually." img={photos.logo}/>
  <section className="mx-auto max-w-site px-5 py-16 lg:px-8">
   <SectionTitle eyebrow="Why Tandoori Mahal" title="A proven concept."/>
   <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {[[FaUtensils,'Tandoori cuisine','Charcoal-oven specialities and a large menu.'],[FaLeaf,'100% Halal','Clear positioning with vegetarian and vegan options.'],[FaUsers,'Families & groups','Lunch, dinner, catering, pickup and delivery.'],[FaStar,'4.4 on Google','610 reviews and €10–20 per person.'],[FaTruck,'Several channels','Dine-in, takeout, delivery and catering.'],[FaHeart,'Since 2001','Over 25 years of experience in Berlin-Köpenick.']].map(([Icon,t,c])=>
     <article key={t} className="rounded-[24px] border border-gold/25 bg-coal p-7"><Icon className="text-3xl text-gold"/><h3 className="mt-4 font-serif text-2xl">{t}</h3><p className="mt-2 text-sm text-taupe">{c}</p></article>)}
   </div>
   <div className="mx-auto mt-16 max-w-4xl">
    <SectionTitle center eyebrow="FAQ" title="Frequently Asked Questions."/>
    <div className="mt-9"><Faq items={[
     ['Are there fixed franchise terms?','No, we do not publish fixed terms here. Every enquiry is discussed personally and individually.'],
     ['What cuisine is at the centre?','Authentic Indian-Pakistani cuisine, 100% Halal, with tandoori specialities from the charcoal oven.'],
     ['How do I get in touch?','Via the form below or by phone on +49 30 64958715.'],
    ]}/></div>
   </div>
   <div className="mx-auto mt-14 max-w-2xl"><EnquiryForm title="Franchise Enquiry" fields="franchise"/></div>
  </section>
 </>;
}
