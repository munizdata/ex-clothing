import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {Profile} from '@/components/Community';
import {people} from '@/lib/data';
import {notFound} from 'next/navigation';
export const metadata={title:'Armario · EX'};
export default async function Member({searchParams}){
  const {id='vera'}=await searchParams;
  const person=people.find(p=>p.id===id);
  if(!person)notFound();
  return <main><Header/><Profile key={id} person={person}/><Footer/></main>;
}
