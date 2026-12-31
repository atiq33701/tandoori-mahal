import {PageHero,SectionTitle} from '@/components/Header';
import {EnquiryForm} from '@/components/Interactive';
import {photos,site} from '@/lib/site-data';
export const metadata={title:'Careers'};
export default function CareersPage(){
 return <>
  <PageHero eyebrow="Careers" title={<>Become part of <span className="italic text-gold-light">our team.</span></>} copy="Do you love Indian-Pakistani cuisine and warm hospitality? Introduce yourself – we will be in touch when a suitable position opens." img={photos.flame}/>
  <section className="mx-auto grid max-w-site gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8">
   <div>
    <SectionTitle eyebrow="Speculative Application" title="Tell us about yourself." copy="We are not listing fixed vacancies here at the moment. Speculative applications for kitchen and service are welcome – fastest by phone or via the form."/>
    <a href={site.phoneHref} className="mt-7 inline-block font-serif text-3xl text-gold-light">{site.phone}</a>
    <p className="mt-3 text-taupe">{site.address}</p>
   </div>
   <EnquiryForm title="Speculative Application" fields="career"/>
  </section>
 </>;
}
