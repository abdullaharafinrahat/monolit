import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import Link from 'next/link';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-16 sm:pt-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-12 sm:pt-16 pb-6 sm:pb-8 border-b border-[#262626]">
        <Link href="/work" className="text-xs tracking-[3px] text-[#737373] hover:text-white">← BACK TO WORK</Link>
       
        <div className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-y-4">
          <div>
            <div className="font-serif text-3xl sm:text-4xl md:text-[72px] tracking-[-2px] sm:tracking-[-3px] md:tracking-[-4px] leading-none">{project.title}</div>
            <div className="text-[#737373] mt-3 text-base sm:text-xl">{project.location} — {project.year}</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-2xl sm:text-3xl md:text-4xl tracking-tighter">{project.scale}</div>
            <div className="text-xs tracking-[2px] text-[#737373]">{project.category}</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid md:grid-cols-12 gap-x-8 pt-10 sm:pt-12">
        {/* Specs Sidebar */}
        <div className="md:col-span-4 md:sticky md:top-24 self-start mb-16">
          <div className="uppercase tracking-[3px] text-xs text-[#737373] mb-4">PROJECT SPECIFICATIONS</div>
        
          <div className="space-y-8 text-sm">
            <div>
              <div className="text-[#737373]">Client</div>
              <div>{project.client}</div>
            </div>
            <div>
              <div className="text-[#737373]">Program</div>
              <div>{project.program}</div>
            </div>
            <div>
              <div className="text-[#737373]">Structural Engineer</div>
              <div>{project.engineer}</div>
            </div>
            <div>
              <div className="text-[#737373]">Climate Strategy</div>
              <div>{project.climate}</div>
            </div>
            <div>
              <div className="text-[#737373]">Awards</div>
              <div>{project.awards.join(', ')}</div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:col-span-8">
          <div className="max-w-2xl">
            <div className="font-serif text-xl sm:text-2xl md:text-4xl tracking-tight leading-tight mb-8 sm:mb-10">
              {project.description}
            </div>
            <div className="text-[#F4F4F3] text-base sm:text-lg leading-relaxed tracking-[-0.2px]">
              {project.narrative}
            </div>
          </div>

          {/* Gallery */}
          <div className="mt-12 sm:mt-16 space-y-4">
            {project.images.gallery.map((img, index) => (
              <div key={index} className="overflow-hidden">
                <img 
                  src={img} 
                  alt={`${project.title} — View ${index + 1}`} 
                  className="w-full" 
                />
              </div>
            ))}
          </div>

          <div className="h-20" />
        </div>
      </div>
    </div>
  );
}
