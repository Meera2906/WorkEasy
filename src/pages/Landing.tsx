import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  KeyRound,
  RotateCcw,
  ArrowRight,
  Users,
  Briefcase,
  Building2,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Role } from '../types';
import LanguageSwitch from '../components/LanguageSwitch';

interface LandingProps {
  onEnter: (role?: Role) => void;
}

const highlights = [
  {
    icon: ShieldCheck,
    title: '0% Worker Commission',
    desc: 'Partners keep 100% of labor earnings with a flat 3% customer escrow fee.',
    accent: 'text-emerald-700 bg-emerald-50 border-emerald-200/80',
  },
  {
    icon: Award,
    title: 'Verified Skill Tiers',
    desc: 'Level 1, 2 & 3 certification ensures the right pro handles every job.',
    accent: 'text-amber-800 bg-amber-50 border-amber-200/80',
  },
  {
    icon: KeyRound,
    title: 'Start PIN & Geo-Fence',
    desc: 'Arrival OTP and 100m proof-of-work protect both customer and partner.',
    accent: 'text-blue-700 bg-blue-50 border-blue-200/80',
  },
  {
    icon: RotateCcw,
    title: '2–4 Day Guarantee',
    desc: 'Free revisit, subsidized replacement partner, or instant escrow refund.',
    accent: 'text-rose-700 bg-rose-50 border-rose-200/80',
  },
];

const steps = [
  { num: '01', title: 'Post & Get Fixed Fare', desc: 'Pick service, materials, or bulk crew upfront.' },
  { num: '02', title: 'Smart Match & Start PIN', desc: 'Nearest certified pro dispatched with OTP check.' },
  { num: '03', title: 'Verify & Release Escrow', desc: 'Approve completed work, tip 100% direct.' },
];

export const Landing: React.FC<LandingProps> = ({ onEnter }) => {
  const { setRole } = useApp();

  const handleEnter = (role?: Role) => {
    if (role) {
      setRole(role);
    }
    onEnter(role);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="min-h-full bg-slate-50 flex flex-col px-4 pt-4 pb-8"
    >
      {/* Top Brand Header */}
      <header className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center shadow-xs">
            <span className="text-sm font-black text-emerald-400">W</span>
          </div>
          <div>
            <span className="text-sm font-extrabold text-slate-900 tracking-tight block leading-none">
              WorkEasy
            </span>
            <span className="text-[10px] text-slate-500 font-medium block mt-0.5">
              Cooperative Service Network
            </span>
          </div>
        </div>
        <LanguageSwitch />
      </header>

      {/* Hero Card */}
      <section className="bg-slate-900 text-white rounded-2xl p-5 shadow-md mb-4 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-emerald-500/15 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-8 w-28 h-28 rounded-full bg-amber-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-1 rounded-full mb-3">
            <CheckCircle2 size={11} />
            0% Commission · Escrow Protected
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight leading-tight text-white mb-2">
            Fair Work. Verified Skills. Trusted Service.
          </h1>

          <p className="text-xs text-slate-300 leading-relaxed mb-4">
            Book certified local professionals, roadside help, or bulk squads with upfront fixed fares and zero middleman cuts.
          </p>

          <button
            type="button"
            onClick={() => handleEnter('customer')}
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition active:scale-98 shadow-sm"
          >
            <span>Get Started</span>
            <ArrowRight size={15} />
          </button>

          <div className="mt-3 flex items-center justify-center gap-4 text-[10px] text-slate-400 font-medium">
            <span className="flex items-center gap-1">
              <Lock size={10} className="text-emerald-400" /> Masked Calls
            </span>
            <span>·</span>
            <span>Fixed Rates</span>
            <span>·</span>
            <span>Instant Dispatch</span>
          </div>
        </div>
      </section>

      {/* Choose Entry Role */}
      <section className="mb-4">
        <div className="flex items-center justify-between mb-2 px-0.5">
          <h2 className="text-[11px] font-bold text-slate-900 uppercase tracking-tight">
            Explore as Role
          </h2>
          <span className="text-[10px] text-slate-400">Interactive Demo</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleEnter('customer')}
            className="bg-white p-3 rounded-xl border border-slate-200/90 hover:border-slate-900 transition text-left shadow-2xs active:scale-98 group"
          >
            <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-slate-900 group-hover:text-white text-slate-700 flex items-center justify-center mb-2 transition-colors">
              <Users size={14} />
            </div>
            <span className="text-[11px] font-bold text-slate-900 block">Customer</span>
            <span className="text-[9px] text-slate-500 block leading-tight mt-0.5">Book & track</span>
          </button>

          <button
            type="button"
            onClick={() => handleEnter('worker')}
            className="bg-white p-3 rounded-xl border border-slate-200/90 hover:border-slate-900 transition text-left shadow-2xs active:scale-98 group"
          >
            <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-slate-900 group-hover:text-white text-slate-700 flex items-center justify-center mb-2 transition-colors">
              <Briefcase size={14} />
            </div>
            <span className="text-[11px] font-bold text-slate-900 block">Worker</span>
            <span className="text-[9px] text-slate-500 block leading-tight mt-0.5">Accept & earn</span>
          </button>

          <button
            type="button"
            onClick={() => handleEnter('admin')}
            className="bg-white p-3 rounded-xl border border-slate-200/90 hover:border-slate-900 transition text-left shadow-2xs active:scale-98 group"
          >
            <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-slate-900 group-hover:text-white text-slate-700 flex items-center justify-center mb-2 transition-colors">
              <Building2 size={14} />
            </div>
            <span className="text-[11px] font-bold text-slate-900 block">Co-op HQ</span>
            <span className="text-[9px] text-slate-500 block leading-tight mt-0.5">Audit & oversee</span>
          </button>
        </div>
      </section>

      {/* Why WorkEasy Grid */}
      <section className="mb-4">
        <h2 className="text-[11px] font-bold text-slate-900 uppercase tracking-tight mb-2 px-0.5">
          Built on Cooperative Trust
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-2xs"
              >
                <div className={`w-7 h-7 rounded-lg border flex items-center justify-center mb-2 ${item.accent}`}>
                  <Icon size={14} />
                </div>
                <h3 className="text-xs font-bold text-slate-900 leading-tight">{item.title}</h3>
                <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white rounded-xl border border-slate-200/90 p-3.5 shadow-2xs mb-4">
        <h2 className="text-[11px] font-bold text-slate-900 uppercase tracking-tight mb-2.5">
          How It Works
        </h2>
        <div className="space-y-2.5">
          {steps.map((s) => (
            <div key={s.num} className="flex items-start gap-2.5">
              <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md px-1.5 py-0.5 shrink-0 mt-0.5">
                {s.num}
              </span>
              <div>
                <h3 className="text-xs font-bold text-slate-900 leading-tight">{s.title}</h3>
                <p className="text-[10px] text-slate-500 mt-0.5">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Note */}
      <footer className="mt-auto text-center pt-1">
        <p className="text-[10px] text-slate-400">
          Frontend prototype with simulated dispatch &amp; local storage
        </p>
      </footer>
    </motion.div>
  );
};

export default Landing;
