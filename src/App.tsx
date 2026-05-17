import { motion } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  CreditCard, 
  Star, 
  Gamepad2, 
  ChevronRight,
  Menu,
  X,
  ShoppingBag,
  Car
} from 'lucide-react';
import { useState } from 'react';

// Sample data from the prompt
const products = [
  {
    id: 1,
    name: 'Space Jam Goon Squad Controller (Series X)',
    category: 'Controller',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&q=80&w=600',
    tag: 'Limited Edition'
  },
  {
    id: 2,
    name: 'Space Jam Serververse (Series X)',
    category: 'Console Game',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&q=80&w=600',
    tag: 'Popular'
  },
  {
    id: 3,
    name: 'Wireless Pro Headset',
    category: 'Accessory',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 4,
    name: 'Custom RGB Deck',
    category: 'Merchandise',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1612282130134-49784d98aca1?auto=format&fit=crop&q=80&w=600',
  }
];

const reviews = [
  {
    id: 1,
    author: 'Alex T.',
    rating: 5,
    text: 'Amazing selection of physical copies and obscure accessories. The staff really knows their stuff.',
    date: '2 weeks ago'
  },
  {
    id: 2,
    author: 'Jamie L.',
    rating: 5,
    text: 'Best pricing in San Fernando. Traded in my old console and got a fantastic deal on a Series X.',
    date: '1 month ago'
  },
  {
    id: 3,
    author: 'Marcus S.',
    rating: 4,
    text: 'Great store layout and friendly service. Wish they had more PC parts, but for console gaming it is unbeatable.',
    date: '2 months ago'
  }
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="h-20 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6 lg:px-10 flex-shrink-0 sticky top-0 z-50 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded bg-brand-600 text-white font-black text-xl italic tracking-tighter">
          GT
        </div>
        <span className="text-2xl font-bold tracking-tight uppercase italic text-white hidden sm:block">Game Tower</span>
      </div>
      
      <div className="hidden items-center gap-8 md:flex text-sm font-medium uppercase tracking-widest text-slate-400">
        <a href="#products" className="transition-colors hover:text-slate-100">Shop</a>
        <a href="#location" className="transition-colors hover:text-slate-100">Location</a>
        <a href="#reviews" className="transition-colors hover:text-slate-100">Reviews</a>
        <button className="ml-4 rounded bg-brand-600 px-6 py-2 font-bold text-white transition-colors hover:bg-brand-500">
          SHOP ONLINE
        </button>
      </div>

      <button 
        className="p-2 text-slate-300 md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-0 top-full w-full border-b border-slate-800 bg-slate-900 px-4 py-4 md:hidden shadow-xl"
        >
          <div className="flex flex-col gap-4">
            <a href="#products" className="text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white" onClick={() => setIsOpen(false)}>Shop</a>
            <a href="#location" className="text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white" onClick={() => setIsOpen(false)}>Location</a>
            <a href="#reviews" className="text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white" onClick={() => setIsOpen(false)}>Reviews</a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative w-full rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-800 min-h-[340px] flex flex-col justify-center p-8 sm:p-12 mb-6">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-transparent z-10"></div>
      <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-slate-700/30 flex items-end justify-center z-10 hidden lg:flex">
         <div className="w-32 h-[90%] bg-brand-600/10 border-t border-l border-r border-brand-500/20 rounded-t-xl"></div>
      </div>
      
      <div className="relative z-20 flex flex-col items-start text-left max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-flex items-center gap-2 text-brand-400 font-bold tracking-[0.2em] text-xs uppercase"
        >
          <MapPin className="h-4 w-4" />
          Official Retailer • San Fernando
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-black leading-tight tracking-tight uppercase text-white"
        >
          Next-Gen Gear <br />
          <span className="text-brand-500">
            Pro-Level Play
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 max-w-md text-base text-slate-400"
        >
          The premier destination for gaming hardware, rare accessories, and modern console titles in California. Competitive pricing guaranteed.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex flex-col gap-4 sm:flex-row"
        >
          <a 
            href="#location"
            className="inline-flex items-center justify-center gap-2 rounded bg-brand-600 px-6 py-2 text-sm font-bold uppercase tracking-widest text-white hover:bg-brand-500 transition-colors"
          >
            Get Directions <ChevronRight className="h-5 w-5" />
          </a>
          <a 
            href="#products"
            className="inline-flex items-center justify-center gap-2 rounded border border-slate-700 bg-slate-900/50 px-6 py-2 text-sm font-bold uppercase tracking-widest text-slate-300 hover:bg-slate-800 transition-colors"
          >
            View Inventory
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className="flex-grow bg-slate-900 border border-slate-800 rounded-2xl p-6 overflow-hidden mb-6 flex flex-col shadow-2xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-100">Indexed Inventory</h3>
        <span className="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-400">LIVE DATA</span>
      </div>

      <div className="space-y-4">
        {products.map((product) => (
          <div key={product.id} className="flex items-center gap-4 bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 hover:bg-slate-800 transition-colors cursor-pointer group">
            <div className="relative h-12 w-12 shrink-0 bg-slate-700 rounded overflow-hidden">
              <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="flex-grow overflow-hidden">
              <div className="text-sm font-bold truncate text-slate-200 group-hover:text-white transition-colors">{product.name}</div>
              <div className="text-[11px] text-brand-400 uppercase tracking-tighter truncate mt-0.5">{product.category}</div>
            </div>
            <div className="hidden sm:flex flex-col items-end shrink-0 justify-center">
              <div className="text-sm font-bold text-slate-300 group-hover:text-white mb-1">${product.price}</div>
              <button className="flex h-6 w-6 items-center justify-center rounded bg-slate-700 text-slate-300 hover:bg-brand-600 hover:text-white transition-colors">
                <ShoppingBag className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 border-t border-slate-800 text-xs text-slate-500 italic">
        Specializing in physical gaming accessories, competitive pricing, and modern retail branding.
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="location" className="bg-brand-600 rounded-2xl p-6 lg:p-8 text-white relative overflow-hidden shadow-xl mb-6">
      <div className="relative z-10">
        <h3 className="text-xs font-bold uppercase tracking-widest mb-4 opacity-80 flex items-center justify-between">
          <span>Visit Store</span>
          <span className="bg-white/20 px-2 py-1 rounded text-[10px]">OPEN DAILY</span>
        </h3>
        
        <div className="flex flex-col md:flex-row gap-6 mt-6">
          <div className="flex-1 space-y-4">
            <div className="flex justify-between items-end">
              <div className="flex items-center gap-2 text-xl font-medium tracking-tight">
                <Clock className="w-5 h-5 text-white/70" /> 11:00 AM – 8:00 PM
              </div>
            </div>
            <div className="h-px w-full bg-white/20"></div>
            <div className="flex gap-2">
              <MapPin className="w-5 h-5 text-white/70 shrink-0" />
              <div className="text-sm opacity-90 font-medium">
                209 N Maclay Ave, <br/>San Fernando, CA 91340
              </div>
            </div>
            <div className="flex items-center gap-2 text-lg font-bold tracking-tight">
              <Phone className="w-5 h-5 text-white/70" /> +1 (747) 283-5651
            </div>
            
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="flex items-center gap-1 text-[10px] px-2 py-1 bg-black/20 rounded uppercase font-bold tracking-wider"><CreditCard className="w-3 h-3"/> Apple Pay</span>
              <span className="flex items-center gap-1 text-[10px] px-2 py-1 bg-black/20 rounded uppercase font-bold tracking-wider"><Car className="w-3 h-3"/> Street Parking</span>
            </div>
          </div>
          
          <div className="md:w-1/3 aspect-video md:aspect-square bg-black/20 rounded-xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600')] bg-cover bg-center opacity-50 mix-blend-overlay"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-10 w-10 bg-white text-brand-600 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                <MapPin className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="reviews" className="mb-6">
      <div className="flex justify-between items-center mb-4 px-2">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-100">Customer Ratings</h3>
        <div className="flex items-center gap-2 text-emerald-400">
          <Star className="h-4 w-4 fill-emerald-400" />
          <span className="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-400">53 RATINGS</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <div key={review.id} className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col text-left shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="text-3xl font-bold text-emerald-400">{review.rating}.0</div>
              <div className="flex text-emerald-400">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-emerald-400" />
                ))}
              </div>
            </div>
            <div className="text-xs uppercase tracking-wider text-slate-500 mt-1 mb-3">{review.author}</div>
            <p className="text-sm text-slate-300 italic line-clamp-3">"{review.text}"</p>
            <div className="mt-auto pt-4 text-[10px] text-slate-600">{review.date}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="h-auto min-h-12 py-4 bg-slate-900 border-t border-slate-800 px-6 lg:px-10 flex flex-col md:flex-row gap-4 items-center justify-between text-[10px] font-bold tracking-widest text-slate-500 w-full mt-auto">
      <div className="flex flex-wrap gap-4 lg:gap-6 items-center justify-center md:justify-start uppercase">
        <span className="flex items-center gap-2 text-slate-400">
           <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span> 
           Verified Business
        </span>
        <span className="hidden sm:inline">Apple Pay</span>
        <span className="hidden sm:inline">Contactless</span>
        <span className="hidden sm:inline">Credit Cards</span>
      </div>
      <div className="uppercase text-center md:text-right">
        Wheelchair Accessible • Street Parking
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col selection:bg-brand-500 selection:text-white">
      <Navbar />
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6 lg:p-8 max-w-[1024px] mx-auto w-full">
        <div className="lg:col-span-7 flex flex-col min-w-0">
          <Hero />
          <Testimonials />
        </div>
        <div className="lg:col-span-5 flex flex-col min-w-0">
          <Products />
          <Location />
        </div>
      </main>
      <Footer />
    </div>
  );
}
