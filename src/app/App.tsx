import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Instagram, MapPin, Clock, ArrowUp } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { motion } from 'motion/react';

// Import images
import logoImage from '../imports/image-6.png';
import bgImage1 from '../imports/image-1.png';
import bgImage2 from '../imports/image-2.png';
import bgImage3 from '../imports/image-3.png';
import bgImage4 from '../imports/image-4.png';
import bgImage5 from '../imports/image-5.png';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const heroTextRef = useRef<HTMLDivElement>(null);
  const page2Ref = useRef<HTMLDivElement>(null);
  const page3Ref = useRef<HTMLDivElement>(null);
  const page4Ref = useRef<HTMLDivElement>(null);
  const page5Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero text zoom animation
    if (heroTextRef.current) {
      gsap.to(heroTextRef.current, {
        scale: 3,
        opacity: 0,
        scrollTrigger: {
          trigger: heroTextRef.current,
          start: 'top top',
          end: '+=800',
          scrub: 1,
          pin: false,
        },
      });
    }

    // Staggered text reveal animations for each page
    const pages = [page2Ref.current, page3Ref.current, page4Ref.current, page5Ref.current];

    pages.forEach((page) => {
      if (page) {
        const headings = page.querySelectorAll('.reveal-text');
        gsap.fromTo(
          headings,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: page,
              start: 'top 70%',
              end: 'top 30%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });

    // Cards animation
    const locationCards = document.querySelectorAll('.location-card');
    gsap.fromTo(
      locationCards,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.locations-container',
          start: 'top 60%',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
      {/* Luxury Mesh Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(147,51,234,0.08),transparent_50%),radial-gradient(circle_at_60%_60%,rgba(99,102,241,0.06),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxNDcsMTk3LDI1MywwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
      </div>

      {/* Floating 3D Skincare Objects */}
      <div className="fixed inset-0 z-[5] pointer-events-none overflow-hidden">
        {/* Floating Bottle 1 */}
        <motion.div
          className="absolute top-[10%] left-[5%] w-16 h-24 bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-full backdrop-blur-sm border border-blue-200/30 shadow-2xl"
          animate={{
            y: [0, -30, 0],
            rotateZ: [0, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="w-full h-full rounded-full bg-gradient-to-t from-blue-500/10 to-transparent"></div>
        </motion.div>

        {/* Floating Serum 1 */}
        <motion.div
          className="absolute top-[20%] right-[8%] w-12 h-20 bg-gradient-to-br from-purple-400/20 to-pink-500/20 rounded-lg backdrop-blur-sm border border-purple-200/30 shadow-2xl"
          animate={{
            y: [0, 40, 0],
            rotateZ: [0, -15, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          <div className="w-full h-2/3 rounded-t-lg bg-gradient-to-b from-pink-400/20 to-transparent"></div>
        </motion.div>

        {/* Floating Cream Jar 1 */}
        <motion.div
          className="absolute top-[60%] left-[12%] w-20 h-16 bg-gradient-to-br from-indigo-300/20 to-indigo-500/20 rounded-2xl backdrop-blur-sm border border-indigo-200/30 shadow-2xl"
          animate={{
            y: [0, -25, 0],
            rotateY: [0, 180, 360],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <div className="w-full h-1/2 rounded-t-2xl bg-gradient-to-b from-white/20 to-transparent"></div>
        </motion.div>

        {/* Floating Bottle 2 */}
        <motion.div
          className="absolute bottom-[15%] right-[15%] w-14 h-28 bg-gradient-to-br from-emerald-400/20 to-teal-600/20 rounded-full backdrop-blur-sm border border-emerald-200/30 shadow-2xl"
          animate={{
            y: [0, 35, 0],
            rotateZ: [0, 12, 0],
            x: [0, -15, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
        >
          <div className="w-full h-3/4 rounded-full bg-gradient-to-t from-emerald-500/15 to-transparent"></div>
        </motion.div>

        {/* Floating Serum 2 */}
        <motion.div
          className="absolute top-[40%] right-[20%] w-10 h-16 bg-gradient-to-br from-amber-400/20 to-orange-500/20 rounded-lg backdrop-blur-sm border border-amber-200/30 shadow-2xl"
          animate={{
            y: [0, -20, 0],
            rotateZ: [0, -8, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        >
          <div className="w-full h-1/2 rounded-t-lg bg-gradient-to-b from-amber-400/25 to-transparent"></div>
        </motion.div>

        {/* Floating Cream Jar 2 */}
        <motion.div
          className="absolute bottom-[30%] left-[20%] w-18 h-14 bg-gradient-to-br from-rose-300/20 to-rose-500/20 rounded-2xl backdrop-blur-sm border border-rose-200/30 shadow-2xl"
          animate={{
            y: [0, 30, 0],
            rotateX: [0, 15, 0],
            x: [0, 8, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.5,
          }}
        >
          <div className="w-full h-1/3 rounded-t-2xl bg-gradient-to-b from-white/25 to-transparent"></div>
        </motion.div>

        {/* Floating Mini Bottle 1 */}
        <motion.div
          className="absolute top-[75%] right-[5%] w-8 h-12 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-full backdrop-blur-sm border border-cyan-200/30 shadow-xl"
          animate={{
            y: [0, -18, 0],
            rotateZ: [0, 20, 0],
          }}
          transition={{
            duration: 6.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        >
          <div className="w-full h-2/3 rounded-full bg-gradient-to-t from-cyan-500/10 to-transparent"></div>
        </motion.div>

        {/* Floating Mini Bottle 2 */}
        <motion.div
          className="absolute top-[35%] left-[8%] w-9 h-14 bg-gradient-to-br from-fuchsia-400/20 to-purple-600/20 rounded-lg backdrop-blur-sm border border-fuchsia-200/30 shadow-xl"
          animate={{
            y: [0, 22, 0],
            rotateZ: [0, -12, 0],
            x: [0, 5, 0],
          }}
          transition={{
            duration: 7.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.5,
          }}
        >
          <div className="w-full h-1/2 rounded-t-lg bg-gradient-to-b from-fuchsia-400/15 to-transparent"></div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* PAGE 1: HERO */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
          {/* Page 1 Background - Blue */}
          <div className="absolute inset-0 z-0">
            <img
              src={bgImage1}
              alt=""
              className="w-full h-full object-cover opacity-[0.08] blur-[20px]"
            />
          </div>

          <div className="mb-12 relative z-10">
            <div className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden shadow-2xl bg-white p-2">
              <img
                src={logoImage}
                alt="Logo Joe Shop Kupang NTT"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          <div ref={heroTextRef} className="text-center">
            <h1 className="text-[12vw] md:text-[15vw] font-bold tracking-tighter leading-[0.85] text-transparent bg-clip-text bg-gradient-to-br from-blue-600 via-blue-500 to-blue-400" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              JOE SHOP
              <br />
              <span className="text-[8vw] md:text-[10vw]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>KUPANG NTT</span>
            </h1>
            <p className="mt-8 text-xl md:text-3xl font-light text-blue-900/80 tracking-wide" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Toko Kosmetik & Barang Rumah Tangga
            </p>
          </div>

          <div className="absolute bottom-12 animate-bounce">
            <div className="w-6 h-10 border-2 border-blue-500 rounded-full flex items-start justify-center p-2">
              <div className="w-1.5 h-2 bg-blue-500 rounded-full"></div>
            </div>
          </div>
        </section>

        {/* PAGE 2: SOCIAL MEDIA */}
        <section ref={page2Ref} className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
          {/* Page 2 Background - Green */}
          <div className="absolute inset-0 z-0">
            <img
              src={bgImage2}
              alt=""
              className="w-full h-full object-cover opacity-[0.08] blur-[20px]"
            />
          </div>

          <h2 className="reveal-text text-5xl md:text-7xl font-bold text-blue-900 mb-4 text-center tracking-tight relative z-10" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Ikuti Kami
          </h2>
          <p className="reveal-text text-lg md:text-xl text-blue-800/70 mb-16 text-center max-w-2xl font-light relative z-10" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Ikuti perjalanan kami dan temukan produk terbaru
          </p>

          <div className="reveal-text grid grid-cols-1 md:grid-cols-4 gap-6 w-full max-w-6xl relative z-10">
            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@joeshopkupang"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/60 backdrop-blur-md border border-blue-200 rounded-3xl p-6 hover:bg-blue-50 hover:border-blue-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-black to-gray-800 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-500">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-blue-900 mb-1">TikTok</h3>
                <p className="text-sm text-blue-700/80 font-light">@joeshopkupang</p>
              </div>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/joeshopkupang.ntt"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/60 backdrop-blur-md border border-blue-200 rounded-3xl p-6 hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 hover:border-pink-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-500">
                  <Instagram className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-blue-900 mb-1">Instagram</h3>
                <p className="text-sm text-blue-700/80 font-light">@joeshopkupang.ntt</p>
              </div>
            </a>

            {/* Shopee */}
            <a
              href="https://shopee.co.id/joeshopkupang"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/60 backdrop-blur-md border border-blue-200 rounded-3xl p-6 hover:bg-orange-50 hover:border-orange-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-500">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.5 3.75C7.5 2.784 8.284 2 9.25 2s1.75.784 1.75 1.75v.5h2V3.75C13 2.784 13.784 2 14.75 2s1.75.784 1.75 1.75v.5h2.25c1.243 0 2.25 1.007 2.25 2.25v1.25H1.25V6.5c0-1.243 1.007-2.25 2.25-2.25H5.75v-.5C5.75 2.784 6.534 2 7.5 2zm13.25 6.5H3.25V19c0 1.657 1.343 3 3 3h11.5c1.657 0 3-1.343 3-3V10.25zM12 14.5c1.381 0 2.5 1.119 2.5 2.5s-1.119 2.5-2.5 2.5-2.5-1.119-2.5-2.5 1.119-2.5 2.5-2.5z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-blue-900 mb-1">Shopee</h3>
                <p className="text-sm text-blue-700/80 font-light">joeshopkupang</p>
              </div>
            </a>

            {/* Telegram */}
            <a
              href="https://t.me/joeshopkupang"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/60 backdrop-blur-md border border-blue-200 rounded-3xl p-6 hover:bg-sky-50 hover:border-sky-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-sky-400 to-blue-500 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-500">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-blue-900 mb-1">Telegram</h3>
                <p className="text-sm text-blue-700/80 font-light">@joeshopkupang</p>
              </div>
            </a>
          </div>
        </section>

        {/* PAGE 3: ADMIN CONTACTS */}
        <section ref={page3Ref} className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
          {/* Page 3 Background - Pink */}
          <div className="absolute inset-0 z-0">
            <img
              src={bgImage3}
              alt=""
              className="w-full h-full object-cover opacity-[0.08] blur-[20px]"
            />
          </div>

          <h2 className="reveal-text text-5xl md:text-7xl font-bold text-blue-900 mb-4 text-center tracking-tight relative z-10" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Kontak Admin
          </h2>
          <p className="reveal-text text-lg md:text-xl text-blue-800/70 mb-16 text-center max-w-2xl font-light relative z-10" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Tim kami siap membantu Anda
          </p>

          <div className="reveal-text flex flex-col md:flex-row gap-8 w-full max-w-3xl relative z-10">
            {/* Admin Kosmetik */}
            <a
              href="https://wa.me/6281246807089?text=Halo%2C%20saya%20tertarik%20dengan%20produk%20kosmetik%20Anda"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 group bg-white/60 backdrop-blur-md border border-blue-200 rounded-3xl p-8 hover:bg-green-50 hover:border-green-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-500">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-blue-900 mb-2">Admin Kosmetik</h3>
                <p className="text-blue-700/80 font-light">+62 812 4680 7089</p>
                <span className="mt-4 text-sm text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  Chat di WhatsApp →
                </span>
              </div>
            </a>

            {/* Admin Arisan */}
            <a
              href="https://wa.me/6285237368910?text=Halo%2C%20saya%20tertarik%20dengan%20program%20arisan%20Anda"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 group bg-white/60 backdrop-blur-md border border-blue-200 rounded-3xl p-8 hover:bg-green-50 hover:border-green-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-500">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-blue-900 mb-2">Admin Arisan</h3>
                <p className="text-blue-700/80 font-light">+62 852 3736 8910</p>
                <span className="mt-4 text-sm text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  Chat di WhatsApp →
                </span>
              </div>
            </a>
          </div>
        </section>

        {/* PAGE 4: LOCATIONS */}
        <section ref={page4Ref} className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
          {/* Page 4 Background - White */}
          <div className="absolute inset-0 z-0">
            <img
              src={bgImage4}
              alt=""
              className="w-full h-full object-cover opacity-[0.08] blur-[20px]"
            />
          </div>

          <h2 className="reveal-text text-5xl md:text-7xl font-bold text-blue-900 mb-4 text-center tracking-tight relative z-10" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Kunjungi Toko Kami
          </h2>
          <p className="reveal-text text-lg md:text-xl text-blue-800/70 mb-16 text-center max-w-2xl font-light relative z-10" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Temukan produk terbaik di Kupang, NTT
          </p>

          <div className="locations-container grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl relative z-10">
            {/* Joe Shop Oeba */}
            <div className="location-card group bg-white/60 backdrop-blur-md border border-blue-200 rounded-3xl p-8 hover:bg-blue-50 hover:border-blue-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <div className="flex flex-col">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-500">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-blue-900 mb-4">Joe Shop Oeba</h3>

                <div className="flex items-start gap-3 mb-6">
                  <Clock className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div className="text-sm text-blue-800/80 font-light leading-relaxed">
                    <p>Senin - Sabtu: 09:00 - 22:00 WITA</p>
                    <p>Minggu: 11:00 - 22:00 WITA</p>
                  </div>
                </div>

                <a
                  href="https://www.google.com/maps/search/Joe+Shop+Oeba+Kupang+NTT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all duration-300 font-medium"
                >
                  Lihat Lokasi
                  <MapPin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Joe Shop TDM */}
            <div className="location-card group bg-white/60 backdrop-blur-md border border-blue-200 rounded-3xl p-8 hover:bg-blue-50 hover:border-blue-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <div className="flex flex-col">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-500">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-blue-900 mb-4">Joe Shop TDM</h3>

                <div className="flex items-start gap-3 mb-6">
                  <Clock className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div className="text-sm text-blue-800/80 font-light leading-relaxed">
                    <p>Senin - Sabtu: 09:00 - 22:00 WITA</p>
                    <p>Minggu: 11:00 - 22:00 WITA</p>
                  </div>
                </div>

                <a
                  href="https://www.google.com/maps/search/Joe+Shop+TDM+Kupang+NTT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all duration-300 font-medium"
                >
                  Lihat Lokasi
                  <MapPin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Joe Shop Alak */}
            <div className="location-card group bg-white/60 backdrop-blur-md border border-blue-200 rounded-3xl p-8 hover:bg-blue-50 hover:border-blue-400 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <div className="flex flex-col">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-500">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-blue-900 mb-4">Joe Shop Alak</h3>

                <div className="flex items-start gap-3 mb-6">
                  <Clock className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div className="text-sm text-blue-800/80 font-light leading-relaxed">
                    <p>Senin - Sabtu: 09:00 - 22:00 WITA</p>
                    <p>Minggu: 11:00 - 22:00 WITA</p>
                  </div>
                </div>

                <a
                  href="https://www.google.com/maps/search/Joe+Shop+Alak+Kupang+NTT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all duration-300 font-medium"
                >
                  Lihat Lokasi
                  <MapPin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PAGE 5: THANK YOU */}
        <section ref={page5Ref} className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
          {/* Page 5 Background - Brown */}
          <div className="absolute inset-0 z-0">
            <img
              src={bgImage5}
              alt=""
              className="w-full h-full object-cover opacity-[0.08] blur-[20px]"
            />
          </div>

          <h2 className="reveal-text text-6xl md:text-8xl font-bold text-blue-900 mb-8 text-center tracking-tight relative z-10" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Terima Kasih
          </h2>
          <p className="reveal-text text-xl md:text-2xl text-blue-800/70 mb-12 text-center max-w-2xl font-light relative z-10" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Kami menantikan untuk melayani Anda di Joe Shop Kupang NTT
          </p>

          <button
            onClick={scrollToTop}
            className="reveal-text group bg-gradient-to-r from-blue-600 to-blue-500 text-white px-10 py-4 rounded-2xl hover:from-blue-700 hover:to-blue-600 transition-all duration-500 hover:scale-110 hover:shadow-2xl flex items-center gap-3 font-semibold text-lg"
          >
            Kembali ke Beranda
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </section>
      </div>
    </div>
  );
}