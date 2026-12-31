import {GalleryGrid} from '@/components/Interactive';
import {gallery,photos} from '@/lib/site-data';
export const metadata={title:'Gallery'};
export default function GalleryPage(){
 return <>
  <section className="relative overflow-hidden">
   <img src={photos.spread} alt="" className="absolute inset-0 h-full w-full object-cover"/>
   <div className="absolute inset-0 bg-black/68"/>
   <div className="relative mx-auto max-w-site px-5 py-14 text-center lg:px-8">
    <h1 className="font-serif text-6xl md:text-7xl">Gallery</h1>
    <p className="mt-4 font-serif text-2xl italic text-gold-light">A taste of Tandoori Mahal</p>
    <p className="mx-auto mt-4 max-w-xl text-cream/85">{gallery.length} photos from the dining room, kitchen and bar. Tap a photo to view it larger.</p>
   </div>
  </section>
  <section className="mx-auto max-w-site px-5 py-14 lg:px-8"><GalleryGrid items={gallery}/></section>
 </>;
}
