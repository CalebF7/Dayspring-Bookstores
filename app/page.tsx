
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
import { Book, AboutContent } from '@/lib/insforge';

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

 console.log('Fetched books count:', books.length);
 if (books.length > 0) {
 console.log('First book sample:', books[0].title, books[0].image?.substring(0, 50));
 }

 return (
 <main className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-amber/30 selection:text-amber">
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
