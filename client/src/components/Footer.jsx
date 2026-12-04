import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="gradient-green-bg text-white">
      <div className="natural-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <div className="mb-6">
              <Logo size="md" light />
            </div>
            <p className="text-white/75 leading-relaxed mb-6 text-sm">
              Connecting farmers directly with customers across India. Fresh agricultural products, fair prices, and sustainable farming.
            </p>
            <div className="flex space-x-3">
              {[
                { icon: <Facebook className="w-4 h-4" />, label: 'Facebook', href: '#' },
                { icon: <Twitter className="w-4 h-4" />, label: 'Twitter', href: '#' },
                { icon: <Instagram className="w-4 h-4" />, label: 'Instagram', href: '#' },
                { icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn', href: '#' },
              ].map(s => (
                <a key={s.label} href={s.href}
                  className="w-9 h-9 bg-white/10 hover:bg-white/25 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 font-display">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { to: '/',           label: 'Home' },
                { to: '/marketplace', label: 'Marketplace' },
                { to: '/about',      label: 'About Us' },
                { to: '/contact',    label: 'Contact' },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to}
                    className="text-white/75 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 text-sm"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Started */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 font-display">Get Started</h3>
            <ul className="space-y-3">
              {[
                { to: '/register?role=farmer',   label: 'Join as Farmer' },
                { to: '/register?role=customer', label: 'Shop Fresh Produce' },
                { to: '/register?role=retailer', label: 'Bulk Ordering' },
                { to: '/login',                  label: 'Login' },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to}
                    className="text-white/75 hover:text-white hover:translate-x-1 inline-block transition-all duration-200 text-sm"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 font-display">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-white/75 text-sm leading-relaxed">
                  Agriculture Hub,<br />Ananthapur, Andhra Pradesh 515001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <a href="tel:+918008801493"
                  className="text-white/75 hover:text-white transition-colors text-sm font-medium"
                >
                  +91 80088 01493
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <a href="mailto:sanepraneethkumarreddy@gmail.com"
                  className="text-white/75 hover:text-white transition-colors text-sm font-medium break-all"
                >
                  sanepraneethkumarreddy@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/55 text-sm">
            &copy; {new Date().getFullYear()} FarmDirect. All rights reserved.
          </p>
          <p className="text-white/55 text-sm flex items-center gap-2">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-400 fill-current animate-pulse" />
            <span>for Indian Farmers</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
