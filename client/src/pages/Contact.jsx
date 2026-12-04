import { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Leaf } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would send to backend
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      details: ['+91 80088 01493'],
      subtext: 'Mon-Sat, 9AM-6PM',
      href: 'tel:+918008801493'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      details: ['sanepraneethkumarreddy@gmail.com'],
      subtext: 'We reply within 24 hours',
      href: 'mailto:sanepraneethkumarreddy@gmail.com'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Office',
      details: ['Agriculture Hub', 'Ananthapur, Andhra Pradesh 515001'],
      subtext: 'Visit us during business hours',
      href: null
    }
  ];

  const faqs = [
    {
      question: 'How do I register as a farmer?',
      answer: 'Click on "Join as Farmer" and fill out the registration form. Our team will verify your details within 24-48 hours.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit/debit cards, UPI, net banking, and cash on delivery for eligible orders.'
    },
    {
      question: 'How is delivery handled?',
      answer: 'You can choose between home delivery or farm pickup. Delivery charges vary based on distance and order value.'
    },
    {
      question: 'Are the products organic?',
      answer: 'We clearly mark organic products. Many of our farmers follow organic farming practices and have certifications.'
    }
  ];

  return (
    <div className="min-h-screen bg-natural-bg">
      {/* Hero Section */}
      <section className="gradient-green-bg py-20">
        <div className="natural-container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <MessageCircle className="w-4 h-4 text-sage" />
              <span className="text-white text-sm font-medium">Get In Touch</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 font-display">
              We're Here to Help
            </h1>
            <p className="text-xl text-white/90">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="natural-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 -mt-32 mb-20">
            {contactInfo.map((info, index) => (
              <div key={index} className="card p-8 text-center shadow-natural-lg">
                <div className="w-16 h-16 bg-sage rounded-2xl flex items-center justify-center text-forest mx-auto mb-6">
                  {info.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-4">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  info.href ? (
                    <a
                      key={idx}
                      href={info.href}
                      className="block text-forest font-semibold mb-1 hover:text-leaf transition-colors break-all"
                    >
                      {detail}
                    </a>
                  ) : (
                    <p key={idx} className="text-text-primary font-medium mb-1">{detail}</p>
                  )
                ))}
                <p className="text-sm text-text-muted mt-3">{info.subtext}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <div className="inline-flex items-center space-x-2 bg-sage px-4 py-2 rounded-full mb-6">
                <Send className="w-4 h-4 text-forest" />
                <span className="text-forest text-sm font-medium">Send Message</span>
              </div>
              <h2 className="text-3xl font-bold text-text-primary mb-6 font-display">
                Send Us a Message
              </h2>
              <p className="text-text-secondary mb-8 leading-relaxed">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <p className="text-sm text-green-800 font-medium">
                    Thank you! Your message has been sent successfully. We'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-text-primary mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-text-primary mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-primary mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-primary mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="How can we help you?"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-primary mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    className="input-field resize-none"
                    placeholder="Tell us more about your inquiry..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>

            {/* FAQ Section */}
            <div>
              <div className="inline-flex items-center space-x-2 bg-sage px-4 py-2 rounded-full mb-6">
                <MessageCircle className="w-4 h-4 text-forest" />
                <span className="text-forest text-sm font-medium">FAQ</span>
              </div>
              <h2 className="text-3xl font-bold text-text-primary mb-6 font-display">
                Frequently Asked Questions
              </h2>
              <p className="text-text-secondary mb-8 leading-relaxed">
                Quick answers to common questions. Can't find what you're looking for? Send us a message.
              </p>

              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="card p-6">
                    <h3 className="text-lg font-bold text-text-primary mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>

              {/* Business Hours */}
              <div className="card p-6 mt-8 bg-sage-soft border-2 border-leaf/20">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-leaf rounded-xl flex items-center justify-center text-white flex-shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-text-primary mb-2">
                      Business Hours
                    </h3>
                    <div className="space-y-1 text-text-secondary text-sm">
                      <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p>Saturday: 10:00 AM - 4:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-20 bg-sage-light">
        <div className="natural-container">
          <div className="card overflow-hidden">
            <div className="h-96 bg-gradient-green-bg flex items-center justify-center">
              <div className="text-center text-white">
                <MapPin className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-xl font-semibold mb-2">Visit Our Office</p>
                <p className="text-white/80">Agriculture Hub, Ananthapur, Andhra Pradesh</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
