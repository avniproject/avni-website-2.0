/**
 * Preview Note
 * A small bar at the bottom of a draft homepage: which draft it is, the idea behind it,
 * and a link to the review sheet. It can be closed. Only used on /preview pages.
 */

'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

const REVIEW_SHEET = 'https://docs.google.com/spreadsheets/d/1sGwm03_F6UEVC0gBe6ltwZkdInckr309tBbwpJCbxrs/edit#gid=5';

export default function PreviewNote({ name, idea }: { name: string; idea: string }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-2xl bg-[#0b2540] text-white shadow-2xl px-5 py-3.5 flex items-start gap-4">
      <p className="font-noto text-sm leading-relaxed flex-1">
        <span className="font-semibold">{name}: draft homepage for review.</span>{' '}
        <span className="text-white/80">{idea}</span>{' '}
        <a href={REVIEW_SHEET} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#7DD3B0] underline underline-offset-2 whitespace-nowrap">
          Give feedback
        </a>
      </p>
      <button onClick={() => setOpen(false)} aria-label="Close" className="flex-shrink-0 text-white/60 hover:text-white mt-0.5">
        <X size={18} />
      </button>
    </div>
  );
}
