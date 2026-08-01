'use client';

import { useState } from 'react';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { FilterCategory } from '@/types';
import dynamic from 'next/dynamic';

const MapExplorer = dynamic(() => import('@/components/work/MapExplorer'), { ssr: false });

export default function WorkPage() {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [view, setView] = useState<'grid' | 'map'>('grid');

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const categories: FilterCategory[] = ['All', 'Residential', 'Commercial', 'Institutional', 'Urban'];

  return (
    <div className="pt-16 sm:pt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-10 sm:pt-12 pb-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="uppercase tracking-[4px] text-xs text-[#737373]">Portfolio</div>
            <div className="font-serif text-4xl sm:text-5xl md:text-7xl tracking-[-2px] sm:tracking-[-2.5px] md:tracking-[-3.5px]">Work</div>
          </div>

          {/* View Switcher */}
          <div className="flex items-center border border-[#262626] text-sm tracking-widest">
            <button 
              onClick={() => setView('grid')}
              className={`px-6 py-2.5 transition-colors ${view === 'grid' ? 'bg-[#F4F4F3] text-[#0A0A0A]' : ''}`}
            >
              GRID
            </button>
            <button 
              onClick={() => setView('map')}
              className={`px-6 py-2.5 transition-colors ${view === 'map' ? 'bg-[#F4F4F3] text-[#0A0A0A]' : ''}`}
            >
              MAP
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mt-8 sm:mt-10 mb-6 sm:mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-1.5 text-xs tracking-widest border transition-all ${
                filter === cat 
                  ? 'bg-[#F4F4F3] text-[#0A0A0A] border-[#F4F4F3]' 
                  : 'border-[#262626] hover:border-[#737373]'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Content View */}
      {view === 'grid' ? (
        <div className="max-w-7xl mx-auto px-6 sm:px-8 pb-16 sm:pb-24 grid md:grid-cols-2 gap-8">
          {filteredProjects.map(project => (
            <Link href={`/work/${project.slug}`} key={project.id} className="group block project-card">
              <div className="relative overflow-hidden aspect-[16/10] bg-[#121212]">
                <img 
                  src={project.images.main} 
                  alt={project.title} 
                  className="object-cover w-full h-full image-zoom" 
                />
              </div>
              <div className="mt-6 flex justify-between items-end border-b border-[#262626] pb-5">
                <div>
                  <div className="font-serif text-2xl sm:text-[30px] md:text-[38px] tracking-[-1.5px] leading-none">{project.title}</div>
                  <div className="text-sm text-[#737373] mt-2">{project.location} — {project.year}</div>
                </div>
                <div className="text-xs text-[#737373] tracking-[3px]">{project.category}</div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-6 sm:px-8 pb-16 sm:pb-24">
          <MapExplorer />
        </div>
      )}
    </div>
  );
}
