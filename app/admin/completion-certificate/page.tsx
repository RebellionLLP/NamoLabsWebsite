'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { PRINT_EXACT, PageHeader, PageFooter, Signatory } from '../_components/letterhead';

function CompletionCertificateContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined' && sessionStorage.getItem('admin_auth') === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const searchParams = useSearchParams();
  const initialName = searchParams.get('candidateName') || searchParams.get('name') || 'John Doe';
  const initialRole = searchParams.get('roleName') || searchParams.get('role') || 'Full Stack Developer';

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const sixMonthsAgo = new Date(today);
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  const sixMonthsAgoStr = sixMonthsAgo.toISOString().split('T')[0];

  const initialStart = searchParams.get('startDate') || sixMonthsAgoStr;
  const initialEnd = searchParams.get('endDate') || todayStr;

  const [candidateName, setCandidateName] = useState(initialName);
  const [roleName, setRoleName] = useState(initialRole);
  const [startDate, setStartDate] = useState(initialStart);
  const [endDate, setEndDate] = useState(initialEnd);
  const [issueDate, setIssueDate] = useState(todayStr);
  const [mode, setMode] = useState<'certificate' | 'letter'>(searchParams.get('type') === 'letter' ? 'letter' : 'certificate');

  const formatDate = (dateStr: string, fallback: string) => {
    if (!dateStr) return fallback;
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'namolabs2026namoj') {
      setIsAuthenticated(true);
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('admin_auth', 'true');
      }
    } else {
      setError(true);
    }
  };

  const CompletionLetterPage = () => (
    <div style={PRINT_EXACT} className="relative w-[210mm] h-[297mm] bg-white shadow-xl overflow-hidden flex flex-col box-border shrink-0 print:shadow-none">
      <PageHeader />

      <div className="flex-1 px-16 pt-12 relative z-10 flex flex-col text-[13.5px] leading-[1.75] overflow-hidden">
        <div className="mb-10">
          <div className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#FC0A01] font-semibold mb-3">Rebellion LLP &middot; Confidential</div>
          <h1 className="font-display text-[30px] font-bold tracking-[0.04em] leading-none text-[#0B0B0B]">INTERNSHIP COMPLETION LETTER</h1>
        </div>

        <div className="font-bold mb-8">
          <span>Dear {candidateName},</span>
        </div>

        <p className="mb-6 max-w-[35rem]">
          We are pleased to formally acknowledge the successful completion of your internship with <span className="font-bold">Rebellion</span> in the position of <span className="font-bold">{roleName}</span>.
        </p>

        <p className="mb-6 max-w-[35rem]">
          You successfully completed your internship from <span className="font-bold">{formatDate(startDate, '[START DATE]')}</span> to <span className="font-bold">{formatDate(endDate, '[END DATE]')}</span>, contributing to our team and participating in assigned projects and responsibilities throughout your tenure.
        </p>

        <p className="mb-6 max-w-[35rem]">
          During your internship, you demonstrated commitment, professionalism, and a willingness to learn while working in a collaborative and fast-paced environment. We appreciate the time, effort, and contributions you made towards our projects and initiatives during your association with Rebellion.
        </p>

        <p className="mb-6 max-w-[35rem]">
          We hereby confirm that you have successfully fulfilled the requirements of your internship and have completed your tenure with Rebellion.
        </p>

        <p className="mb-6 max-w-[35rem]">
          We sincerely appreciate your contributions and wish you continued success in your academic, professional, and future endeavours.
        </p>

        <p className="font-bold mb-6">
          With best wishes,
        </p>

        <div className="mt-auto flex justify-between w-full pb-8 pt-6 px-4">
          <Signatory src="/aanish-signature-centered.png" alt="HR signature" name="Aanish Nithin" title="Human Resources" imgClass="h-16" />
          <Signatory src="/namoj-signature-v2.png" alt="CEO signature" name="Namoj Periakumar" title="Founder &amp; CEO" org="Rebellion" imgClass="h-[88px]" />
        </div>
      </div>

      <PageFooter page={1} total={1} />
    </div>
  );

  const nameSize = candidateName.length > 38 ? 26 : candidateName.length > 28 ? 32 : candidateName.length > 20 ? 38 : 46;

  // A4 landscape (297 x 210 mm). Dark panel carries the brand; the right side is the document.
  const CertificatePage = () => (
    <div style={PRINT_EXACT} className="relative w-[297mm] h-[210mm] bg-white shadow-xl overflow-hidden flex box-border shrink-0 print:shadow-none">
      <aside className="relative w-[84mm] h-full bg-[#0B0B0B] shrink-0 overflow-hidden">
        <div className="absolute left-[11mm] top-[12mm] z-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/rebellion-wordmark.png" alt="Rebellion" className="h-[7mm] w-auto" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/rebellion-mark.png" alt="" className="absolute max-w-none w-[132mm] left-[-34mm] bottom-[34mm]" />
        <div className="absolute left-[11mm] bottom-[12mm] z-10 font-mono text-[9px] tracking-[0.2em] uppercase text-white/60 leading-[1.8]">
          <div>rebellionllp.com</div>
          <div>Chennai, India</div>
        </div>
      </aside>
      <section className="flex-1 min-w-0 h-full flex flex-col justify-between px-[18mm] pt-[16mm] pb-[14mm]">
        <div>
          <div className="flex items-center mb-6">
            <div className="h-[3px] w-16 bg-[#FC0A01]" />
            <div className="h-px flex-1 bg-neutral-300" />
          </div>
          <h1 className="font-display text-[27px] font-bold tracking-[0.1em] uppercase text-[#0B0B0B] leading-none">Certificate of Completion</h1>
        </div>
        <div>
          <p className="text-[15px] text-neutral-600 mb-3">This certifies that</p>
          <div className="font-display font-bold text-[#0B0B0B] leading-[1.08] pb-4 border-b border-neutral-300 break-words" style={{ fontSize: nameSize }}>{candidateName}</div>
          <p className="mt-6 max-w-[150mm] text-[15px] leading-[1.7] text-neutral-800">
            has successfully completed an internship at <span className="font-bold text-[#0B0B0B]">Rebellion</span> as <span className="font-bold text-[#0B0B0B]">{roleName}</span>, from <span className="font-bold text-[#0B0B0B] whitespace-nowrap">{formatDate(startDate, '[START DATE]')}</span> to <span className="font-bold text-[#0B0B0B] whitespace-nowrap">{formatDate(endDate, '[END DATE]')}</span>, and has met the requirements of the programme with commitment and professionalism.
          </p>
        </div>
        <div className="flex items-end justify-between">
          <div className="flex items-end gap-14">
            <Signatory src="/aanish-signature-centered.png" alt="HR signature" name="Aanish Nithin" title="Human Resources" imgClass="h-14" lineWidth="w-44" />
            <Signatory src="/namoj-signature-v2.png" alt="CEO signature" name="Namoj Periakumar" title="Founder &amp; CEO" imgClass="h-[76px]" lineWidth="w-44" />
          </div>
          <div className="text-right font-mono text-[9px] tracking-[0.2em] uppercase leading-[1.8] text-neutral-600 pb-1">
            <div>Issued</div>
            <div className="text-[#0B0B0B] font-semibold text-[11px] tracking-[0.12em]">{formatDate(issueDate, '[ISSUE DATE]')}</div>
          </div>
        </div>
      </section>
    </div>
  );

  const ActivePage = () => (mode === 'certificate' ? <CertificatePage /> : <CompletionLetterPage />);

  if (mounted && !isAuthenticated) {
    return (
      <div className="h-screen bg-[#06080A] flex flex-col items-center justify-center font-sans selection:bg-white selection:text-black">
        <form onSubmit={handleLogin} className="flex flex-col gap-6 w-80 relative z-10 p-8 border border-white/10 bg-[#0a0d14] rounded-md shadow-2xl">
          <div className="text-white text-center">
            <div className="text-2xl font-medium tracking-tight mb-1">Rebellion</div>
            <div className="text-[10px] font-mono tracking-widest text-white/40 uppercase">Admin Access</div>
          </div>
          <div className="relative group">
            <input 
              type="password" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              placeholder="Enter Password"
              className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white outline-none focus:border-transparent transition-colors placeholder:text-white/20 text-sm"
              autoFocus
            />
            <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-red-500 transition-all duration-500 group-focus-within:w-full" />
          </div>
          {error && <div className="text-red-400 text-xs text-center font-mono uppercase tracking-wider">Access Denied</div>}
          <button type="submit" className="w-full py-3 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-colors mt-2">
            Enter
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-[#f4f4f5] print:h-auto print:overflow-visible print:bg-white font-sans text-neutral-900 selection:bg-black selection:text-white">
      <style>{`@page { size: ${mode === 'certificate' ? 'A4 landscape' : 'A4'}; margin: 0; } @media print { html, body { margin: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`}</style>
      {/* EDITOR SHELL */}
      <div className="flex h-full print:hidden">

        {/* LEFT PANEL */}
        <div className="w-[340px] shrink-0 bg-[#06080A] flex flex-col p-8 gap-8 h-full overflow-y-auto border-r border-white/5 relative">

          <div className="relative z-10 flex flex-col h-full gap-8">
            {/* Header */}
            <div className="flex flex-col gap-3">
              <div className="pt-2 flex items-center justify-between">
                <Link href="/admin" className="text-xl font-medium tracking-tight text-white/90 hover:text-white transition-colors">Rebellion</Link>
                <Link href="/admin" className="flex items-center gap-1.5 text-white/40 hover:text-white transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                  <span className="text-[10px] font-mono tracking-widest uppercase mt-0.5">Admin Hub</span>
                </Link>
              </div>

              {/* Navigation Tabs */}
              <div className="grid grid-cols-2 p-1 bg-white/[0.04] border border-white/10 rounded-sm text-[11px] font-mono">
                <Link
                  href="/admin/offer-letter"
                  className="py-1.5 text-center text-white/50 hover:text-white transition-colors uppercase tracking-wider"
                >
                  Offer Letter
                </Link>
                <div className="py-1.5 text-center bg-white/10 text-white font-bold rounded-sm uppercase tracking-wider">
                  Completion
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Document type">
                {(['certificate', 'letter'] as const).map(m => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    aria-pressed={mode === m}
                    className={`py-2 text-[11px] font-mono uppercase tracking-wider border transition-colors ${mode === m ? 'border-red-500 text-white bg-red-500/10' : 'border-white/10 text-white/60 hover:text-white hover:border-white/30'}`}
                  >
                    {m === 'certificate' ? 'Certificate' : 'Letter'}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => window.print()} className="relative group w-full py-3.5 bg-[#0a0d14] border border-white/10 text-white/80 hover:text-white text-[11px] font-mono tracking-[0.2em] hover:bg-white/5 hover:border-white/20 transition-all duration-300 uppercase flex items-center justify-center gap-3 overflow-hidden rounded-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className="opacity-50 group-hover:opacity-100">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              <span>Print to PDF</span>
            </button>

            <p className="text-[11px] leading-relaxed text-white/60 -mt-4">In the print dialog choose Save as PDF, set Margins to None, turn off Headers and footers, and turn on Background graphics.</p>

            <div className="w-full h-px bg-gradient-to-r from-white/10 to-transparent my-1" />

            {/* Fields */}
            <div className="flex flex-col gap-6">
              {[
                { label: 'Candidate Name', value: candidateName, set: setCandidateName, placeholder: 'e.g. John Doe' },
                { label: 'Role Name', value: roleName, set: setRoleName, placeholder: 'e.g. Full Stack Developer' },
                { label: 'Start Date', value: startDate, set: setStartDate, placeholder: 'Select Date', type: 'date' },
                { label: 'End Date', value: endDate, set: setEndDate, placeholder: 'Select Date', type: 'date' },
                ...(mode === 'certificate' ? [{ label: 'Issue Date', value: issueDate, set: setIssueDate, placeholder: 'Select Date', type: 'date' }] : []),
              ].map(({ label, value, set, placeholder, type }) => (
                <div key={label} className="space-y-2.5 group">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-[0.1em] block group-focus-within:text-red-400/90 transition-colors duration-300">{label}</label>
                  <div className="relative">
                    <input
                      type={type || 'text'}
                      value={value}
                      onChange={e => set(e.target.value)}
                      placeholder={placeholder}
                      style={{ colorScheme: 'dark' }}
                      className="w-full bg-transparent border-b border-white/10 px-0 py-2 text-[14px] font-medium text-white/90 focus:border-transparent outline-none transition-all duration-300 placeholder:text-white/15 rounded-none"
                    />
                    <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-red-500 transition-all duration-500 group-focus-within:w-full shadow-[0_0_8px_rgba(252,10,1,0.6)]" />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex-1" />
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex-1 overflow-auto py-10 px-8 flex flex-col items-center gap-8 bg-[#f4f4f5]">
          <ActivePage />
        </div>
      </div>

      {/* PRINT OUTPUT */}
      <div className="hidden print:block">
        <ActivePage />
      </div>
    </div>
  );
}

export default function CompletionCertificatePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-[12px] uppercase tracking-widest">Loading...</div>}>
      <CompletionCertificateContent />
    </Suspense>
  );
}
