import { Link } from 'react-router-dom';
import { Target, Users, Heart, TrendingUp, Shield, Leaf, CheckCircle, ArrowRight } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Community First',
      description: 'Supporting local farmers and building sustainable agricultural communities across India'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Quality Assured',
      description: 'Ensuring fresh, quality products with complete traceability from farm to table'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Fair Pricing',
      description: 'Transparent pricing that benefits both farmers and customers equally'
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: 'Sustainability',
      description: 'Promoting organic farming and environmentally sustainable agricultural practices'
    }
  ];

  const achievements = [
    { number: '500+', label: 'Verified Farmers' },
    { number: '5000+', label: 'Happy Customers' },
    { number: '1000+', label: 'Fresh Products' },
    { number: '50+', label: 'Cities Served' }
  ];

  const features = [
    'Direct farmer-to-customer connections',
    'No middlemen or hidden charges',
    'Fresh produce guarantee',
    'Secure payment options',
    'Fast delivery service',
    'Quality certification'
  ];

  return (
    <div className="min-h-screen bg-natural-bg">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1920&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-hero-pattern"></div>
        </div>

        <div className="natural-container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Leaf className="w-4 h-4 text-sage" />
              <span className="text-white text-sm font-medium">About FarmDirect</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 font-display">
              Revolutionizing Agriculture
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Connecting farmers directly with customers across India, eliminating middlemen and ensuring fair prices for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="natural-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-sage px-4 py-2 rounded-full mb-6">
                <Target className="w-4 h-4 text-forest" />
                <span className="text-forest text-sm font-medium">Our Mission</span>
              </div>
              <h2 className="text-4xl font-bold text-text-primary mb-6 font-display">
                Empowering Farmers, Nourishing Communities
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed mb-6">
                FarmDirect was born from a simple yet powerful vision: to create a direct bridge between Indian farmers and consumers. We believe that farmers deserve fair compensation for their hard work, and customers deserve access to fresh, quality produce.
              </p>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                By eliminating intermediaries, we ensure better prices for farmers, fresher products for customers, and a more sustainable agricultural ecosystem for India.
              </p>
              <Link to="/marketplace" className="btn-primary inline-flex items-center space-x-2">
                <span>Explore Marketplace</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1593113598332-cd38da1ff4a0?w=800&q=80"
                alt="Indian Farmer"
                className="rounded-2xl shadow-natural-lg w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-sage-light">
        <div className="natural-container">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle mx-auto">
              The principles that guide everything we do at FarmDirect
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card p-8 text-center hover:border-2 hover:border-leaf transition-all duration-300">
                <div className="w-16 h-16 bg-sage rounded-2xl flex items-center justify-center text-forest mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{value.title}</h3>
                <p className="text-text-secondary leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="natural-container">
          <div className="card p-12 md:p-16 bg-gradient-green-bg">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
                Our Impact So Far
              </h2>
              <p className="text-xl text-white/90">
                Together, we're making a difference
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {achievement.number}
                  </div>
                  <div className="text-white/80">{achievement.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-sage-light">
        <div className="natural-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80"
                alt="Fresh Vegetables"
                className="rounded-2xl shadow-natural-lg w-full h-[500px] object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full mb-6">
                <CheckCircle className="w-4 h-4 text-forest" />
                <span className="text-forest text-sm font-medium">Why Choose Us</span>
              </div>
              <h2 className="text-4xl font-bold text-text-primary mb-6 font-display">
                What Makes Us Different
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                We're not just another e-commerce platform. FarmDirect is a movement to transform Indian agriculture.
              </p>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-leaf rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-text-primary font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="natural-container">
          <div className="card p-12 md:p-16 text-center bg-gradient-green-bg">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display">
              Ready to Join Our Community?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Whether you're a farmer looking to reach more customers or a customer seeking fresh produce, we're here for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/register?role=farmer" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-forest font-semibold rounded-xl hover:bg-sage-soft transition-all duration-300 shadow-natural-lg"
              >
                Join as Farmer
              </Link>
              <Link 
                to="/register" 
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
              >
                Start Shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
