import type { CSSProperties } from 'react';

// Shared brand pieces for the printable admin documents (offer letter, completion
// letter, completion certificate). Private folder: `_components` is not a route.

export const PRINT_EXACT: CSSProperties = {
  WebkitPrintColorAdjust: 'exact',
  printColorAdjust: 'exact',
};

export const BRAND_RED = '#FC0A01';
export const INK = '#0B0B0B';

// Brand mark (red two-slab "R") with the name in live text, so it stays crisp in PDF.
export function PageHeader() {
  return (
    <div className="px-16 pt-14 relative z-10">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/rebellion-mark.png" alt="" className="h-8 w-auto" />
          <span className="font-display text-[22px] font-bold tracking-[0.18em] uppercase text-[#0B0B0B] leading-none">Rebellion</span>
        </div>
        <div className="text-right font-mono text-[9px] tracking-[0.2em] uppercase leading-[1.7] text-neutral-600">
          <div className="text-[#0B0B0B] font-semibold">Engineering tomorrow&apos;s</div>
          <div>infrastructure.</div>
        </div>
      </div>
      <div className="mt-5 flex items-center">
        <div className="h-[3px] w-16 bg-[#FC0A01]" />
        <div className="h-px flex-1 bg-neutral-300" />
      </div>
    </div>
  );
}

export function ContactGrid() {
  return (
    <div className="flex items-start gap-10 relative z-10">
      <div className="flex flex-col gap-1">
        <span className="text-[8.5px] text-white/60 font-mono tracking-[0.2em] uppercase mb-0.5">Contact</span>
        <span className="text-[10px] font-medium text-white/90 tracking-wide">+91 63811 41795</span>
        <span className="text-[10px] font-medium text-white/90 tracking-wide">namojperiakumar@gmail.com</span>
      </div>
      <div className="w-px h-10 bg-white/15" />
      <div className="flex flex-col gap-1">
        <span className="text-[8.5px] text-white/60 font-mono tracking-[0.2em] uppercase mb-0.5">Location</span>
        <span className="text-[10px] font-medium text-white/90 tracking-wide">Chennai, India</span>
        <span className="text-[10px] font-medium text-white/90 tracking-wide">rebellionllp.com</span>
      </div>
    </div>
  );
}

// Dark band at the foot of every portrait page. The wordmark (red mark, white
// lettering) is made for dark backgrounds.
export function PageFooter({ page, total }: { page: number; total: number }) {
  return (
    <div className="relative w-full shrink-0">
      <div className="h-[3px] w-full bg-[#FC0A01]" />
      <div className="bg-[#0B0B0B] w-full px-16 py-5 flex justify-between items-center">
        <div className="flex flex-col gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/rebellion-wordmark.png" alt="Rebellion" className="h-[17px] w-auto self-start" />
          <span className="text-[8.5px] font-mono tracking-[0.2em] uppercase text-white/60">
            Page {String(page).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
        <ContactGrid />
      </div>
    </div>
  );
}

// Signature over a hairline, with name and role underneath.
export function Signatory({
  src,
  alt,
  name,
  title,
  org,
  imgClass = 'h-20',
  lineWidth = 'w-52',
  align = 'items-center text-center',
}: {
  src: string;
  alt: string;
  name: string;
  title: string;
  org?: string;
  imgClass?: string;
  lineWidth?: string;
  align?: string;
}) {
  return (
    <div className={`flex flex-col ${align}`}>
      <div className="h-24 flex items-end justify-center mb-1">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className={`${imgClass} w-auto object-contain`} />
      </div>
      <div className={`${lineWidth} h-px bg-neutral-400 mb-2`} />
      <div className="text-[14px] font-bold text-[#0B0B0B] leading-tight">{name}</div>
      <div className="text-[12px] text-neutral-700 mt-0.5">{title}</div>
      {org && <div className="text-[12px] text-neutral-700">{org}</div>}
    </div>
  );
}
