import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, Target, Users, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-8 h-8 text-indigo-600" />
          <span className="text-xl font-bold tracking-tight text-slate-800">SpendGuard AI</span>
        </div>
        <Link to="/" className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </nav>

      <main className="max-w-5xl mx-auto px-8 py-16">
        <div className="bg-white rounded-3xl p-10 md:p-16 border border-slate-100 shadow-sm text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">About SpendGuard AI</h1>
          <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
            We are on a mission to bring full transparency to enterprise procurement. By leveraging modern rule-engines and data analysis, we help organizations eliminate wasteful spending, prevent fraud, and enforce strict compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm text-center">
            <Target className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-800 mb-2">Our Vision</h3>
            <p className="text-slate-600">To be the central nervous system for procurement audits worldwide.</p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm text-center">
            <Zap className="w-12 h-12 text-amber-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-800 mb-2">Our Approach</h3>
            <p className="text-slate-600">Autonomous, real-time, and zero-configuration exception detection.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm text-center">
            <Users className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-800 mb-2">Who We Serve</h3>
            <p className="text-slate-600">Built for forward-thinking Admins, Procurement Managers, and Auditors.</p>
          </div>
        </div>
      </main>

      <footer className="py-8 text-center text-slate-500 text-sm bg-slate-50 border-t border-slate-200 mt-12">
        <p>&copy; {new Date().getFullYear()} SpendGuard AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
