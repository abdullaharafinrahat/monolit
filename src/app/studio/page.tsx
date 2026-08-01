import { studioMembers, awards, press } from '@/data/studio';
import Image from 'next/image';

export default function StudioPage() {
  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero */}
      <div className="relative h-[45vh] sm:h-[60vh] md:h-[72vh] bg-[#0A0A0A] flex items-center justify-center overflow-hidden">
        <img 
          src="/images/projects/studio-space.jpg" 
          alt="Studio" 
          className="absolute inset-0 w-full h-full object-cover opacity-75" 
        />
        <div className="relative z-10 text-center px-6 sm:px-8">
          <div className="font-serif text-4xl sm:text-5xl md:text-7xl tracking-[-2px] sm:tracking-[-2.5px] md:tracking-[-3px]">The Studio</div>
          <div className="mt-4 text-[#737373] tracking-[2.5px] text-xs sm:text-sm">ZURICH — NEW YORK</div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 section-padding">
        {/* Leadership */}
        <div>
          <div className="uppercase tracking-[3px] text-xs text-[#737373]">Leadership</div>
          <div className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-[-2px] sm:tracking-[-2.5px] mt-2 mb-12 sm:mb-16">Partners</div>
          
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
            {studioMembers.map((member, idx) => (
              <div key={idx}>
                <div className="aspect-[4/3] overflow-hidden bg-[#121212]">
                  <img src={member.image} alt={member.name} className="object-cover w-full h-full grayscale-[0.3]" />
                </div>
                <div className="mt-6 sm:mt-8">
                  <div className="font-serif text-2xl sm:text-3xl md:text-4xl tracking-tight">{member.name}</div>
                  <div className="text-[#737373] tracking-widest text-xs sm:text-sm mt-1">{member.role}</div>
                  <div className="mt-5 text-base sm:text-lg leading-relaxed max-w-md">{member.bio}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Principles */}
        <div className="mt-20 sm:mt-24 border-t border-[#262626] pt-12 sm:pt-16">
          <div className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-[-1.5px] sm:tracking-[-2px] mb-10 sm:mb-14">Design Principles</div>
          <div className="grid md:grid-cols-3 gap-x-8 gap-y-10 text-base sm:text-lg">
            {[
              { num: '01', title: 'Structural Rationalism', desc: 'Every decision begins with clear structural logic.' },
              { num: '02', title: 'Tactile Materiality', desc: 'Materials chosen for their honest expression and aging.' },
              { num: '03', title: 'Temporal Endurance', desc: 'Architecture that remains relevant across generations.' },
            ].map((p, i) => (
              <div key={i}>
                <div className="font-mono text-xs tracking-[3px] text-[#737373]">{p.num}</div>
                <div className="font-serif text-xl sm:text-2xl md:text-3xl tracking-tight mt-2">{p.title}</div>
                <div className="mt-3 text-[#F4F4F3]">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Press */}
        <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-[#262626]">
          <div className="uppercase tracking-[3px] text-xs text-[#737373] mb-8">In the Press</div>
          <div className="divide-y divide-[#262626]">
            {press.map((item, idx) => (
              <div key={idx} className="py-5 flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs sm:text-sm">
                <div className="font-serif text-lg sm:text-xl tracking-tight">{item.headline}</div>
                <div className="text-right text-[#737373] mt-1 sm:mt-0">
                  {item.publication} — {item.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
