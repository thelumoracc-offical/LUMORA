import { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../animations/registerGsap';
import { HiOutlineMail, HiOutlinePhone, HiOutlineClock } from 'react-icons/hi';
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_DISPLAY, SOCIAL_LINKS } from '../data/contactInfo';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import ScrollReveal from '../components/ScrollReveal';
import RevealText from '../components/Animation/RevealText';
import ContactBackground from '../components/Animation/ContactBackground';
import { EASE } from '../animations/easing';

import { submitContactMessage } from '../services/api';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const formRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      await submitContactMessage(form);
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setError(err.message || 'Could not send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  useGSAP(
    () => {
      if (!formRef.current) return;

      const fields = formRef.current.querySelectorAll('input, textarea');
      fields.forEach((field) => {
        const onFocus = () => {
          gsap.to(field, {
            borderColor: 'rgba(212, 180, 131, 0.5)',
            boxShadow: '0 4px 20px rgba(212, 180, 131, 0.12)',
            y: -2,
            duration: 0.5,
            ease: EASE.luxury,
          });
        };
        const onBlur = () => {
          gsap.to(field, {
            borderColor: '',
            boxShadow: 'none',
            y: 0,
            duration: 0.5,
            ease: EASE.luxury,
          });
        };
        field.addEventListener('focus', onFocus);
        field.addEventListener('blur', onBlur);
      });
    },
    { scope: formRef, dependencies: [sent] }
  );

  const inputClass = 'input-field will-change-transform';

  return (
    <div className="pt-28 pb-20 relative overflow-hidden" data-nav-bg-gradient="#14100D,#1C1612,#14100D">
      <ContactBackground />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <ScrollReveal className="text-center mb-16">
          <span className="label-dark">Contact</span>
          <h1 className="heading-lg mt-4">
            <RevealText type="words">Get In Touch</RevealText>
          </h1>
          <p className="text-body-dark mt-4 max-w-xl mx-auto">
            We would love to hear from you. Whether you have a question about our products or need design advice, our team is here to help.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12">
          <ScrollReveal direction="left">
            <div className="card-dark p-8 md:p-10">
              {sent ? (
                <div className="text-center py-12 animate-[fadeIn_0.6s_ease]">
                  <p className="font-serif text-xl text-lumora-gold">Message sent successfully!</p>
                  <p className="text-body-dark text-sm mt-2">We will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  <input name="name" placeholder="Your Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} data-cursor="interactive" />
                  <input name="email" type="email" placeholder="Email Address" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} data-cursor="interactive" />
                  <input name="subject" placeholder="Subject" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={inputClass} data-cursor="interactive" />
                  <textarea name="message" placeholder="Your Message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-none`} data-cursor="interactive" />
                  {error && <p className="text-red-400 text-sm">{error}</p>}
                  <button type="submit" disabled={sending} className="btn-primary w-full magnetic-btn disabled:opacity-50" data-cursor="interactive">
                    {sending ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="space-y-6">
            <div className="card-dark p-8 space-y-6">
              {[
                {
                  icon: HiOutlineMail,
                  label: 'Email',
                  value: CONTACT_EMAIL,
                  href: `mailto:${CONTACT_EMAIL}`,
                },
                {
                  icon: HiOutlinePhone,
                  label: 'Phone',
                  value: CONTACT_PHONE_DISPLAY,
                  href: `tel:${CONTACT_PHONE}`,
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl border border-lumora-cream/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-lumora-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-lumora-cream">{item.label}</p>
                    <a
                      href={item.href}
                      className="text-sm text-lumora-muted mt-0.5 hover:text-lumora-gold transition-colors"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-lumora-cream/10">
                <p className="text-sm font-medium text-lumora-cream mb-3">Follow Us</p>
                <div className="flex gap-3">
                  {SOCIAL_LINKS.map(({ label, href }) => {
                    const Icon = label === 'Instagram' ? FaInstagram : FaFacebookF;
                    return (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full border border-lumora-cream/15 flex items-center justify-center text-lumora-muted hover:border-lumora-gold/40 hover:text-lumora-gold transition-all magnetic-btn"
                      aria-label={label}
                      data-cursor="interactive"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="card-dark p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl border border-lumora-cream/10 flex items-center justify-center flex-shrink-0">
                  <HiOutlineClock className="w-5 h-5 text-lumora-gold" />
                </div>
                <div>
                  <p className="text-sm font-medium text-lumora-cream">Customer Support</p>
                  <p className="text-sm text-lumora-muted mt-0.5">Monday – Saturday, 10:00 AM – 6:00 PM (PKT)</p>
                  <p className="text-xs text-lumora-muted/70 mt-2">We operate online only — reach us by email or phone for orders and enquiries.</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

export default Contact;
