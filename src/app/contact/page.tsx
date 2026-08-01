'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-16 sm:pt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-10 sm:pt-16 grid md:grid-cols-2 gap-x-16">
        {/* Offices */}
        <div>
          <div className="font-serif text-4xl sm:text-5xl md:text-7xl tracking-[-2px] sm:tracking-[-2.5px] md:tracking-[-3px]">Contact</div>
          
          <div className="mt-10 sm:mt-14 space-y-10 sm:space-y-14 text-sm">
            {/* Zurich */}
            <div>
              <div className="uppercase text-xs tracking-[3px] text-[#737373]">Zurich</div>
              <div className="mt-3 font-serif text-xl sm:text-2xl md:text-3xl tracking-tight">Seefeldstrasse 45<br />8008 Zurich</div>
              <div className="mt-4 text-[#737373]">+41 44 388 55 00<br />zurich@studiomonolith.com</div>
            </div>

            {/* New York */}
            <div>
              <div className="uppercase text-xs tracking-[3px] text-[#737373]">New York</div>
              <div className="mt-3 font-serif text-xl sm:text-2xl md:text-3xl tracking-tight">180 Varick Street<br />New York, NY 10014</div>
              <div className="mt-4 text-[#737373]">+1 212 219 8800<br />newyork@studiomonolith.com</div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="mt-12 md:mt-0">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Full Name" required className="bg-transparent border border-[#262626] p-4 text-sm placeholder:text-[#737373] focus:outline-none" />
                <input type="email" placeholder="Email Address" required className="bg-transparent border border-[#262626] p-4 text-sm placeholder:text-[#737373] focus:outline-none" />
              </div>

              <select required className="bg-transparent border border-[#262626] p-4 text-sm w-full text-[#737373]">
                <option value="">Project Type</option>
                <option>Private Residence</option>
                <option>Cultural / Institutional</option>
                <option>Commercial / Masterplan</option>
              </select>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <select required className="bg-transparent border border-[#262626] p-4 text-sm w-full text-[#737373]">
                  <option value="">Budget Range</option>
                  <option>$2M — $5M</option>
                  <option>$5M — $12M</option>
                  <option>$12M+</option>
                </select>
                <input type="text" placeholder="Timeline" className="bg-transparent border border-[#262626] p-4 text-sm placeholder:text-[#737373] focus:outline-none" />
              </div>

              <textarea placeholder="Brief description of the project" rows={6} className="bg-transparent border border-[#262626] p-4 text-sm w-full placeholder:text-[#737373] focus:outline-none" />

              <button 
                type="submit" 
                className="mt-4 w-full bg-[#F4F4F3] text-[#0A0A0A] py-4 text-xs tracking-[3px] font-medium hover:bg-white transition-colors"
              >
                SUBMIT INQUIRY
              </button>
            </form>
          ) : (
            <div className="border border-[#262626] p-10 sm:p-12 text-center">
              <div className="font-serif text-3xl sm:text-4xl tracking-tight">Thank you.</div>
              <p className="mt-3 text-[#737373]">Your inquiry has been received. We will respond within 48 hours.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
