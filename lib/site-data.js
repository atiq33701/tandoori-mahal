import {finalGallery,finalPhotos} from './final-images';
export const site={
 name:'Tandoori Mahal', tagline:'Indian Cuisine · Café · Cocktail Bar',
 phone:'+49 30 64958715', phoneHref:'tel:+493064958715',
 whatsappHref:'https://wa.me/493064958715?text=Hello%20Tandoori%20Mahal%2C%20I%20have%20a%20question.',
 whatsappOrderHref:'https://wa.me/493064958715?text=Hello%20Tandoori%20Mahal%2C%20I%20would%20like%20to%20order.',
 whatsappPickupHref:'https://wa.me/493064958715?text=Hello%20Tandoori%20Mahal%2C%20I%20would%20like%20to%20place%20a%20pickup%20order.',
 whatsappDeliveryHref:'https://wa.me/493064958715?text=Hello%20Tandoori%20Mahal%2C%20I%20would%20like%20to%20place%20a%20delivery%20order.',
 whatsappReservationHref:'https://wa.me/493064958715?text=Hello%20Tandoori%20Mahal%2C%20I%20would%20like%20to%20reserve%20a%20table.',
 address:'Amtsstraße 5, 12555 Berlin-Köpenick',
 maps:'https://www.google.com/maps/place/Tandoori+Mahal/@52.4441862,13.5794562,17z/data=!3m1!5s0x47a84873caaaa489:0x4774b8e88d720217!4m7!3m6!1s0x47a84873cd2a9461:0xad9034545673ea1c!8m2!3d52.4441862!4d13.5794562!10e1!16s%2Fg%2F1tmkj_jx',
 mapEmbed:'https://www.google.com/maps?q=Tandoori%20Mahal%20Amtsstra%C3%9Fe%205%2012555%20Berlin&output=embed',
 hours:'Open daily 11:30–23:30', rating:'4.4', reviews:'610', price:'€10–20',
 logo:'/images/photo-20.webp',
};
export const nav=[
 ['Home','/'],['Our Menu','/our-menu'],['Reservation','/reservation'],['Gallery','/gallery'],
 ['Catering','/catering'],['Our Story','/our-story'],['Blog','/blog'],
];
export const moreNav=[
 ['Order','/order'],['Contact','/contact'],['About','/about'],['Community','/community'],
 ['Careers','/careers'],['Franchise','/franchise'],
];
export const photos={
 flame:finalPhotos.flame, interior1:finalPhotos.interior, interior2:finalPhotos.interior2,
 interior3:finalPhotos.terrace, interior4:finalPhotos.interior, interior5:finalPhotos.table,
 bar:finalPhotos.bar, interior6:finalPhotos.interior2, interior7:finalPhotos.interior,
 interior8:finalPhotos.terrace, interior9:finalPhotos.interior, interior10:finalPhotos.interior2,
 interior11:finalPhotos.table, taj:finalPhotos.spread, interior12:finalPhotos.bar,
 spread:finalPhotos.spread, kebab:finalPhotos.kebab, interior13:finalPhotos.interior2,
 table:finalPhotos.table, logo:'/images/photo-20.webp', onion:finalPhotos.onion,
 birthday:finalPhotos.birthday, biryani:finalPhotos.biryani, curry:finalPhotos.curry,
};
export const gallery=finalGallery;
export const signatures=[
 {name:'Chicken Tikka',desc:'Marinated chicken breast grilled in the charcoal oven – one of our best-known classics.',price:'15,50 €',img:photos.kebab,tag:'Special Grill'},
 {name:'Tandoori Biryani',desc:'Fragrant basmati rice with tandoori specialities, served as a festive rice dish.',price:'16,50 €',img:photos.biryani,tag:'Rice Dish'},
 {name:'Taza Sabzi',desc:'Fresh vegetables in a spiced sauce – also popular as a lunch dish.',price:'10,90 €',img:photos.table,tag:'Vegetarian'},
 {name:'Chicken Masala',desc:'Medium-hot chicken in an aromatic masala sauce with basmati rice and salad.',price:'14,40 €',img:photos.flame,tag:'Chicken'},
 {name:'Chicken Vindaloo',desc:'Medium-hot and richly spiced – especially popular on Google.',price:'13,50 €',img:photos.onion,tag:'Popular'},
 {name:'Chicken Korma',desc:'Mild, creamy and nutty – guests praise the tender chicken in the sauce.',price:'14,90 €',img:photos.curry,tag:'Mild'},
];
export const faqs=[
 ['Is the food halal?','Yes. Tandoori Mahal stands for 100% Halal and authentic Indian-Pakistani cuisine in Berlin-Köpenick.'],
 ['What are the opening hours?','We are open daily from 11:30 to 23:30. Lunch specials run Monday to Friday, except public holidays, from 11:30 to 16:00.'],
 ['Can I reserve a table?','Yes, reservations are welcome. Use our reservation page or call us on +49 30 64958715.'],
 ['Do you offer delivery and pickup?','Yes, pickup and delivery are available. Minimum order: €20 within 5 km and €30 from 5 to 7 km.'],
 ['Are there vegetarian and vegan options?','Yes. Our menu includes many vegetarian dishes as well as vegan options, salads, soups and a vegetarian platter.'],
 ['Is the restaurant family-friendly and accessible?','Yes. Children are welcome, with high chairs and kids dishes. The entrance, toilets, seating and parking are wheelchair accessible.'],
];
