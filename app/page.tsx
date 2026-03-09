import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Quiz from '@/components/Quiz';
import Educational from '@/components/Educational';
import Knowledge from '@/components/Knowledge';
import Process from '@/components/Process';
import WhyChooseUs from '@/components/WhyChooseUs';
import Comparison from '@/components/Comparison';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import Booking from '@/components/Booking';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans selection:bg-yellow-200 selection:text-yellow-900">
      <Navbar />
      <Hero />
      <Services />
      <Quiz />
      <Educational />
      <Knowledge />
      <Process />
      <WhyChooseUs />
      <Comparison />
      <Gallery />
      <Testimonials />
      <Booking />
      <Contact />
      <Footer />
    </main>
  );
}
