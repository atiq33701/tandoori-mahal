import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata={
 title:{default:'Tandoori Mahal | Indian-Pakistani Restaurant in Berlin-Köpenick',template:'%s | Tandoori Mahal'},
 description:'100% Halal: authentic Indian-Pakistani cuisine since 2001 at Amtsstraße 5, 12555 Berlin-Köpenick. Open daily 11:30–23:30, lunch specials, pickup, delivery and catering.',
 icons:{icon:'/images/photo-20.webp'},
};
export default function RootLayout({children}){
 return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>;
}
