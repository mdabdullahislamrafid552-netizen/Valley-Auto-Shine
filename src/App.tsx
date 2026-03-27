import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Instagram, Facebook, Menu, X, ChevronRight, Star, Droplets, Sparkles, Car, Shield } from 'lucide-react';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/40 pointer-events-none z-[100] hidden md:flex items-center justify-center mix-blend-difference"
      animate={{
        x: mousePosition.x - 16,
        y: mousePosition.y - 16,
        scale: isHovering ? 2 : 1,
        backgroundColor: isHovering ? '#145275' : 'rgba(255,255,255,0)',
        borderColor: isHovering ? 'transparent' : 'rgba(255,255,255,0.4)',
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 28, mass: 0.5 }}
    />
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center">
            <img src="https://i.imgur.com/H9o68qd.png" onError={(e) => { e.currentTarget.src = 'https://i.imgur.com/H9o68qd.jpeg'; e.currentTarget.onerror = null; }} alt="Valley Auto Shine" className="h-16 md:h-20 w-auto" referrerPolicy="no-referrer" />
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            <a href="#services" className="hover:text-white/70 transition-colors">Services</a>
            <a href="#gallery" className="hover:text-white/70 transition-colors">Gallery</a>
            <a href="#testimonials" className="hover:text-white/70 transition-colors">Reviews</a>
            <div className="flex items-center gap-4 ml-4 pl-8 border-l border-white/10">
              <a href="tel:8057290628" className="hover:text-white/70 transition-colors"><Phone className="w-4 h-4" /></a>
              <a href="https://www.instagram.com/valleyautoshinedetailing/" target="_blank" rel="noreferrer" className="hover:text-white/70 transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#contact" className="bg-[#145275] text-white px-5 py-2.5 rounded-full font-semibold hover:bg-[#145275]/90 transition-colors active:scale-95">
                Get Free Quote
              </a>
            </div>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-[#050505] flex flex-col p-6"
          >
            <div className="flex justify-between items-center h-20">
              <div className="flex items-center">
                <img src="https://i.imgur.com/H9o68qd.png" onError={(e) => { e.currentTarget.src = 'https://i.imgur.com/H9o68qd.jpeg'; e.currentTarget.onerror = null; }} alt="Valley Auto Shine" className="h-14 w-auto" referrerPolicy="no-referrer" />
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex flex-col gap-8 mt-12 text-3xl font-light tracking-tight">
              {['Services', 'Gallery', 'Testimonials', 'Contact'].map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i + 0.2 }}
                  className="border-b border-white/10 pb-4"
                >
                  {item}
                </motion.a>
              ))}
            </div>
            <div className="mt-auto pb-12 flex flex-col gap-4">
              <a href="tel:8057290628" className="glass-panel py-4 rounded-xl flex justify-center items-center gap-2 text-lg active:scale-95 transition-transform">
                <Phone className="w-5 h-5" /> (805) 729-0628
              </a>
              <a href="tel:8055708373" className="glass-panel py-4 rounded-xl flex justify-center items-center gap-2 text-lg active:scale-95 transition-transform">
                <Phone className="w-5 h-5" /> (805) 570-8373
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src="https://wynndetailing.com.au/wp-content/uploads/2024/07/Car-Detailing-A-Comprehensive-Guide-to-Pristine-Perfection.jpg"
          alt="Luxury Car Detailing"
          className="w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-[#050505]/20 to-[#050505]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/20 via-transparent to-[#050505]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] opacity-40" />
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-center text-center lg:items-end lg:text-right mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#145275]/30 bg-[#145275]/10 backdrop-blur-md text-xs md:text-sm font-medium mb-8 text-white uppercase tracking-widest shadow-[0_0_30px_rgba(20,82,117,0.2)]"
        >
          <span className="w-2 h-2 rounded-full bg-[#145275] animate-pulse shadow-[0_0_10px_#145275]" />
          Santa Ynez Valley Mobile Detailing
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] font-black tracking-tighter uppercase leading-[0.85] mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
        >
          <span className="text-white">Pristine</span> <br /> <span className="font-light italic tracking-tight text-[#145275] drop-shadow-[0_2px_15px_rgba(255,255,255,0.6)]">Perfection.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-2xl text-white/90 max-w-2xl mb-10 font-medium leading-relaxed drop-shadow-md"
        >
          Premium mobile auto detailing service. We bring the luxury shine directly to your location in the Santa Ynez Valley.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center justify-center lg:justify-end"
        >
          <a href="#contact" className="group relative overflow-hidden bg-[#145275] text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 w-full sm:w-auto shadow-[0_0_30px_rgba(20,82,117,0.4)]">
            <span className="relative z-10 flex items-center gap-2">Book Free Quote <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
          </a>
          <a href="tel:8057290628" className="group px-8 py-4 rounded-full font-semibold text-lg border border-white/30 bg-black/20 backdrop-blur-md hover:bg-black/40 transition-all active:scale-95 flex items-center justify-center gap-3 w-full sm:w-auto shadow-lg">
            <Phone className="w-5 h-5 text-white/90 group-hover:text-white transition-colors" /> <span className="text-white group-hover:text-white">Call (805) 729-0628</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 lg:absolute lg:bottom-12 lg:left-12 lg:mt-0 flex items-center gap-4 bg-black/40 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-2xl max-w-[280px] text-left"
        >
          <div className="flex -space-x-3">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces" alt="Client" className="w-10 h-10 rounded-full border-2 border-[#050505] object-cover" />
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces" alt="Client" className="w-10 h-10 rounded-full border-2 border-[#050505] object-cover" />
            <div className="w-10 h-10 rounded-full border-2 border-[#050505] bg-[#145275] flex items-center justify-center text-xs font-bold text-white">5.0</div>
          </div>
          <div>
            <div className="flex text-yellow-500 mb-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
            </div>
            <p className="text-xs text-white/70 font-medium">"Flawless detailing. Highly recommend!"</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const TrustBanner = () => {
  return (
    <div className="py-6 border-y border-white/5 bg-white/[0.02] overflow-hidden flex whitespace-nowrap">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
        className="flex items-center gap-12 text-sm md:text-base font-medium tracking-widest uppercase text-white/60"
      >
        {[...Array(4)].map((_, i) => (
          <React.Fragment key={i}>
            <span className="flex items-center gap-3"><Star className="w-4 h-4 text-yellow-500" /> 5-Star Rated</span>
            <span>•</span>
            <span className="flex items-center gap-3"><Car className="w-4 h-4" /> Mobile Service</span>
            <span>•</span>
            <span className="flex items-center gap-3"><Shield className="w-4 h-4" /> Fully Insured</span>
            <span>•</span>
            <span className="flex items-center gap-3"><Sparkles className="w-4 h-4" /> Premium Products</span>
            <span>•</span>
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};

const services = [
  {
    title: "Full Mobile Detailing",
    desc: "Complete interior and exterior transformation at your doorstep.",
    icon: <Car className="w-6 h-6" />,
    image: "https://img.freepik.com/free-photo/beautiful-car-washing-service_23-2149212221.jpg?semt=ais_hybrid&w=740&q=80",
    colSpan: "md:col-span-2 md:row-span-2"
  },
  {
    title: "Interior Shampoo",
    desc: "Deep cleaning and extraction for seats and carpets.",
    icon: <Droplets className="w-6 h-6" />,
    image: "https://cdn.shopify.com/s/files/1/0797/2968/8869/files/mIp7vQAqsYJdvYx4FhyZoVy8iwCZcAOXe138cOHF.jpg?v=1737641052&width=540",
    colSpan: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Exterior Clay & Wax",
    desc: "Decontamination and protective wax coating.",
    icon: <Shield className="w-6 h-6" />,
    image: "https://sansstress.ca/wp-content/uploads/2026/03/freepik__technician-gliding-clay-bar-over-glossy-black-car-__50349-1024x572.webp",
    colSpan: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Paint Polish",
    desc: "Enhance gloss and remove minor imperfections.",
    icon: <Sparkles className="w-6 h-6" />,
    image: "https://img.mirka.com/contenthubprod/globalassets/mirkacom/5-automotive-industry/applications/polishing/polarshine_black_banner_2000x1125.jpg",
    colSpan: "md:col-span-2 md:row-span-1"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <div className="mb-16 md:mb-24">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">Our Services</h2>
        <p className="text-white/60 text-lg max-w-xl font-light">Comprehensive detailing packages designed to restore, protect, and maintain your vehicle's pristine condition.</p>
      </div>

      <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar md:grid md:grid-cols-3 md:grid-rows-3 gap-4 md:gap-6 pb-8 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className={`min-w-[85vw] md:min-w-0 snap-center relative rounded-3xl overflow-hidden group h-[400px] md:min-h-[400px] ${s.colSpan}`}
          >
            <img src={s.image} alt={s.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <div className="w-12 h-12 rounded-full bg-[#145275] shadow-[0_0_20px_rgba(20,82,117,0.6)] flex items-center justify-center mb-6 text-white">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2">{s.title}</h3>
              <p className="text-white/70 font-light">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const ParallaxBreak = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <section className="h-[60vh] md:h-[80vh] relative overflow-hidden flex items-center justify-center">
      <motion.div style={{ y }} className="absolute inset-0 -top-[20%] -bottom-[20%] z-0">
        <img
          src="https://cdn.prod.website-files.com/5ce681ae5375caf5729444b1/63eaaeb975600d0144baefb1_car-detailing-houston-4.jpg"
          alt="Detailing Action"
          className="w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/30 z-10" />

      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6 text-glow">
          We Come To You.
        </h2>
        <p className="text-xl md:text-2xl text-white/80 font-light">
          Experience the ultimate convenience. Professional detailing at your home or office in the Santa Ynez Valley.
        </p>
      </div>
    </section>
  );
};

const galleryImages = [
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/565103331_17844612975594520_6842026125852125187_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=108&ig_cache_key=Mzc0NTA4NzkxODI2MTI0Njk2NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5oZHIuQzMifQ%3D%3D&_nc_ohc=o-F0WMSMadcQ7kNvwFn4Egp&_nc_oc=AdoIDTrBVXUrZYqvvnxqeqdk17WilcUUxwwer6FUOfgfMo0Tdp4r4t_IVbz-QTqFceo&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=-RKwzTotaynE0mN1U12i4g&_nc_ss=7a32e&oh=00_AfyQs_JI5tHvcVczkctb1FaTchG2BJqknOaODX3Ae_71gw&oe=69CBD119",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/565499972_2270798723344443_7344541534235032861_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=105&ig_cache_key=Mzc0NTc4NDE4Mjc0OTYwODQ3MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=W9qy_8PoSLUQ7kNvwFy8gBK&_nc_oc=AdqriFozoyvXCH-Fh3CUiC0KbCNYNqVN9nYRGmwavG-KejGQVsGNgyYyZPlv8muVXQ4&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-1.fna&_nc_gid=-RKwzTotaynE0mN1U12i4g&_nc_ss=7a32e&oh=00_AfwjZj4DM-hryUh4k1YW0UV8m4FwnamLiJj0supv7D6Qsg&oe=69CBCE46",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/567526290_1732388974102766_3029082308051836949_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=109&ig_cache_key=Mzc0NTc4OTUyNzgzNjQzNDUxMQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=swUxNqA-YGQQ7kNvwGXuQUZ&_nc_oc=AdpNlCY_PrPoxwysTh2wwObcx5jVcURomYa5etQK4V4V5TMC39SusS77hUbvhAtYkMQ&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-1.fna&_nc_gid=-RKwzTotaynE0mN1U12i4g&_nc_ss=7a32e&oh=00_AfxRjIjxq3tJDRxa7h9cclFiX6mVcc6mbNyi18_x2YHlpA&oe=69CBFD93",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/565947134_17844784668594520_7040981814021508735_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=105&ig_cache_key=Mzc0NTgwNzc5OTQ0MDk4ODMwMw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjcyMHg5NjAuc2RyLkMzIn0%3D&_nc_ohc=OHt6iaIGttwQ7kNvwHN91d-&_nc_oc=AdqIdKmoray_Bg-OhaarpR14Vc6r303KQIHLUCbnUBx8ZgZOYbU1NuC9oz2g2SFs1kQ&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=-RKwzTotaynE0mN1U12i4g&_nc_ss=7a32e&oh=00_AfzTz-toe6c6adlTPRxGByH6w_TT4r97F1J_GblDjLdkyw&oe=69CBD36B",
  "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/565710792_17845137720594520_6793789482838481619_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=103&ig_cache_key=Mzc0NzE5NDMwMzI2NTk2ODI0OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5oZHIuQzMifQ%3D%3D&_nc_ohc=SMjjT23luBsQ7kNvwHUsnoV&_nc_oc=AdqN0o1YDK28EBDQyn_bRLbvLLHVIEfAH-oVzBhzpYrmNmtPAIUi11wv0MtjFht1l7Q&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=-RKwzTotaynE0mN1U12i4g&_nc_ss=7a32e&oh=00_Afw8kjayOP3t9JRPHqd6P6ucLHXXrEO-v0paoM2yjn1F0A&oe=69CBD623",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/566854337_17845138584594520_6319783507557205287_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=109&ig_cache_key=Mzc0NzE5Nzc1NjgwNTU1MDAwNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjcyMHg5NjAuc2RyLkMzIn0%3D&_nc_ohc=5GK9Hcn0tjsQ7kNvwGrbvma&_nc_oc=AdpBpferyGv1V1OcSqumjTL9KFpk9FGastAHLScWGxTZsvFzYJfrWLGgv04o7usEY_0&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=-RKwzTotaynE0mN1U12i4g&_nc_ss=7a32e&oh=00_AfyfL3zYI9bJnr1oe84-5fqTM2Cza5oboWZ93OMYQR5SGg&oe=69CBFE6E",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/566597689_1202179435072160_2867268165524739416_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=111&ig_cache_key=Mzc0NzIwNjc2MjA2ODU1OTY2MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=gLsrX3Wou_0Q7kNvwHKot-d&_nc_oc=AdpRSMzZvl65oXEe77dyat9eUBehK8cKrAljnXOqOD2VVT9KcId7tKJzqCvq0XeYpSk&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-1.fna&_nc_gid=-RKwzTotaynE0mN1U12i4g&_nc_ss=7a32e&oh=00_AfyOvIL1hiPkKM-Njtv_2fZY59II4zDnvfzrIHHNU3BP8g&oe=69CBD7CA",
  "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.71878-15/569175073_1980437072805017_6714024948093245609_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=106&ig_cache_key=Mzc0NzIwODA1OTYwMTYzMTQ1Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=_AGMdaY70hkQ7kNvwHzZq6T&_nc_oc=AdraZPDjibnCtmeNa3e36jpL2zf8OeCAObogO7GsrIix_C-K8UrVp32cQNVqNYp-yhY&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-2.fna&_nc_gid=868K3w1DFP9ok5vtrBoWyw&_nc_ss=7a32e&oh=00_AfzEkQ4CkcZZGuGOHe83ZmTK3vY4jn2Ff5yb0Wx8_3JC6g&oe=69CBDCD1",
  "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/566831837_17845142784594520_3999043285494789067_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=102&ig_cache_key=Mzc0NzIxNjE4NzEwNTg0ODY0NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjcyMHg5NjAuc2RyLkMzIn0%3D&_nc_ohc=guRS4LmtcosQ7kNvwFdqGZu&_nc_oc=AdqUuO5BbNnnVFywRRcHwxRhliJU-q4MrTN7aVAu3GyT8UBUZs31nVB4WRP8XFXQB0s&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=868K3w1DFP9ok5vtrBoWyw&_nc_ss=7a32e&oh=00_AfytEx7b6Jeqz8enDWpWcB8JlZyYr7EwcJAaq0fYM2-bqw&oe=69CBD88C",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/570161961_3076539415840634_1121065904118822277_n.jpg?stp=dst-jpegr_e15_tt6&_nc_cat=108&ig_cache_key=Mzc1MDk0NzEzMTk4MjAwMDA0NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2Lmhkci5DMyJ9&_nc_ohc=1OXjufeL0NoQ7kNvwFJqQ2W&_nc_oc=Adr-RMW0HWCEyKgCJI5-wqwofa9FriPPOsLama7jNkLkB-Eln-Hl1kdptBudtK-Rf6c&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&se=-1&_nc_ht=instagram.fdac3-1.fna&_nc_gid=868K3w1DFP9ok5vtrBoWyw&_nc_ss=7a32e&oh=00_AfwU3zsI23svF14jkV7X6eHN2i0jalSNudajT5S4OqWeeA&oe=69CBF906",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/572121458_17846079951594520_248940277682495796_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=110&ig_cache_key=Mzc1MDk0NDY0Njg5ODk5NDI4Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjcyMHg5NjAuc2RyLkMzIn0%3D&_nc_ohc=0quUbRuMHEYQ7kNvwF1WAk2&_nc_oc=AdqaX7Vbmglk22YtfZjzh-yML4KbD1-0tG7wJQNlIyuXNFJFZ4JajtfgI-qxqqcqy-w&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=868K3w1DFP9ok5vtrBoWyw&_nc_ss=7a32e&oh=00_Afy1sSZywTpA7kZ31k2XjI7EKf5qJ-WXr10ODf3UxL_A5Q&oe=69CBFD81",
  "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/587819196_17853032220594520_2470530146973243043_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=104&ig_cache_key=Mzc4MTk1NTcyMTU2MzYzNzEyMw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjcyMHg5NjAuc2RyLkMzIn0%3D&_nc_ohc=xg-F4kTJD9wQ7kNvwEce9a4&_nc_oc=AdocI5I4gIkDZcN3jPYWSSNSQ5B-LD6-uV_IaBxFN-W5biqECR10cXOQRYJKmZo9FcA&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=03JZjPAEsTK6dnNYOYZlpg&_nc_ss=7a32e&oh=00_Afy5-VGnB8qtryj3f1g-8UocgRPC8DPCC9CAwOZCTqmW6g&oe=69CBF7BD",
  "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/589045616_18550046980045208_8358599193340655293_n.jpg?stp=dst-jpg_e35_p1080x1080_sh0.08_tt6&_nc_cat=102&ig_cache_key=Mzc3ODM4MTYwOTgwMTE1ODMwODE4NTUwMDQ2OTc0MDQ1MjA4.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjMyMTZ4NTcxMi5zZHIuQzMifQ%3D%3D&_nc_ohc=-i-yxengkikQ7kNvwFTGyyG&_nc_oc=AdpoTsYJaVwOKPoQ1dzSsNo50Hjze7ADUzjFxcG9tYBQaCxDF7U8tT_tfK-dETpRZOY&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=03JZjPAEsTK6dnNYOYZlpg&_nc_ss=7a32e&oh=00_Afwk5HsK64fqLlzBbfFks4t4g98rW4kK5Tf8v-vcTXznvQ&oe=69CBC46B"
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">The Results</h2>
          <p className="text-white/60 text-lg max-w-xl font-light">A showcase of our dedication to perfection.</p>
        </div>
        <a href="https://www.instagram.com/valleyautoshinedetailing/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors">
          Follow on Instagram <ChevronRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {galleryImages.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="aspect-square rounded-2xl md:rounded-3xl overflow-hidden relative group"
          >
            <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <Instagram className="w-8 h-8 text-white" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const testimonials = [
  { name: "Michael R.", text: "Absolutely incredible service. My car looks better than the day I bought it from the dealership. Highly recommend the full detail." },
  { name: "Sarah J.", text: "So convenient! They came to my office in Solvang and detailed my SUV while I worked. The interior shampoo got out stains I thought were permanent." },
  { name: "David L.", text: "Professional, punctual, and meticulous. The clay and wax treatment left my truck's paint feeling like glass." }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-white/[0.02] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-16 text-center">Client Reviews</h2>

        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar md:grid md:grid-cols-3 gap-6 pb-8 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="min-w-[85vw] md:min-w-0 snap-center glass-panel p-8 md:p-10 rounded-3xl flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-yellow-500 text-yellow-500" />)}
              </div>
              <p className="text-lg text-white/80 font-light mb-8 flex-grow">"{t.text}"</p>
              <div className="font-semibold">{t.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 md:gap-24">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">Book Your <br />Detail</h2>
          <p className="text-white/60 text-lg font-light mb-12">Ready to restore your vehicle's shine? Contact us for a free quote or to schedule your mobile detailing appointment.</p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#145275] shadow-[0_0_20px_rgba(20,82,117,0.6)] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-white/50 uppercase tracking-wider mb-1">Call or Text</div>
                <a href="tel:8057290628" className="block text-xl md:text-2xl font-medium hover:text-white/70 transition-colors">(805) 729-0628</a>
                <a href="tel:8055708373" className="block text-xl md:text-2xl font-medium hover:text-white/70 transition-colors mt-2">(805) 570-8373</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#145275] shadow-[0_0_20px_rgba(20,82,117,0.6)] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-white/50 uppercase tracking-wider mb-1">Service Area</div>
                <div className="text-xl font-medium">Santa Ynez Valley</div>
                <div className="text-white/60 mt-1">Mobile service - we come to your location.</div>
              </div>
            </div>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-8 md:p-10 rounded-3xl flex flex-col gap-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <h3 className="text-2xl font-bold mb-4">Request a Free Quote</h3>

          <div className="relative">
            <input type="text" id="name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white focus:outline-none focus:border-white/30 peer transition-colors" placeholder=" " required />
            <label htmlFor="name" className="absolute left-4 top-4 text-white/50 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs pointer-events-none">Full Name</label>
          </div>

          <div className="relative">
            <input type="tel" id="phone" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white focus:outline-none focus:border-white/30 peer transition-colors" placeholder=" " required />
            <label htmlFor="phone" className="absolute left-4 top-4 text-white/50 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs pointer-events-none">Phone Number</label>
          </div>

          <div className="relative">
            <input type="text" id="vehicle" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white focus:outline-none focus:border-white/30 peer transition-colors" placeholder=" " required />
            <label htmlFor="vehicle" className="absolute left-4 top-4 text-white/50 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs pointer-events-none">Vehicle Make & Model</label>
          </div>

          <div className="relative">
            <textarea id="message" rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white focus:outline-none focus:border-white/30 peer transition-colors resize-none" placeholder=" "></textarea>
            <label htmlFor="message" className="absolute left-4 top-4 text-white/50 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs pointer-events-none">Service Needed / Details</label>
          </div>

          <button type="submit" className="w-full bg-[#145275] text-white py-4 rounded-xl font-semibold text-lg hover:bg-[#145275]/90 transition-colors active:scale-95 mt-2">
            Send Request
          </button>
        </motion.form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center">
          <img src="https://i.imgur.com/H9o68qd.png" onError={(e) => { e.currentTarget.src = 'https://i.imgur.com/H9o68qd.jpeg'; e.currentTarget.onerror = null; }} alt="Valley Auto Shine" className="h-20 md:h-24 w-auto" referrerPolicy="no-referrer" />
        </div>

        <div className="text-white/50 text-sm font-light text-center md:text-left">
          &copy; {new Date().getFullYear()} Valley Auto Shine Detailing. All rights reserved.
        </div>

        <div className="flex gap-4">
          <a href="https://www.instagram.com/valleyautoshinedetailing/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-[#145275] hover:border-[#145275] transition-colors">
            <Instagram className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

const FloatingCTA = () => {
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      if (latest > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    });
  }, [scrollY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-6 left-6 right-6 z-40 md:hidden flex gap-3"
        >
          <a href="tel:8057290628" className="flex-1 bg-[#145275] text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-2xl active:scale-95 transition-transform">
            <Phone className="w-5 h-5" /> Call Now
          </a>
          <a href="#contact" className="flex-1 glass-panel bg-black/50 py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-2xl active:scale-95 transition-transform backdrop-blur-xl border border-white/20">
            Book
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-[#145275] selection:text-white font-sans">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <TrustBanner />
        <Services />
        <ParallaxBreak />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}

