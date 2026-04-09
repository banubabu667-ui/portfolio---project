import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import './contact.css'
const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', e.target, 'YOUR_PUBLIC_KEY')
      .then((result) => {
        setStatus('Message sent! 🎉');
        setFormData({ name: '', email: '', message: '' });
      }, (error) => {
        setStatus('Oops, try again.');
        console.error(error);
      }).finally(() => setLoading(false));
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="contact-section py-24 bg-gradient-to-br from-purple-500 to-indigo-600 text-white"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          <i className="fas fa-envelope mr-4 text-yellow-400"></i>
          Get In Touch
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <motion.div
              whileHover={{ x: 20, scale: 1.05 }}
              className="info-item flex items-center gap-6 p-6 bg-white/10 backdrop-blur-md rounded-2xl cursor-pointer transition-all"
            >
              <i className="fas fa-map-marker-alt text-3xl text-yellow-400 w-12 h-12 flex items-center justify-center rounded-full bg-yellow-400/20"></i>
              <div>
                <h3 className="text-xl font-semibold mb-1">Location</h3>
                <p className="opacity-90">Trichy, Tamil Nadu, India</p>
              </div>
            </motion.div>

            <motion.div whileHover={{ x: 20, scale: 1.05 }} className="info-item flex items-center gap-6 p-6 bg-white/10 backdrop-blur-md rounded-2xl cursor-pointer transition-all">
              <i className="fas fa-phone text-3xl text-yellow-400 w-12 h-12 flex items-center justify-center rounded-full bg-yellow-400/20"></i>
              <div>
                <h3 className="text-xl font-semibold mb-1">Phone</h3>
                <p className="opacity-90">+91-XXXX-XXXXXX</p> {}
              </div>
            </motion.div>

            <motion.div whileHover={{ x: 20, scale: 1.05 }} className="info-item flex items-center gap-6 p-6 bg-white/10 backdrop-blur-md rounded-2xl cursor-pointer transition-all">
              <i className="fas fa-envelope text-3xl text-yellow-400 w-12 h-12 flex items-center justify-center rounded-full bg-yellow-400/20"></i>
              <div>
                <h3 className="text-xl font-semibold mb-1">Email</h3>
                <p className="opacity-90 hover:opacity-100 transition-opacity">banubabu667@gmail.com</p>
              </div>
            </motion.div>

            <motion.div whileHover={{ x: 20, scale: 1.05 }} className="info-item flex items-center gap-6 p-6 bg-white/10 backdrop-blur-md rounded-2xl cursor-pointer transition-all">
              <i className="fab fa-github text-3xl text-yellow-400 w-12 h-12 flex items-center justify-center rounded-full bg-yellow-400/20"></i>
              <div>
                <h3 className="text-xl font-semibold mb-1">GitHub</h3>
                <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="opacity-90 hover:opacity-100 transition-opacity font-medium">yourusername</a>
              </div>
            </motion.div>
          </motion.div>

          {}
          <motion.form
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="form-group relative">
              <i className="fas fa-user absolute left-5 top-1/2 -translate-y-1/2 text-xl text-yellow-400 z-10"></i>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full pl-14 pr-6 py-5 bg-white/90 rounded-2xl text-lg focus:outline-none focus:ring-4 focus:ring-yellow-400/50 focus:scale-105 transition-all shadow-xl"
                required
              />
            </div>

            <div className="form-group relative">
              <i className="fas fa-envelope absolute left-5 top-1/2 -translate-y-1/2 text-xl text-yellow-400 z-10"></i>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full pl-14 pr-6 py-5 bg-white/90 rounded-2xl text-lg focus:outline-none focus:ring-4 focus:ring-yellow-400/50 focus:scale-105 transition-all shadow-xl"
                required
              />
            </div>

            <div className="form-group relative">
              <i className="fas fa-comment-dots absolute left-5 top-4 text-xl text-yellow-400 z-10"></i>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows={5}
                className="w-full pl-14 pt-10 pr-6 py-3 bg-white/90 rounded-2xl text-lg focus:outline-none focus:ring-4 focus:ring-yellow-400/50 focus:scale-105 transition-all shadow-xl resize-vertical"
                required
              />
            </div>

            {status && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-lg font-semibold p-4 bg-white/20 rounded-xl">{status}</motion.p>}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-6 px-8 bg-gradient-to-r from-yellow-400 to-yellow-500 text-xl font-bold rounded-3xl shadow-2xl hover:shadow-yellow-500/25 transition-all flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Sending...
                </>
              ) : (
                <>
                  <i className="fas fa-paper-plane"></i>
                     <button>Send Message</button>
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .contact-section { padding: 4rem 1rem !important; }
          .container { max-width: 100% !important; }
        }
      `}</style>
    </motion.section>
  );
};

export default ContactSection;
