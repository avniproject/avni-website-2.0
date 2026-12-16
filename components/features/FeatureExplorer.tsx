/**
 * Feature Explorer
 * Tabs for the feature groups; within a group, clicking a feature shows its screenshots
 * or screen recordings. On phones, a feature's media opens under it in the list.
 */

'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Smartphone } from 'lucide-react';
import { Feature, FeatureGroup, FeatureMedia as MediaItem } from '@/data/feature-groups';
import { BrowserFrame, PhoneFrame } from '@/components/sections/ProductShowcase';

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const onChange = () => setMatches(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

function Clip({ src, alt, reduced }: { src: string; alt: string; reduced: boolean }) {
  return (
    <video
      key={src}
      src={src}
      poster={src.replace(/\.mp4$/, '.webp')}
      aria-label={alt}
      autoPlay={!reduced}
      controls={reduced}
      loop
      muted
      playsInline
      preload="metadata"
      className="absolute inset-0 w-full h-full object-contain bg-white"
    />
  );
}

function Media({ item }: { item: MediaItem }) {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)') === true; // less motion: paused, with controls
  if (item.frame === 'phone') {
    return (
      <PhoneFrame screen="aspect-[540/1082]" width="w-[210px] sm:w-[240px] lg:w-[260px]">
        <Clip src={item.src} alt={item.alt} reduced={reduced} />
      </PhoneFrame>
    );
  }
  if (item.frame === 'browser') {
    return (
      <BrowserFrame inner="">
        <div className="relative aspect-[8/5]"><Clip src={item.src} alt={item.alt} reduced={reduced} /></div>
      </BrowserFrame>
    );
  }
  // Older still screenshots, shown as they are
  return (
    <div className="relative w-full aspect-[4/3] rounded-xl bg-white border border-[#EAECF0] overflow-hidden">
      <Image key={item.src} src={item.src} alt={item.alt} fill sizes="(max-width: 1024px) 100vw, 640px" className="object-contain p-3" />
    </div>
  );
}

function FeatureMedia({ feature }: { feature: Feature }) {
  const [index, setIndex] = useState(0);
  const current = feature.media[index] ?? feature.media[0];

  if (!current) {
    // Features without a screenshot get a quiet title panel instead of an empty box
    return (
      <div className="h-full min-h-[240px] flex flex-col items-center justify-center text-center rounded-2xl bg-[#F6FBF8] border border-[#E3F1EA] p-8">
        <Smartphone size={40} className="text-[#419372] mb-4" />
        <p className="font-anek font-semibold text-xl text-[#0b2540]">{feature.title}</p>
      </div>
    );
  }

  return (
    <figure>
      <div className="rounded-3xl bg-gradient-to-br from-[#E8F3EE] to-[#F6FBF8] px-4 py-6 sm:px-8 sm:py-8 lg:px-5">
        <Media item={current} />
      </div>
      <figcaption className="font-noto text-sm text-[#667085] mt-3 text-center">
        {current.alt}
        {current.frame === 'browser' && (
          <a href={current.src} target="_blank" rel="noopener" className="ml-2 inline-flex items-center gap-0.5 font-medium text-[#2a7559] hover:text-[#1f5a43] whitespace-nowrap">
            Full size <ArrowUpRight size={14} />
          </a>
        )}
      </figcaption>
      {feature.media.length > 1 && (
        <div className="flex justify-center mt-1">
          {feature.media.map((item, i) => (
            // 44px tall tap target around a small dot
            <button key={item.src} onClick={() => setIndex(i)} aria-label={`Show: ${item.alt}`} aria-current={i === index} className="group h-11 px-1.5 flex items-center">
              <span className={`block h-2.5 rounded-full transition-all ${i === index ? 'w-8 bg-[#419372]' : 'w-2.5 bg-[#D0D5DD] group-hover:bg-[#98A2B3]'}`} />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}

export default function FeatureExplorer({ groups }: { groups: FeatureGroup[] }) {
  const [groupId, setGroupId] = useState(groups[0].id);
  // Render the media once, under the feature on phones or beside the list on wide screens, so a
  // hidden copy never downloads a clip. null until mounted: the media are below the fold anyway.
  const isWide = useMediaQuery('(min-width: 1024px)');
  const group = groups.find(g => g.id === groupId) ?? groups[0];
  const [featureId, setFeatureId] = useState(group.features[0].id);
  const feature = group.features.find(f => f.id === featureId) ?? group.features[0];

  const selectGroup = (next: FeatureGroup) => {
    setGroupId(next.id);
    setFeatureId(next.features[0].id);
  };

  return (
    <div>
      {/* Group tabs: wrap on larger screens, scroll sideways on phones */}
      <div role="tablist" className="flex gap-2 overflow-x-auto md:flex-wrap md:justify-center pb-2 mb-8 -mx-4 px-4 md:mx-0 md:px-0">
        {groups.map(g => (
          <button
            key={g.id}
            role="tab"
            aria-selected={g.id === group.id}
            onClick={() => selectGroup(g)}
            className={`flex-shrink-0 px-5 py-2.5 rounded-full font-anek font-medium text-base transition-colors ${
              g.id === group.id ? 'bg-[#0b2540] text-white' : 'bg-white text-[#344054] border border-[#D0D5DD] hover:border-[#419372] hover:text-[#2a7559]'
            }`}
          >
            {g.title}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-sm p-5 md:p-8 lg:p-10">
        <p className="font-noto text-base text-[#475467] mb-6 md:mb-8">{group.summary}</p>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-8 lg:gap-10">
          {/* Feature list */}
          <ul className="space-y-2">
            {group.features.map(f => {
              const isOpen = f.id === feature.id;
              return (
                <li key={f.id}>
                  <button
                    onClick={() => setFeatureId(f.id)}
                    aria-expanded={isOpen}
                    className={`w-full text-left rounded-xl p-4 transition-colors border ${
                      isOpen ? 'bg-[#F6FBF8] border-[#419372]' : 'border-transparent hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className={`font-anek font-semibold text-lg ${isOpen ? 'text-[#1f5a43]' : 'text-[#0b2540]'}`}>{f.title}</span>
                      <ChevronDown size={18} className={`flex-shrink-0 text-[#667085] transition-transform lg:-rotate-90 ${isOpen ? 'rotate-180 lg:rotate-0' : ''}`} />
                    </span>
                    {isOpen && <span className="block font-noto text-sm leading-relaxed text-[#475467] mt-2">{f.description}</span>}
                  </button>
                  {isOpen && f.link && (
                    <a href={f.link.href} {...(f.link.href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className="inline-flex items-center gap-1 ml-4 mt-2 font-noto text-sm font-medium text-[#2a7559] hover:text-[#1f5a43]">
                      {f.link.label} <ArrowUpRight size={14} />
                    </a>
                  )}
                  {/* Phones: media opens under the feature */}
                  {isOpen && isWide === false && (
                    <div className="mt-4">
                      <FeatureMedia key={f.id} feature={f} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Larger screens: media beside the list */}
          <div className="hidden lg:block">
            {isWide && <FeatureMedia key={feature.id} feature={feature} />}
          </div>
        </div>
      </div>
    </div>
  );
}
