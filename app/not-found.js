import {GoldBtn} from '@/components/Header';
export default function NotFound(){
 return <section className="pattern mx-auto max-w-site px-5 py-16 text-center lg:px-8">
  <p className="font-serif text-8xl text-gold-light">404</p>
  <h1 className="mt-4 font-serif text-4xl">Page Not Found</h1>
  <p className="mx-auto mt-4 max-w-md text-taupe">This page does not exist – but our menu is waiting for you.</p>
  <div className="mt-8 flex flex-wrap justify-center gap-3"><GoldBtn href="/">Back to Home</GoldBtn><GoldBtn href="/our-menu" outline>View Our Menu</GoldBtn></div>
 </section>;
}
