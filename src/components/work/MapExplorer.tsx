'use client';

import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { projects } from '@/data/projects';
import Link from 'next/link';

// Fix default marker icons for Leaflet
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function MapExplorer() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="relative h-[620px] w-full bg-[#0A0A0A] rounded-none overflow-hidden border border-[#262626]">
      <MapContainer
        center={[47.05, 8.3]}
        zoom={6}
        className="h-full w-full"
        style={{ background: '#0A0A0A' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution=""
        />
        
        {projects.map((project) => (
          <Marker 
            key={project.id} 
            position={project.coordinates}
            eventHandlers={{
              click: () => setSelected(project.id)
            }}
          >
            <Popup>
              <div className="text-sm">
                <div className="font-serif text-lg tracking-tight">{project.title}</div>
                <div className="text-[#737373]">{project.location}</div>
                <Link 
                  href={`/work/${project.slug}`} 
                  className="mt-3 inline-block text-xs tracking-widest border-b border-[#F4F4F3] hover:text-white"
                >
                  VIEW PROJECT →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Floating glass info panel */}
      <div className="absolute top-6 right-6 glass p-5 text-sm max-w-[260px] hidden lg:block">
        <div className="uppercase tracking-[2px] text-xs text-[#737373]">Interactive Map</div>
        <div className="mt-2 text-[#F4F4F3]">Click any marker to preview a project.</div>
      </div>
    </div>
  );
}
