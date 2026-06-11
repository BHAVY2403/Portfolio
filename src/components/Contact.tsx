import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Phone, Send, MessageSquare, CheckCircle } from 'lucide-react';
import { triggerConfetti } from '../utils/confetti';
import emailjs from '@emailjs/browser';



const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);

    const templateParams = {
      from_name: formState.name,
      reply_to: formState.email,
      message: formState.message,
    };

    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      templateParams,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setIsSuccess(true);
        triggerConfetti();
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setIsSuccess(false), 5000);
      })
      .catch((err) => {
        console.error('FAILED TO SEND EMAIL:', err);
        alert('Failed to send message. Please try sending directly to b.dhariwal03@gmail.com');
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background blurs */}
      <div className="absolute bottom-[-10%] left-[20%] w-[350px] h-[350px] rounded-full bg-blue-600/10 glow-blur -z-10" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <p className="text-sm font-mono tracking-widest text-cyan-400 mb-2">// 05. Get in Touch</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Contact <span className="text-gradient-purple">Me</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded mt-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Info card & 3D object */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col gap-6 text-left">
              <h3 className="text-2xl font-bold text-white">Let's build something epic!</h3>
              <p className="text-slate-400 leading-relaxed">
                Whether you have a full-time position, a freelance project, or just want to chat about UI designs and 3D web technologies, drop me a message. I'll get back to you within 24 hours.
              </p>

              <div className="flex flex-col gap-5 mt-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Email Me At</p>
                    <a href="mailto:b.dhariwal03@gmail.com" className="text-sm md:text-base font-semibold text-slate-200 hover:text-cyan-400 transition-colors">
                      b.dhariwal03@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Call Me At</p>
                    <a href="tel:+919412421907" className="text-sm md:text-base font-semibold text-slate-200 hover:text-cyan-400 transition-colors">
                      +91 9412421907
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Location</p>
                    <p className="text-sm md:text-base font-semibold text-slate-200">
                      Delhi NCR, India
                    </p>
                  </div>
                </div>
              </div>
            </div>


          </motion.div>

          {/* Right Column: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl glass-card flex flex-col gap-6 text-left relative"
            >
              {/* Form header */}
              <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                <div className="text-cyan-400">
                  <MessageSquare size={22} />
                </div>
                <h4 className="text-lg font-bold text-white">Send a Message</h4>
              </div>

              {/* Input: Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="Enter your name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/45 border border-white/5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(6,182,212,0.25)] transition-all font-sans"
                />
              </div>

              {/* Input: Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="Enter your email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/45 border border-white/5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(6,182,212,0.25)] transition-all font-sans"
                />
              </div>

              {/* Input: Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/45 border border-white/5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(6,182,212,0.25)] transition-all font-sans resize-none"
                />
              </div>

              {/* Success Notification Alert */}
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="flex items-center gap-3 p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-sm font-mono"
                  >
                    <CheckCircle size={18} className="text-emerald-400 flex-shrink-0" />
                    <span>Thank you! Message sent. Confetti triggered! 🎉</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-800 text-black font-bold transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 cursor-pointer border border-cyan-400/30"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
