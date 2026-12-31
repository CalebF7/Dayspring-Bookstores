
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import BookGrid from '@/components/BookGrid';
import Testimonials from '@/components/Testimonials';
import Newsletter from '@/components/Newsletter';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { getBooksAction, getAboutContentAction } from '@/app/actions';
import { Book, AboutContent } from '@/lib/supabase';

export const revalidate = 60;

export default async function Home() {
 const booksPromise = getBooksAction(1, 8, 'all');
 const aboutPromise = getAboutContentAction();

 const [booksResult, aboutResult] = await Promise.all([booksPromise, aboutPromise]);

 const books = (booksResult.data as Book[]) || [];
 const hasError = !booksResult.success;
 
 let aboutContent: AboutContent | null = null;
 if (aboutResult.success && aboutResult.data) {
 const data = aboutResult.data as any;
 const fetchedImage = data.imageUrl || data.imageurl || data.image_url;
 aboutContent = {
 id: 'main',
 imageUrl: fetchedImage,
 caption: data.caption
 };
 }

 return (
 <main className="min-h-screen bg-[#0B0B0C] text-[#F4F1EA] overflow-x-hidden selection:bg-amber/30 selection:text-amber">
 <Navbar />
 <Hero />
 <Stats />
 <About initialContent={aboutContent} />
 <BookGrid initialBooks={books} initialError={hasError} />
 <Testimonials />
 <Newsletter />
 <Contact />
 <Footer />
 </main>
 );
}
