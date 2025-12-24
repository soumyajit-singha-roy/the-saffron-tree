import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Award, Leaf } from 'lucide-react';

const SaffronTree = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 30, damping: 30 });
  const heroY = useTransform(smoothProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(smoothProgress, [0, 0.3], [1, 1.1]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 10,
        y: (e.clientY / window.innerHeight - 0.5) * 10
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const dishes = [
    {
      name: "Saffron Risotto",
      description: "Carnaroli rice, Persian saffron, aged parmesan, edible gold",
      image: "https://www.insidetherustickitchen.com/wp-content/uploads/2019/07/Saffron-Risotto-740px-Inside-the-Rustic-Kitchen-9.jpg",
      price: "₹2,800"
    },
    {
      name: "Tandoori Lamb Rack",
      description: "New Zealand lamb, house spice blend, mint chimichurri",
      image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&q=80",
      price: "₹3,500"
    },
    {
      name: "Truffle Dal Makhani",
      description: "24-hour slow-cooked black lentils, white truffle, butter foam",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80",
      price: "₹1,800"
    },
    {
      name: "Sea Bass Moilee",
      description: "Wild-caught sea bass, Kerala coconut curry, curry leaves",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80",
      price: "₹3,200"
    }
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80",
    "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
    "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80",
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80"
  ];

  return (
    <div ref={containerRef} className="bg-[#0a0a0a] text-[#e8e6e3] overflow-hidden">
      {/* Grain Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.015]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="4" numOctaves="4" /%3E%3C/filter%3E%3Crect width="100%" height="100%" filter="url(%23noiseFilter)" /%3E%3C/svg%3E")',
          backgroundRepeat: 'repeat'
        }} />
      </div>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <motion.div 
          className="absolute inset-0"
          style={{ y: heroY, scale: heroScale }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black z-10" />
          <motion.img
            src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1920&q=80"
            alt="Fine Dining"
            className="w-full h-full object-cover"
            style={{
              transform: `translate(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px) scale(1.1)`
            }}
          />
        </motion.div>

        {/* Hero Content */}
        <motion.div 
          className="relative z-20 text-center px-4 max-w-5xl"
          style={{ opacity: heroOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            {/* Decorative Top Line */}
            <motion.div 
              className="flex items-center justify-center gap-8 mb-12"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.8 }}
            >
              <div className="h-[1px] w-24 bg-gradient-to-r from-transparent to-[#c9a961]" />
              <Leaf className="text-[#c9a961]" size={20} strokeWidth={1} />
              <div className="h-[1px] w-24 bg-gradient-to-l from-transparent to-[#c9a961]" />
            </motion.div>

            {/* Main Title */}
            <h1 className="font-serif text-7xl md:text-8xl lg:text-9xl mb-8 tracking-tight">
              <span className="text-[#c9a961] inline-block" style={{ fontWeight: 300 }}>
                The Saffron Tree
              </span>
            </h1>

            {/* Subtitle */}
            <motion.p 
              className="text-xl md:text-2xl text-[#a89f91] font-light tracking-[0.3em] mb-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              A CONTEMPORARY INDIAN FINE DINING EXPERIENCE
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="flex items-center justify-center gap-2 text-[#a89f91] text-sm tracking-widest"
            >
              <MapPin size={16} strokeWidth={1.5} />
              <span>KOLKATA</span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#c9a961] to-transparent" />
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="relative py-40 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            {/* Left - Text */}
            <RevealSection>
              <div className="space-y-8">
                <div className="space-y-6">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "80px" }}
                    transition={{ duration: 1 }}
                    className="h-[1px] bg-[#c9a961]"
                  />
                  <h2 className="font-serif text-5xl md:text-6xl text-[#c9a961]" style={{ fontWeight: 300 }}>
                    Philosophy
                  </h2>
                </div>
                
                <div className="space-y-6 text-[#a89f91] text-lg leading-relaxed">
                  <p>
                    At The Saffron Tree, we reimagine the rich tapestry of Indian cuisine through 
                    a contemporary lens, where ancestral recipes meet avant-garde techniques.
                  </p>
                  <p>
                    Each dish is a carefully orchestrated symphony of flavors, textures, and 
                    aromas—celebrating India's culinary heritage while pushing the boundaries 
                    of gastronomic artistry.
                  </p>
                  <p className="text-[#c9a961] italic text-xl">
                    "Where tradition becomes timeless."
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-8 pt-12">
                  <div className="text-center">
                    <div className="text-3xl font-serif text-[#c9a961] mb-2">12</div>
                    <div className="text-xs tracking-widest text-[#6b6358]">SIGNATURE<br/>DISHES</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-serif text-[#c9a961] mb-2">5</div>
                    <div className="text-xs tracking-widest text-[#6b6358]">COURSE<br/>TASTING</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-serif text-[#c9a961] mb-2">∞</div>
                    <div className="text-xs tracking-widest text-[#6b6358]">MEMORIES<br/>CRAFTED</div>
                  </div>
                </div>
              </div>
            </RevealSection>

            {/* Right - Image */}
            <RevealSection delay={0.3}>
              <TiltCard>
                <div className="relative aspect-[3/4] rounded-sm overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80"
                    alt="Chef preparing"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
              </TiltCard>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Culinary Experience */}
      <section className="relative py-40 px-4 bg-gradient-to-b from-black/30 to-transparent">
        <div className="max-w-7xl mx-auto">
          <RevealSection>
            <div className="text-center mb-24">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "120px" }}
                transition={{ duration: 1 }}
                className="h-[1px] bg-[#c9a961] mx-auto mb-8"
              />
              <h2 className="font-serif text-5xl md:text-6xl text-[#c9a961] mb-6" style={{ fontWeight: 300 }}>
                Culinary Journey
              </h2>
              <p className="text-[#a89f91] tracking-[0.2em] text-sm">SIGNATURE CREATIONS</p>
            </div>
          </RevealSection>

          <div className="grid md:grid-cols-2 gap-12">
            {dishes.map((dish, idx) => (
              <DishCard key={idx} dish={dish} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Cards */}
      <section className="relative py-40 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <ExperienceCard
              icon={<Award size={32} strokeWidth={1} />}
              title="Michelin Caliber"
              description="Precision in every element, from ingredient sourcing to final presentation"
            />
            <ExperienceCard
              icon={<Leaf size={32} strokeWidth={1} />}
              title="Seasonal Menu"
              description="Our menu evolves with nature's rhythm, showcasing the finest seasonal ingredients"
            />
            <ExperienceCard
              icon={<Clock size={32} strokeWidth={1} />}
              title="Intimate Setting"
              description="Limited seating ensures an exclusive, personalized dining experience"
            />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="relative py-40 px-4">
        <div className="max-w-7xl mx-auto">
          <RevealSection>
            <div className="text-center mb-24">
              <h2 className="font-serif text-5xl md:text-6xl text-[#c9a961]" style={{ fontWeight: 300 }}>
                Moments
              </h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {gallery.map((img, idx) => (
              <GalleryItem key={idx} image={img} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-[#c9a961]/20 bg-gradient-to-b from-transparent to-black/50">
        {/* Top Glow Line */}
        <div className="absolute top-0 left-0 right-0 h-[1px]">
          <motion.div 
            className="h-full bg-gradient-to-r from-transparent via-[#c9a961]/50 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.5 }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 py-32">
          {/* Main Footer Grid */}
          <div className="grid md:grid-cols-3 gap-16 mb-20">
            {/* Brand */}
            <div className="md:col-span-1 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="font-serif text-3xl text-[#c9a961] mb-4" style={{ fontWeight: 300 }}>
                  The Saffron Tree
                </h3>
                <p className="text-[#6b6358] text-sm leading-relaxed tracking-wide">
                  A contemporary Indian fine dining experience in the heart of Kolkata
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="flex items-center gap-3 text-[#c9a961]"
              >
                <Award size={20} strokeWidth={1} />
                <div className="text-xs">
                  <div className="tracking-wider">AWARDED</div>
                  <div className="text-[#6b6358]">Best Fine Dining 2024</div>
                </div>
              </motion.div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-[#c9a961] text-sm tracking-[0.2em] mb-8 font-light">NAVIGATE</h4>
              <ul className="space-y-4">
                {['Reservations', 'Private Dining', 'Gift Vouchers', 'Press', 'Careers'].map((link, idx) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.6 }}
                  >
                    <a 
                      href="#" 
                      className="text-[#a89f91] hover:text-[#c9a961] transition-colors duration-500 text-sm tracking-wider group flex items-center gap-3"
                    >
                      <span className="w-0 group-hover:w-6 h-[1px] bg-[#c9a961] transition-all duration-500" />
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[#c9a961] text-sm tracking-[0.2em] mb-8 font-light">CONNECT</h4>
              <ul className="space-y-5">
                <motion.li
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.8 }}
                  className="flex items-start gap-4 text-[#a89f91]"
                >
                  <MapPin size={18} strokeWidth={1} className="text-[#c9a961] mt-1 flex-shrink-0" />
                  <div className="text-sm leading-relaxed">
                    <div>Park Street</div>
                    <div>Kolkata, West Bengal</div>
                  </div>
                </motion.li>
                <motion.li
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="flex items-center gap-4 text-[#a89f91]"
                >
                  <Phone size={18} strokeWidth={1} className="text-[#c9a961] flex-shrink-0" />
                  <span className="text-sm">+91 33 2289 5000</span>
                </motion.li>
                <motion.li
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="flex items-center gap-4 text-[#a89f91]"
                >
                  <Mail size={18} strokeWidth={1} className="text-[#c9a961] flex-shrink-0" />
                  <span className="text-sm">reserve@saffrontree.in</span>
                </motion.li>
                <motion.li
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="flex items-center gap-4 text-[#a89f91]"
                >
                  <Clock size={18} strokeWidth={1} className="text-[#c9a961] flex-shrink-0" />
                  <div className="text-sm">
                    <div>Dinner: 7 PM - 11 PM</div>
                    <div className="text-[#6b6358] text-xs mt-1">Closed Mondays</div>
                  </div>
                </motion.li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.5 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-[#c9a961]/30 to-transparent mb-12"
          />

          {/* Bottom Row */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-[#6b6358] text-xs tracking-wider"
            >
              © 2024 THE SAFFRON TREE · ALL RIGHTS RESERVED
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex gap-6"
            >
              {['INSTAGRAM', 'FACEBOOK', 'LINKEDIN'].map((social, idx) => (
                <motion.a
                  key={social}
                  href="#"
                  className="text-[#6b6358] hover:text-[#c9a961] transition-colors duration-500 text-xs tracking-[0.15em]"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.3 }}
                >
                  {social}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Bottom Accent */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-16 text-center"
          >
            <div className="inline-flex items-center gap-4 text-[#4a4037] text-[10px] tracking-[0.3em]">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#4a4037]" />
              <Leaf size={10} strokeWidth={1} />
              <span>CRAFTED WITH PASSION</span>
              <Leaf size={10} strokeWidth={1} />
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#4a4037]" />
            </div>
          </motion.div>
        </div>

        {/* Ambient Glows */}
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#c9a961]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#8b7355]/5 rounded-full blur-[120px] pointer-events-none" />
      </footer>
    </div>
  );
};

// Helper Components
const RevealSection = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

const TiltCard = ({ children }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (y - 0.5) * 10,
      y: (x - 0.5) * -10
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
      }}
      transition={{ duration: 0.3 }}
      className="relative"
    >
      {children}
    </motion.div>
  );
};

const DishCard = ({ dish, index }) => {
  return (
    <RevealSection delay={index * 0.15}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="group relative"
      >
        <TiltCard>
          <div className="relative bg-gradient-to-br from-[#1a1816] to-[#0a0a0a] rounded-sm overflow-hidden border border-[#c9a961]/10 hover:border-[#c9a961]/30 transition-all duration-700">
            {/* Image */}
            <div className="relative h-80 overflow-hidden">
              <motion.img
                src={dish.image}
                alt={dish.name}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="p-8 space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="font-serif text-2xl text-[#c9a961]" style={{ fontWeight: 300 }}>
                  {dish.name}
                </h3>
                <span className="text-[#a89f91] text-sm tracking-wider">
                  {dish.price}
                </span>
              </div>
              <p className="text-[#6b6358] text-sm leading-relaxed">
                {dish.description}
              </p>
              
              {/* Decorative Line */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "60px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-[1px] bg-[#c9a961]/50 mt-6"
              />
            </div>
          </div>
        </TiltCard>
      </motion.div>
    </RevealSection>
  );
};

const ExperienceCard = ({ icon, title, description }) => {
  return (
    <RevealSection>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.6 }}
        className="group relative p-10 rounded-sm bg-gradient-to-br from-[#1a1816]/50 to-transparent border border-[#c9a961]/10 hover:border-[#c9a961]/30 transition-all duration-700 backdrop-blur-sm"
      >
        <div className="space-y-6">
          <motion.div
            className="text-[#c9a961]"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.4 }}
          >
            {icon}
          </motion.div>
          <h3 className="font-serif text-2xl text-[#c9a961]" style={{ fontWeight: 300 }}>
            {title}
          </h3>
          <p className="text-[#a89f91] text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </motion.div>
    </RevealSection>
  );
};

const GalleryItem = ({ image, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      whileHover={{ scale: 1.03 }}
      className="relative overflow-hidden rounded-sm group cursor-pointer aspect-square"
    >
      <img
        src={image}
        alt={`Gallery ${index + 1}`}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <motion.div
        className="absolute inset-0 border border-[#c9a961]/0 group-hover:border-[#c9a961]/50 transition-all duration-500"
        initial={{ scale: 0.95 }}
        whileHover={{ scale: 1 }}
      />
    </motion.div>
  );
};

export default SaffronTree;