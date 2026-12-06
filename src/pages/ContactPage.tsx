import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, Clock, Send, CheckCircle2, Navigation } from 'lucide-react';
import { BoutiqueSettings } from '../types';
import { StorageService } from '../services/storage';
import { Reveal, StaggerItem } from '../components/Reveal';

interface ContactPageProps {
  settings: BoutiqueSettings;
}

export const ContactPage: React.FC<ContactPageProps> = ({ settings }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setErrorMessage('Please complete all required fields.');
      return;
    }

    if (!email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      StorageService.addEnquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || 'Not provided',
        subject: subject.trim() || 'General Inquiry',
        message: message.trim(),
      });
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    }, 300);
  };

  const getDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=Oxford+Street+Osu+Accra+Ghana`;

  return (
    <div className="bg-white text-[#111111] pb-16">
      {/* Orange Banner Header */}
      <section className="bg-[#FF7900] text-white py-12 sm:py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal immediate duration={0.26} yOffset={12}>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-white/90 block mb-2">
              Get in Touch
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-[0.1em]">
              Contact &amp; Location
            </h1>
          </Reveal>
          <Reveal immediate delay={0.05} duration={0.28} yOffset={12}>
            <p className="text-xs sm:text-sm text-white/90 mt-2 max-w-xl mx-auto leading-relaxed">
              Reach out for orders, styling questions, or visit our boutique in Accra, Ghana.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 space-y-12">
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <StaggerItem index={0} staggerStep={0.035} immediate>
            <div className="h-full bg-[#F5F5F5] p-5 rounded-xs border border-stone-200 shadow-xs hover:border-[#FF7900] hover:-translate-y-1 active:-translate-y-0.5 transition-[transform,border-color] duration-250 ease-out">
              <Phone className="w-5 h-5 text-[#FF7900] mb-2" />
              <h3 className="font-sans font-semibold text-sm text-[#111111]">Call Us</h3>
              <p className="text-xs text-[#777777] mt-0.5">Phone enquiries</p>
              <a href={`tel:${settings.phone}`} className="mt-2 block text-xs font-bold text-[#FF7900] hover:underline transition-colors duration-200">
                {settings.phone}
              </a>
            </div>
          </StaggerItem>

          <StaggerItem index={1} staggerStep={0.035} immediate>
            <div className="h-full bg-[#F5F5F5] p-5 rounded-xs border border-stone-200 shadow-xs hover:border-[#FF7900] hover:-translate-y-1 active:-translate-y-0.5 transition-[transform,border-color] duration-250 ease-out">
              <MessageCircle className="w-5 h-5 text-[#FF7900] mb-2 fill-current" />
              <h3 className="font-sans font-semibold text-sm text-[#111111]">WhatsApp Order</h3>
              <p className="text-xs text-[#777777] mt-0.5">Instant chat &amp; order</p>
              <a
                href={`https://wa.me/${settings.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-xs font-bold text-[#FF7900] hover:underline transition-colors duration-200"
              >
                Start Chat &rarr;
              </a>
            </div>
          </StaggerItem>

          <StaggerItem index={2} staggerStep={0.035} immediate>
            <div className="h-full bg-[#F5F5F5] p-5 rounded-xs border border-stone-200 shadow-xs hover:border-[#FF7900] hover:-translate-y-1 active:-translate-y-0.5 transition-[transform,border-color] duration-250 ease-out">
              <Mail className="w-5 h-5 text-[#FF7900] mb-2" />
              <h3 className="font-sans font-semibold text-sm text-[#111111]">Email Us</h3>
              <p className="text-xs text-[#777777] mt-0.5">Support &amp; enquiries</p>
              <a href={`mailto:${settings.email}`} className="mt-2 block text-xs font-bold text-[#FF7900] hover:underline truncate transition-colors duration-200">
                {settings.email}
              </a>
            </div>
          </StaggerItem>

          <StaggerItem index={3} staggerStep={0.035} immediate>
            <div className="h-full bg-[#F5F5F5] p-5 rounded-xs border border-stone-200 shadow-xs hover:border-[#FF7900] hover:-translate-y-1 active:-translate-y-0.5 transition-[transform,border-color] duration-250 ease-out">
              <Clock className="w-5 h-5 text-[#FF7900] mb-2" />
              <h3 className="font-sans font-semibold text-sm text-[#111111]">Working Hours</h3>
              <p className="text-xs text-[#777777] mt-0.5 leading-relaxed">{settings.openingHours}</p>
            </div>
          </StaggerItem>
        </div>

        {/* Split: Form & Google Maps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Contact Form */}
          <Reveal delay={0.04} duration={0.28} className="bg-white p-6 sm:p-8 border border-stone-200 rounded-xs">
            <h2 className="font-heading text-xl font-bold text-[#111111] mb-1 uppercase tracking-[0.06em]">
              Send an Enquiry
            </h2>
            <p className="text-xs text-[#777777] mb-6">
              Leave your details below and our boutique assistant will respond promptly.
            </p>

            {isSubmitted ? (
              <div className="p-6 bg-[#F5F5F5] border border-stone-200 rounded-xs text-center space-y-3 animate-modal-enter">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h3 className="font-sans font-bold text-sm text-[#111111]">Message Sent Successfully</h3>
                <p className="text-xs text-[#777777]">
                  Thank you! Your message has been received by Florecent Boutique.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-2 text-xs font-semibold text-[#FF7900] uppercase hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <p className="p-2.5 bg-rose-50 text-rose-600 text-xs rounded-xs">
                    {errorMessage}
                  </p>
                )}

                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-700 mb-1">
                    Your Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Akua Mensah"
                    className="w-full text-xs p-2.5 bg-[#F5F5F5] border border-stone-200 rounded-xs focus:bg-white focus:outline-none focus:border-[#FF7900] transition-colors duration-200"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-700 mb-1">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. akua.mensah@gmail.com"
                      className="w-full text-xs p-2.5 bg-[#F5F5F5] border border-stone-200 rounded-xs focus:bg-white focus:outline-none focus:border-[#FF7900] transition-colors duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +233 54 924 7650"
                      className="w-full text-xs p-2.5 bg-[#F5F5F5] border border-stone-200 rounded-xs focus:bg-white focus:outline-none focus:border-[#FF7900] transition-colors duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Inquiry on Women's Dresses or Delivery to Kumasi"
                    className="w-full text-xs p-2.5 bg-[#F5F5F5] border border-stone-200 rounded-xs focus:bg-white focus:outline-none focus:border-[#FF7900] transition-colors duration-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-700 mb-1">
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we assist you?"
                    className="w-full text-xs p-2.5 bg-[#F5F5F5] border border-stone-200 rounded-xs focus:bg-white focus:outline-none focus:border-[#FF7900] resize-none transition-colors duration-200"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#111111] hover:bg-black text-white text-xs font-semibold uppercase tracking-[0.12em] py-3 px-6 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Sending...' : 'SUBMIT ENQUIRY'}</span>
                </button>
              </form>
            )}
          </Reveal>

          {/* Google Maps & Directions */}
          <Reveal delay={0.06} duration={0.28} className="bg-[#F5F5F5] border border-stone-200 rounded-xs overflow-hidden">
            <div className="aspect-[4/3] w-full bg-stone-200">
              <iframe
                title="Florecent Boutique Location Accra"
                src="https://maps.google.com/maps?q=Oxford+Street+Osu+Accra+Ghana&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-sans font-bold text-sm text-[#111111]">
                    Florecent Boutique Accra
                  </h3>
                  <p className="text-xs text-[#777777] mt-0.5">
                    {settings.address}, {settings.city}, {settings.country}
                  </p>
                </div>
                <a
                  href={getDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#FF7900] hover:bg-[#E66D00] text-white text-xs font-semibold uppercase px-4 py-2 rounded-xs flex items-center gap-1.5 shrink-0 transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                >
                  <Navigation className="w-3 h-3" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};
