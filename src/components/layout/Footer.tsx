import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#262626] pt-14 sm:pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid md:grid-cols-4 gap-y-12 text-sm">
        {/* Zurich */}
        <div>
          <div className="uppercase tracking-[2px] text-[#737373] mb-3">Zurich</div>
          <div className="text-[#F4F4F3] leading-relaxed">
            Seefeldstrasse 45<br />
            8008 Zurich, Switzerland<br />
            +41 44 388 55 00
          </div>
        </div>

        {/* New York */}
        <div>
          <div className="uppercase tracking-[2px] text-[#737373] mb-3">New York</div>
          <div className="text-[#F4F4F3] leading-relaxed">
            180 Varick Street<br />
            New York, NY 10014<br />
            +1 212 219 8800
          </div>
        </div>

        {/* Connect */}
        <div>
          <div className="uppercase tracking-[2px] text-[#737373] mb-3">Connect</div>
          <div className="space-y-1 text-[#F4F4F3]">
            <div>Instagram</div>
            <div>Architonic</div>
            <div>LinkedIn</div>
          </div>
        </div>

        {/* Legal */}
        <div className="md:text-right text-[#737373]">
          © {new Date().getFullYear()} Studio Monolith<br />
          All rights reserved.
        </div>
      </div>
    </footer>
  );
}
