"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronRight, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  ArrowRight,
  Plus,
  Info,
  Maximize2,
  Activity
} from 'lucide-react';

// --- Types & Mock Data ---

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  specs: string[];
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "EXO-SHELL PARKA V2",
    category: "Outerwear",
    price: "$850",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800",
    specs: ["Graphene-Infused", "Waterproof", "Modular Hood"]
  },
  {
    id: 2,
    name: "NEURAL-MESH HOODIE",
    category: "Midlayer",
    price: "$420",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800",
    specs: ["Bio-Adaptive", "Anti-Static", "Integrated Comm"]
  },
  {
    id: 3,
    name: "KINETIC RUNNERS",
    category: "Footwear",
    price: "$310",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800",
    specs: ["Impact Absorption", "Carbon Plate", "Quick-Lace"]
  },
  {
    id: 4,
    name: "ORBITAL CARGO L1",
    category: "Accessories",
    price: "$1,200",
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=800",
    specs: ["Tactical Grade", "12 Storage Cells", "Fire Retardant"]
  }
];

const CATEGORIES = ["All", "Outerwear", "Midlayer", "Footwear", "Accessories"];

// --- Components ---

const GlassCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-none ${className}`}>
    {children}
  </div>
);

const SectionHeading = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <div className="mb-12">
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      className="flex items-center gap-2 mb-2"
    >
      <div className="h-[1px] w-8 bg-[#00F0FF]" />
      <span className="text-[#00F0FF] text-xs font-mono tracking-widest uppercase">{subtitle}</span>
    </motion.div>
    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase italic">{title}</h2>
  </div>
);

export default function AetherLabs() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  
  // Mouse tracking for hero tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [10, -10]));
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-10, 10]));

  const filteredProducts = filter === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  function handleMouseMove(e: React.MouseEvent) {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  }

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white font-sans selection:bg-[#00F0FF] selection:text-black overflow-x-hidden">
      
      {/* --- Navigation --- */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0A0A0C]/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-black tracking-tighter italic">
              AETHER <span className="text-[#00F0FF]">//</span> LABS
            </h1>
            <div className="hidden md:flex gap-6 text-[11px] font-bold tracking-[0.2em] uppercase">
              {["Catalog", "Hologram Try-On", "Specs", "Archives"].map((item) => (
                <a key={item} href="#" className="hover:text-[#00F0FF] transition-colors duration-300">
                  {item}
                </a>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onMouseEnter={() => setIsCartOpen(true)}
              className="relative group p-2"
            >
              <ShoppingBag size={20} className="group-hover:text-[#00F0FF] transition-colors" />
              <span className="absolute -top-1 -right-1 bg-[#00F0FF] text-black text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                2
              </span>
            </button>
            <Menu size={24} className="md:hidden" />
          </div>
        </div>
      </nav>

      {/* --- Cart Drawer Overlay --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0D0D0F] border-l border-white/10 z-[70] p-8"
            >
              <div className="flex justify-between items-center mb-12">
                <h3 className="text-xl font-bold tracking-widest uppercase italic">Payload / Cart</h3>
                <button onClick={() => setIsCartOpen(false)}><X /></button>
              </div>
              <div className="space-y-6">
                <div className="flex gap-4 p-4 bg-white/5 border border-white/5">
                  <div className="w-20 h-20 bg-gray-800 shrink-0" />
                  <div className="flex-1">
                    <h4 className="text-sm font-bold uppercase">Exo-Shell Parka v2</h4>
                    <p className="text-[#00F0FF] text-xs font-mono">$850.00</p>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-8 bg-black">
                <button className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-[#00F0FF] transition-colors flex items-center justify-center gap-2">
                  Initialize Checkout <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="pt-20">
        
        {/* --- Hero Section --- */}
        <section className="relative min-h-[90vh] flex items-center justify-center px-6 overflow-hidden">
          {/* Background Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00F0FF]/10 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-none mb-6">
                EQUIPPING THE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-white">VOYAGER.</span>
              </h1>
              <p className="text-gray-400 text-lg md:text-xl max-w-lg mb-8 font-light leading-relaxed">
                Next-generation technical apparatus for urban exploration and high-altitude endurance. Engineered for the 2045 climate shift.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-[#00F0FF] text-black font-bold uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2 group">
                  Deploy Kit <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 border border-white/20 font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">
                  Specifications
                </button>
              </div>
            </motion.div>

            <motion.div 
              onMouseMove={handleMouseMove}
              style={{ rotateX, rotateY, perspective: 1000 }}
              className="relative group cursor-crosshair"
            >
              <div className="relative w-full aspect-[4/5] bg-gray-900 border border-white/10 overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1000" 
                  alt="Hero Product" 
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-transparent opacity-60" />
                
                {/* Dynamic Overlay Elements */}
                <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1 bg-black/50 backdrop-blur-md border border-[#00F0FF]/30 text-[10px] font-mono text-[#00F0FF]">
                   <Activity size={12} className="animate-pulse" /> SYSTEM: OPTIMIZED
                </div>
                
                <div className="absolute bottom-10 right-10 text-right">
                  <div className="text-[10px] font-mono text-gray-400 mb-1 tracking-widest uppercase">Serial Range</div>
                  <div className="text-2xl font-black italic italic tracking-tighter uppercase">X-1 CORE ARBOR</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- Interactive Catalog --- */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
            <SectionHeading title="Current Inventory" subtitle="Archive 2045v.2" />
            
            <div className="flex flex-wrap gap-2 mb-4">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-1 text-[10px] font-bold uppercase tracking-widest border transition-all ${
                    filter === cat ? 'bg-[#00F0FF] text-black border-[#00F0FF]' : 'border-white/10 text-gray-500 hover:border-white/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={product.id}
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                  className="group relative"
                >
                  <GlassCard className="h-full overflow-hidden group-hover:border-[#00F0FF]/40 transition-colors">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-300" />
                      
                      {/* Tech Specs Reveal on Hover */}
                      <AnimatePresence>
                        {hoveredProduct === product.id && (
                          <motion.div 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 20, opacity: 0 }}
                            className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md p-4 border border-[#00F0FF]/30"
                          >
                            <p className="text-[10px] font-mono text-[#00F0FF] mb-2 uppercase tracking-widest underline decoration-dotted">Technical Analysis</p>
                            <div className="space-y-1">
                              {product.specs.map(spec => (
                                <div key={spec} className="text-[11px] flex items-center gap-2">
                                  <div className="h-1 w-1 bg-[#00F0FF]" /> {spec}
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-sm tracking-tighter uppercase italic">{product.name}</h3>
                        <span className="text-[#00F0FF] font-mono text-xs">{product.price}</span>
                      </div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-medium">{product.category}</p>
                      
                      <button className="mt-4 w-full py-2 border border-white/10 group-hover:border-[#00F0FF] group-hover:text-[#00F0FF] transition-all text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                        Inspect <Plus size={12} />
                      </button>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* --- Tech Spec Visualizer --- */}
        <section className="py-24 px-6 bg-[#0E0E10]">
          <div className="max-w-7xl mx-auto">
             <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1 relative">
                   <div className="absolute inset-0 bg-[#00F0FF]/5 blur-[80px]" />
                   <img 
                    src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800" 
                    className="relative z-10 w-full h-[600px] object-cover grayscale border border-white/5"
                    alt="Visualizer"
                   />
                   
                   {/* Hotspots */}
                   <div className="absolute top-1/4 left-1/3 z-20">
                      <div className="relative group">
                        <div className="absolute -inset-2 bg-[#00F0FF]/40 rounded-full animate-ping" />
                        <div className="h-4 w-4 bg-[#00F0FF] rounded-full border-4 border-black cursor-pointer" />
                        <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 w-48 opacity-0 group-hover:opacity-100 transition-opacity bg-black border border-white/10 p-3 pointer-events-none">
                           <h5 className="text-[10px] font-bold text-[#00F0FF] uppercase mb-1">Thermo-Reactive</h5>
                           <p className="text-[9px] text-gray-400">Coating reacts to ambient temperature changes, altering density for breathability.</p>
                        </div>
                      </div>
                   </div>

                   <div className="absolute bottom-1/3 right-1/4 z-20">
                      <div className="relative group">
                        <div className="absolute -inset-2 bg-[#00F0FF]/40 rounded-full animate-ping delay-75" />
                        <div className="h-4 w-4 bg-[#00F0FF] rounded-full border-4 border-black cursor-pointer" />
                        <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 w-48 opacity-0 group-hover:opacity-100 transition-opacity bg-black border border-white/10 p-3 pointer-events-none">
                           <h5 className="text-[10px] font-bold text-[#00F0FF] uppercase mb-1">Impact Lattice</h5>
                           <p className="text-[9px] text-gray-400">Carbon-fiber woven lattice provides 400% increase in shear strength.</p>
                        </div>
                      </div>
                   </div>
                </div>

                <div className="order-1 lg:order-2">
                  <SectionHeading title="Neural-Reactive Fabrics" subtitle="Core Technology" />
                  <div className="space-y-8">
                    {[
                      { icon: <ShieldCheck />, title: "Ballistic Durability", desc: "Military-grade weaves that withstand extreme abrasion and sharp forces." },
                      { icon: <Cpu />, title: "Bio-Sensor Array", desc: "Real-time biometric data synced via textile-integrated haptic modules." },
                      { icon: <Zap />, title: "Active Ventilation", desc: "Electronically controlled mesh expands or contracts based on body heat." }
                    ].map((feature, idx) => (
                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        key={idx} 
                        className="flex gap-6"
                      >
                        <div className="text-[#00F0FF] shrink-0 p-3 bg-white/5 border border-white/10 h-fit">
                          {feature.icon}
                        </div>
                        <div>
                          <h4 className="text-lg font-bold italic uppercase tracking-tighter">{feature.title}</h4>
                          <p className="text-gray-500 text-sm">{feature.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
             </div>
          </div>
        </section>

        {/* --- Footer --- */}
        <footer className="pt-24 pb-12 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-4 gap-12 mb-16">
              <div className="col-span-1 md:col-span-2">
                <h2 className="text-2xl font-black italic mb-6 tracking-tighter">AETHER // LABS</h2>
                <p className="text-gray-500 text-sm max-w-sm mb-6 leading-relaxed">
                  Join our neural network to receive blueprints of upcoming drops and early prototype access.
                </p>
                <div className="flex max-w-sm">
                  <input 
                    type="text" 
                    placeholder="ENTER_UID@ACCESS.NET" 
                    className="flex-1 bg-white/5 border border-white/10 px-4 py-3 text-[10px] tracking-widest font-mono focus:outline-none focus:border-[#00F0FF]"
                  />
                  <button className="bg-white text-black px-6 font-bold text-[10px] uppercase hover:bg-[#00F0FF] transition-colors">
                    Link
                  </button>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#00F0FF]">Directory</h4>
                <div className="flex flex-col gap-2 text-sm text-gray-400">
                  <a href="#" className="hover:text-white transition-colors">Laboratory</a>
                  <a href="#" className="hover:text-white transition-colors">Logistics</a>
                  <a href="#" className="hover:text-white transition-colors">Compliance</a>
                  <a href="#" className="hover:text-white transition-colors">Support</a>
                </div>
              </div>

              <div className="space-y-4 text-right md:text-left">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#00F0FF]">Status</h4>
                <div className="flex flex-col gap-2 text-sm text-gray-400">
                  <div className="flex items-center gap-2 justify-end md:justify-start">
                    <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" />
                    SYSTEMS ONLINE
                  </div>
                  <div className="text-[10px] font-mono">LATENCY: 14MS</div>
                  <div className="text-[10px] font-mono">UTC: {new Date().toISOString().split('T')[1].slice(0, 8)}</div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-[10px] text-gray-600 font-mono tracking-[0.3em]">
              <p>© 2045 AETHER LABS. ALL PRIVILEGES RESERVED.</p>
              <div className="flex gap-8 mt-4 md:mt-0">
                <a href="#" className="hover:text-white">ENCRYPTION</a>
                <a href="#" className="hover:text-white">TERMS_OF_USE</a>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Global Utility Styling for Glassmorphism & Custom Scrollbar */}
      <style jsx global>{`
        ::-webkit-scrollbar {
          width: 5px;
        }
        ::-webkit-scrollbar-track {
          background: #0A0A0C;
        }
        ::-webkit-scrollbar-thumb {
          background: #1A1A1E;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #00F0FF;
        }
        body {
          overflow-x: hidden;
        }
      `}</style>
    </div>
  );
}
