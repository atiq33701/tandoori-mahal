// Each menu photo is used at most once across all menu cards/popups.
// Food categories are served first, round-robin so the first items of every
// category get a photo before later items. Items left without a unique
// photo show no photo circle instead of a repeated photo.
import {menuPools} from './final-images.js';

export const catPools={
 'mittagsangebot':menuPools.curry,'suppe':menuPools.soup,'salate':menuPools.salad,'vorspeisen':menuPools.starter,
 'vegetarische-gerichte':menuPools.veg,'haehnchengerichte':menuPools.curry,'spezial-grillgerichte':menuPools.grill,
 'lammgerichte':menuPools.curry,'reisgerichte':menuPools.rice,'fischgerichte':menuPools.fish,'entengerichte':menuPools.curry,
 'platten':menuPools.platter,'brot-und-beilagen':menuPools.bread,'kindergerichte':menuPools.kids,'dessert':menuPools.dessert,
};
export const drinkCats=['warme-getraenke','alkoholfreie-getraenke','saefte','milchshakes','bier','aperitifs','longdrinks','likoere','rum','spirituosen','whisky','sekt-champagner','offene-weissweine','offene-rotweine','offene-roseweine','flaschenweine'];

// Savoury pools can cover each other's leftover items; bread/salad/soup/
// dessert/drink photos stay in their own type so nothing looks mismatched.
const savouryPools=[menuPools.curry,menuPools.grill,menuPools.platter,menuPools.starter,menuPools.veg,menuPools.rice,menuPools.fish,menuPools.kids];
const savouryCats=['mittagsangebot','vorspeisen','vegetarische-gerichte','haehnchengerichte','spezial-grillgerichte','lammgerichte','reisgerichte','fischgerichte','entengerichte','platten','kindergerichte'];

export function assignMenuPhotos(categories){
 const used=new Set();
 const assigned=new Map(); // "catId:originalIndex" -> photo path
 const drinkPhotos=new Set(menuPools.drink);
 const take=(pool,reserveDrinks=false)=>{
  for(const p of pool){if(used.has(p))continue;if(reserveDrinks&&drinkPhotos.has(p))continue;used.add(p);return p;}
  return null;
 };
 const roundRobin=(cats,poolFor,reserveDrinks=false)=>{
  const max=Math.max(0,...cats.map(c=>c.items.length));
  for(let r=0;r<max;r++){
   for(const c of cats){
    if(r>=c.items.length)continue;
    const key=`${c.id}:${r}`;
    if(assigned.has(key))continue;
    const photo=take(poolFor(c),reserveDrinks);
    if(photo)assigned.set(key,photo);
   }
  }
 };
 const food=categories.filter(c=>!drinkCats.includes(c.id));
 const drinks=categories.filter(c=>drinkCats.includes(c.id));
 // 1) Best match: each food category from its own pool.
 roundRobin(food,c=>catPools[c.id]||menuPools.curry,true);
 // 2) Leftover savoury items from any unused savoury photo.
 roundRobin(food.filter(c=>savouryCats.includes(c.id)),()=>savouryPools.flat(),true);
 // 3) Drinks last, spread across drink categories, each photo once.
 roundRobin(drinks,()=>menuPools.drink);
 return assigned;
}
