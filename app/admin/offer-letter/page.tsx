'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { PRINT_EXACT, PageHeader, PageFooter, Signatory } from '../_components/letterhead';

function OfferLetterContent() {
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
  const initialName = searchParams.get('candidateName') || 'John Doe';
  const initialRole = searchParams.get('roleName') || 'Full Stack Developer';

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const deadline = new Date(today);
  deadline.setDate(deadline.getDate() + 2);
  const deadlineStr = deadline.toISOString().split('T')[0];

  const [candidateName, setCandidateName] = useState(initialName);
  const [issueDate, setIssueDate] = useState(todayStr);
  const [roleName, setRoleName] = useState(initialRole);
  const [employmentType, setEmploymentType] = useState<'intern' | 'full-time'>('intern');
  const [startDate, setStartDate] = useState(todayStr);
  const [duration, setDuration] = useState('six');
  const [acceptanceDeadline, setAcceptanceDeadline] = useState(deadlineStr);

  const formatDate = (dateStr: string, fallback: string) => {
    if (!dateStr) return fallback;
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const OfferLetterPage1 = () => (
    <div style={PRINT_EXACT} className="relative w-[210mm] h-[297mm] bg-white shadow-xl overflow-hidden flex flex-col box-border shrink-0 print:shadow-none print:break-after-page">
      <PageHeader />
      <div className="flex-1 px-16 pt-12 relative z-10 flex flex-col text-[13.5px] leading-[1.75] overflow-hidden">
        <div className="mb-10">
          <div className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#FC0A01] font-semibold mb-3">Rebellion LLP &middot; Confidential</div>
          <h1 className="font-display text-[34px] font-bold tracking-[0.04em] leading-none text-[#0A0A0A]">OFFER LETTER</h1>
        </div>
        <div className="flex justify-between font-bold mb-8 max-w-[35rem]">
          <span>Dear {candidateName},</span>
          <span className="font-normal text-neutral-600">Date: {formatDate(issueDate, '[Issue Date]')}</span>
        </div>
        <p className="mb-6 max-w-[35rem]">We are delighted to offer you the position of <span className="font-bold">{roleName}</span> at Rebellion. After a thorough evaluation of your application and qualifications, we are confident that your skills and passion make you an excellent fit for our innovative team. Congratulations!</p>
        <p className="mb-6 max-w-[35rem]">This is a fully remote role commencing on <span className="font-bold">{formatDate(startDate, '[Start Date]')}</span>{employmentType === 'intern' ? <>, with an initial internship duration of <span className="font-bold">{duration}</span> months</> : ''}. You will report directly to Namoj Periakumar, Founder &amp; CEO of Rebellion, and collaborate closely with our dynamic team to contribute to meaningful and impactful projects.</p>
        {employmentType === 'intern' ? (
          <p className="mb-6 max-w-[35rem]">Please note that this is an unpaid position. However, based on your performance, there may be opportunities for an extension or transition to a paid role upon completion of the initial period. This role offers a unique chance to gain hands-on experience in your field within a fast-paced startup environment, contributing meaningfully to our mission from day one.</p>
        ) : (
          <p className="mb-6 max-w-[35rem]">Please note that this is an unpaid position. However, based on your performance, there may be opportunities for a transition to a paid role. This role offers a unique chance to make a significant impact within a fast-paced startup environment, contributing meaningfully to our mission from day one.</p>
        )}
        <p className="mb-6 max-w-[35rem]">Detailed terms, expectations, and onboarding information are outlined on the following page of this document. We encourage you to review it carefully and reach out with any questions.</p>
        <p className="mb-6 max-w-[35rem]">To accept this offer, please sign and return a duplicate copy of this letter by <span className="font-bold">{formatDate(acceptanceDeadline, '[Acceptance Deadline]')}</span>, confirming your agreement to the terms outlined.</p>
        <p className="mb-6 max-w-[35rem]">We are genuinely excited to welcome you to Rebellion and look forward to the valuable contributions you will bring to our team!</p>
        <div className="mt-auto flex justify-between w-full pb-8 pt-6 px-4">
          <Signatory src="/aanish-signature-centered.png" alt="HR signature" name="Aanish Nithin" title="Human Resources" imgClass="h-16" />
          <Signatory src="/namoj-signature-v2.png" alt="CEO signature" name="Namoj Periakumar" title="Founder &amp; CEO" imgClass="h-[88px]" />
        </div>
      </div>
      <PageFooter page={1} total={2} />
    </div>
  );

  const OfferLetterPage2 = () => (
    <div style={PRINT_EXACT} className="relative w-[210mm] h-[297mm] bg-white shadow-xl overflow-hidden flex flex-col box-border shrink-0 print:shadow-none">
      <PageHeader />
      <div className="flex-1 px-16 pt-12 relative z-10 flex flex-col text-[12.5px] leading-[1.65] overflow-hidden">
        <h2 className="font-display text-[19px] font-bold mb-6 uppercase tracking-[0.06em] text-[#0A0A0A]">{employmentType === 'intern' ? 'INTERNSHIP' : 'EMPLOYMENT'} TERMS AND CONDITIONS</h2>
        <p className="mb-6 text-neutral-600">You shall be governed by the following terms and conditions of service during your {employmentType === 'intern' ? 'internship' : 'employment'} with Rebellion, and these may be amended from time to time.</p>
        <ol className="list-decimal pl-5 space-y-1 mb-4">
          <li className="pl-2"><span className="font-bold text-black">Duration:</span> {employmentType === 'intern' ? <>The minimum duration of your internship is {duration} months, starting on <span className="font-bold">{formatDate(startDate, '[Start Date]')}</span>. This may be extended based on your performance and Rebellion&apos;s requirements.</> : <>Your employment commences on <span className="font-bold">{formatDate(startDate, '[Start Date]')}</span> and is on an ongoing basis.</>}</li>
          <li className="pl-2"><span className="font-bold text-black">Remote Work:</span> This is a fully remote role. You are expected to be available and actively participate in virtual meetings, team activities, and assigned tasks during your designated working hours.</li>
          <li className="pl-2"><span className="font-bold text-black">Termination:</span> Rebellion reserves the right to terminate your {employmentType === 'intern' ? 'internship' : 'employment'} at any time if your behavior is deemed inappropriate, unprofessional, or in violation of company policies.</li>
          <li className="pl-2"><span className="font-bold text-black">Working Hours:</span> The role offers flexible working hours, allowing you to work at your convenience, provided all tasks are completed on time and meet quality standards.</li>
          <li className="pl-2"><span className="font-bold text-black">Availability:</span> You must be reachable for at least one designated hour each workday for calls or impromptu discussions to ensure effective collaboration.</li>
          <li className="pl-2"><span className="font-bold text-black">Weekly Meetings:</span> A mandatory Google Meet will be held every Friday to review your weekly tasks, discuss progress, and align on upcoming priorities.</li>
          <li className="pl-2"><span className="font-bold text-black">Confidentiality:</span> All information related to your tasks, projects, and Rebellion operations is strictly confidential. Disclosure to third parties without prior written consent is prohibited and may result in legal consequences.</li>
          {employmentType === 'intern' && <li className="pl-2"><span className="font-bold text-black">Certification:</span> A certificate of completion will be provided only upon successful fulfillment of the {duration}-month period. Early termination or failure to meet expectations may result in forfeiture of the certificate.</li>}
          <li className="pl-2"><span className="font-bold text-black">Intellectual Property:</span> All work produced during your tenure is the intellectual property of Rebellion. You may not copy, share, sell, or distribute any part of it without explicit written consent.</li>
          <li className="pl-2"><span className="font-bold text-black">Initiative and Ownership:</span> Rebellion values creativity and proactive problem-solving. We encourage you to take ownership of your work and contribute innovative ideas to drive our mission forward.</li>
          <li className="pl-2"><span className="font-bold text-black">Timesheet Submission:</span> You are required to submit a daily timesheet to the designated email, including a brief description of tasks completed and time spent.</li>
          <li className="pl-2"><span className="font-bold text-black">Additional Agreements:</span> You will be required to sign and adhere to a Non-Disclosure Agreement (NDA), Code of Conduct, and any other official policies provided during your onboarding.</li>
        </ol>
        <p className="mb-2">By signing below, I confirm that I have read, understood, and agree to abide by the terms and conditions outlined in this document and the accompanying offer letter.</p>
        <div className="mt-6 flex gap-16 items-start w-full max-w-[550px] mb-6">
          <div className="w-[180px]">
            <div className="border-b border-neutral-500 h-8 w-full" />
            <div className="mt-2 text-[10px] font-mono font-bold uppercase tracking-widest text-black leading-none">DATE</div>
          </div>
          <div className="flex-1">
            <div className="border-b border-neutral-500 h-8 w-full" />
            <div className="mt-2 text-[10px] font-mono font-bold uppercase tracking-widest text-black leading-none">SIGNATURE</div>
          </div>
        </div>
      </div>
      <PageFooter page={2} total={2} />
    </div>
  );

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

  // Must be after all hooks — defer auth gate until after hydration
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
      <style>{`@page { size: A4; margin: 0; } @media print { html, body { margin: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`}</style>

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
                <div className="py-1.5 text-center bg-white/10 text-white font-bold rounded-sm uppercase tracking-wider">
                  Offer Letter
                </div>
                <Link
                  href="/admin/completion-certificate"
                  className="py-1.5 text-center text-white/50 hover:text-white transition-colors uppercase tracking-wider"
                >
                  Completion
                </Link>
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
              <div className="space-y-2.5 group">
                <label className="text-[10px] font-mono text-white/40 uppercase tracking-[0.1em] block">Employment Type</label>
                <div className="relative flex gap-4 mt-1">
                  <label className="flex items-center gap-2 text-[14px] text-white/90 font-medium cursor-pointer">
                    <input type="radio" name="employmentType" value="intern" checked={employmentType === 'intern'} onChange={() => setEmploymentType('intern')} className="accent-blue-500" />
                    Internship
                  </label>
                  <label className="flex items-center gap-2 text-[14px] text-white/90 font-medium cursor-pointer">
                    <input type="radio" name="employmentType" value="full-time" checked={employmentType === 'full-time'} onChange={() => setEmploymentType('full-time')} className="accent-blue-500" />
                    Full-Time
                  </label>
                </div>
              </div>
              {[
                { label: 'Candidate Name', value: candidateName, set: setCandidateName, placeholder: 'e.g. John Doe' },
                { label: 'Issue Date', value: issueDate, set: setIssueDate, placeholder: 'Select Date', type: 'date' },
                { label: 'Role Name', value: roleName, set: setRoleName, placeholder: 'e.g. Full Stack Developer' },
                ...(employmentType === 'intern' ? [{ label: 'Duration (Months)', value: duration, set: setDuration, placeholder: 'e.g. six' }] : []),
                { label: 'Start Date', value: startDate, set: setStartDate, placeholder: 'Select Date', type: 'date' },
                { label: 'Acceptance Deadline', value: acceptanceDeadline, set: setAcceptanceDeadline, placeholder: 'Select Date', type: 'date' },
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
        <div className="flex-1 overflow-y-auto py-10 px-8 flex flex-col items-center gap-8 bg-[#f4f4f5]">
          <OfferLetterPage1 />
          <OfferLetterPage2 />
        </div>
      </div>

      {/* PRINT OUTPUT */}
      <div className="hidden print:block">
        <OfferLetterPage1 />
        <OfferLetterPage2 />
      </div>
    </div>
  );
}

export default function OfferLetterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-[12px] uppercase tracking-widest">Loading...</div>}>
      <OfferLetterContent />
    </Suspense>
  );
}
