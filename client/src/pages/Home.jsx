import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, TrendingUp, Shield, Leaf, Clock, Sparkles, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { getBackgroundImage, getCategoryImage } from '../config/backgrounds';

const Home = () => {
  const categories = [
    { name: 'Vegetables', image: getCategoryImage('vegetables'), link: '/marketplace?category=vegetables', count: '50+ Products' },
    { name: 'Fruits',     image: getCategoryImage('fruits'),     link: '/marketplace?category=fruits',     count: '40+ Products' },
    { name: 'Grains',     image: getCategoryImage('grains'),     link: '/marketplace?category=grains',     count: '30+ Products' },
    { name: 'Dairy',      image: getCategoryImage('dairy'),      link: '/marketplace?category=dairy',      count: '20+ Products' },
    { name: 'Organic',    image: getCategoryImage('organic'),    link: '/marketplace?category=organic',    count: '45+ Products' },
    { name: 'Pulses',     image: getCategoryImage('pulses'),     link: '/marketplace?category=pulses',     count: '15+ Products' },
  ];

  const features = [
    { icon: <Users   className="w-8 h-8" />, title: 'Direct from Farmers', description: 'Connect directly with verified local farmers and eliminate middlemen from the supply chain' },
    { icon: <Shield  className="w-8 h-8" />, title: 'Quality Assured',     description: 'Fresh produce with complete farm-to-table traceability and quality certification' },
    { icon: <TrendingUp className="w-8 h-8" />, title: 'Fair Pricing',    description: 'Transparent pricing that benefits both farmers and customers with no hidden charges' },
    { icon: <Clock   className="w-8 h-8" />, title: 'Fast Delivery',      description: 'Quick doorstep delivery or convenient farm pickup options available' },
  ];

  const howItWorks = [
    { step: '01', title: 'Discover Products', description: 'Browse fresh produce from verified local farmers in your area',               icon: <Leaf className="w-6 h-6" /> },
    { step: '02', title: 'Place Your Order',  description: 'Select products, add to cart, and choose your delivery preference',           icon: <CheckCircle className="w-6 h-6" /> },
    { step: '03', title: 'Farmer Prepares',   description: 'Farmers harvest and pack fresh produce specifically for your order',          icon: <Users className="w-6 h-6" /> },
    { step: '04', title: 'Receive Fresh',     description: 'Get farm-fresh products delivered to your doorstep or pickup from farm',     icon: <Sparkles className="w-6 h-6" /> },
  ];

  const testimonials = [
    { name: 'Priya Sharma',  role: 'Regular Customer', image: 'https://i.pravatar.cc/150?img=1',  rating: 5, text: 'The freshness of vegetables is unmatched! I love supporting local farmers directly.' },
    { name: 'Rajesh Kumar',  role: 'Farmer',           image: 'https://i.pravatar.cc/150?img=12', rating: 5, text: 'FarmDirect helped me reach customers directly and get fair prices for my produce.' },
    { name: 'Anjali Verma',  role: 'Home Chef',        image: 'https://i.pravatar.cc/150?img=5',  rating: 5, text: 'Quality products with transparent pricing. The delivery is always on time!' },
  ];

  return (
    <div className="min-h-screen">

      {/* ══════════════════════════════════════════
          HERO — Full-screen, strong dark overlay
          ══════════════════════════════════════════ */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          backgroundImage: `url(${getBackgroundImage('HOME', 'hero')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Softer gradient — still readable but not eye-straining */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/65 via-black/50 to-forest/60" />

        <div className="natural-container relative z-10 py-24">
          <div className="max-w-4xl">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 border border-white/30 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full mb-8"
            >
              <Leaf className="w-4 h-4 text-sage" />
              <span className="text-white text-sm font-semibold tracking-wide">Fresh From Farms, Directly To You</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight font-display"
              style={{ textShadow: '0 2px 20px rgba(0,0,0,0.6)' }}
            >
              From Farm to Your Home,<br />
              <span className="text-sage">Directly.</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed max-w-3xl"
              style={{ textShadow: '0 1px 8px rgba(0,0,0,0.5)' }}
            >
              Discover fresh agricultural products directly from local farmers. Support farming communities and enjoy transparent prices.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-16"
            >
              <Link
                to="/marketplace"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-forest font-bold rounded-2xl hover:bg-sage hover:scale-105 transition-all duration-300 shadow-xl group"
              >
                <span>Explore Marketplace</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/register?role=farmer"
                className="inline-flex items-center justify-center px-8 py-4 bg-forest/80 backdrop-blur-md border-2 border-white/40 text-white font-bold rounded-2xl hover:bg-forest hover:scale-105 transition-all duration-300 shadow-xl"
              >
                Join as Farmer
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.8 }}
              className="grid grid-cols-3 gap-4 max-w-xl"
            >
              {[['500+','Verified Farmers'],['1000+','Fresh Products'],['2000+','Happy Customers']].map(([val, label]) => (
                <div key={label} className="bg-black/40 backdrop-blur-md border border-white/20 p-5 rounded-2xl text-center hover:scale-105 transition-all duration-300">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">{val}</div>
                  <div className="text-white/80 text-xs md:text-sm font-medium">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll arrow */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="bg-white/15 backdrop-blur-md border border-white/25 p-3 rounded-full">
            <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CATEGORIES
          ══════════════════════════════════════════ */}
      <section className="py-20 bg-natural-bg">
        <div className="natural-container">
          {/* Header — solid background, no photo bleed */}
          <div className="text-center mb-12">
            <div className="inline-block bg-sage px-6 py-2 rounded-full mb-4">
              <span className="text-forest font-bold text-sm tracking-wide">Browse Categories</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4 font-display">
              Fresh From Local Farms
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Explore a wide variety of farm-fresh products from verified local farmers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={category.link} className="block group relative h-56 rounded-2xl overflow-hidden shadow-natural-lg hover:scale-105 transition-all duration-300">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Strong gradient at bottom for text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
                  <div className="absolute inset-0 flex flex-col items-center justify-end pb-6">
                    <h3 className="text-2xl font-bold text-white mb-2" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>{category.name}</h3>
                    <span className="bg-white/90 text-forest text-xs font-bold px-4 py-1.5 rounded-full shadow">{category.count}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FEATURES — dark section, white text
          ══════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-b from-forest/90 to-forest-dark relative overflow-hidden">
        {/* Subtle background texture */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `url(${getBackgroundImage('HOME', 'featured')})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />

        <div className="natural-container relative z-10">
          <div className="text-center mb-14">
            <div className="inline-block bg-sage/20 border border-sage/40 px-6 py-2 rounded-full mb-4">
              <span className="text-sage font-semibold text-sm">Why Choose FarmDirect</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
              Fresh, Direct, Transparent
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Experience the difference of farm-to-table freshness with our transparent marketplace
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md border border-white/15 p-7 rounded-2xl hover:bg-white/15 hover:scale-105 transition-all duration-300 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-sage/20 rounded-2xl mb-4 text-sage">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/75 leading-relaxed text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          HOW IT WORKS — light section
          ══════════════════════════════════════════ */}
      <section className="py-20 bg-sage-soft">
        <div className="natural-container">
          <div className="text-center mb-14">
            <div className="inline-block bg-white border border-sage px-6 py-2 rounded-full mb-4">
              <span className="text-forest font-bold text-sm">Simple Process</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4 font-display">
              How FarmDirect Works
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              From browsing to delivery, we make it simple to get fresh produce from local farmers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-natural-lg text-center hover:shadow-natural-lg hover:scale-105 transition-all duration-300 relative"
              >
                <div className="absolute -top-4 -right-4 w-11 h-11 bg-gradient-to-br from-forest to-leaf rounded-full flex items-center justify-center text-white font-bold shadow-glass">
                  {step.step}
                </div>
                <div className="inline-flex items-center justify-center w-14 h-14 bg-sage rounded-2xl mb-4 text-forest">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-3">{step.title}</h3>
                <p className="text-text-secondary leading-relaxed text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          TESTIMONIALS — dark photo background
          ══════════════════════════════════════════ */}
      <section
        className="py-20 relative"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=85)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark enough for white text to pop */}
        <div className="absolute inset-0 bg-black/65" />

        <div className="natural-container relative z-10">
          <div className="text-center mb-14">
            <div className="inline-block bg-white/10 border border-white/25 px-6 py-2 rounded-full mb-4">
              <span className="text-white font-semibold text-sm">Customer Stories</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
              What Our Community Says
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl hover:bg-white/15 hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-white/90 mb-6 leading-relaxed italic text-base">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full border-2 border-white/40 object-cover" />
                  <div>
                    <div className="font-bold text-white">{t.name}</div>
                    <div className="text-sm text-white/65">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CTA — solid forest green
          ══════════════════════════════════════════ */}
      <section className="py-20 bg-forest/90">
        <div className="natural-container">
          <div className="bg-white/10 backdrop-blur-md border border-white/15 p-12 md:p-16 rounded-3xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-display">
              Ready to Experience Farm-Fresh Goodness?
            </h2>
            <p className="text-xl text-white/85 mb-10 max-w-3xl mx-auto leading-relaxed">
              Join thousands of customers who trust FarmDirect for their daily fresh produce needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/marketplace" className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-white text-forest font-bold rounded-2xl hover:bg-sage hover:scale-105 transition-all duration-300 shadow-xl text-lg">
                Start Shopping Now
              </Link>
              <Link to="/register?role=farmer" className="inline-flex items-center justify-center px-10 py-4 bg-transparent border-2 border-white text-white font-bold rounded-2xl hover:bg-white/10 hover:scale-105 transition-all duration-300 text-lg">
                Become a Seller
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
