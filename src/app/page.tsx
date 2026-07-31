import Link from 'next/link';
import { projects } from '@/data/projects';
import { awards } from '@/data/studio';

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <div className="relative h-[100dvh] flex items-center justify-center bg-[#0A0A0A]">
        <div className="absolute inset-0">
          <video 
            src="/images/projects/hero.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="object-cover w-full h-full opacity-90" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-5xl px-8 text-center">
          <div className="font-serif text-[72px] md:text-[92px] leading-[0.9] tracking-[-4.5px] text-[#F4F4F3]">
            Architecture of<br />Quiet Permanence
          </div>
          <div className="mt-8 text-[#737373] tracking-[3px] text-sm uppercase">Founded in Zurich &amp; New York</div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="text-xs tracking-[3px] text-[#737373] mb-2">SCROLL TO BEGIN</div>
          <div className="w-px h-12 bg-[#262626]" />
        </div>
      </div>

      {/* Featured Projects */}
      <div className="max-w-7xl mx-auto px-8 section-padding">
        <div className="flex justify-between items-end mb-10">
          <div>
            <div className="uppercase tracking-[3px] text-xs text-[#737373]">Selected Works</div>
            <div className="font-serif text-6xl tracking-[-2px]">Featured Projects</div>
          </div>
          <Link href="/work" className="hidden md:block text-sm tracking-[2px] hover:underline">View All Work →</Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((project) => (
            <Link href={`/work/${project.slug}`} key={project.id} className="group project-card">
              <div className="relative overflow-hidden aspect-[4/3] bg-[#121212]">
                <img 
                  src={project.images.main} 
                  alt={project.title} 
                  className="object-cover w-full h-full image-zoom" 
                />
              </div>
              <div className="pt-6 flex justify-between border-b border-[#262626] pb-5">
                <div>
                  <div className="font-serif text-3xl tracking-[-1px]">{project.title}</div>
                  <div className="text-[#737373] text-sm mt-1">{project.location} — {project.year}</div>
                </div>
                <div className="text-xs text-[#737373] tracking-widest self-end">{project.category}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Philosophy */}
      <div className="max-w-3xl mx-auto px-8 text-center py-24 border-y border-[#262626]">
        <div className="font-serif text-5xl leading-tight tracking-[-1.5px]">
          We construct spaces that mediate between human presence and landscape context.<br />Every project is an exercise in material restraint.
        </div>
      </div>

      {/* Awards */}
      <div className="max-w-7xl mx-auto px-8 py-24">
        <div className="uppercase tracking-[3px] text-xs text-[#737373] mb-8">Recognition</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border border-[#262626]">
          {awards.map((award, index) => (
            <div key={index} className="p-8 border-r border-[#262626] last:border-r-0">
              <div className="font-serif text-2xl tracking-tight">{award.publication}</div>
              <div className="text-[#737373] mt-3 text-sm tracking-widest">{award.award} — {award.year}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
