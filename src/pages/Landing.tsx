import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Activity, Database, AlertTriangle, ArrowRight } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-8 h-8 text-indigo-600" />
          <span className="text-xl font-bold tracking-tight text-slate-800">SpendGuard AI</span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/features" className="text-sm font-medium text-slate-600 hover:text-indigo-600">Features</Link>
          <Link to="/about" className="text-sm font-medium text-slate-600 hover:text-indigo-600">About</Link>
          <Link to="/login" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors">
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-8 py-24 text-center max-w-5xl mx-auto">
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl mb-6">
          Autonomous Spend <span className="text-indigo-600">Exception Management</span>
        </h1>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
          AI-powered procurement governance and audit monitoring system. Automatically detect suspicious spending activities, procurement anomalies, and financial risks.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/login" className="flex items-center gap-2 px-6 py-3 text-lg font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg">
            Go to Dashboard <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-8 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Intelligent Threat Detection</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Database className="w-8 h-8 text-blue-500" />}
              title="Automated Data Ingestion"
              description="Upload CSVs effortlessly. Our system automatically parses Vendor Master, POs, Requisitions, and Invoices into a centralized database."
            />
            <FeatureCard 
              icon={<Activity className="w-8 h-8 text-indigo-500" />}
              title="Real-time Rule Engine"
              description="Instantly detect duplicate invoices, missing PAN/GST, price deviations >10%, and unusual spend spikes."
            />
            <FeatureCard 
              icon={<AlertTriangle className="w-8 h-8 text-rose-500" />}
              title="Actionable Alerts"
              description="Get categorized alerts (Critical, High, Medium, Low) and manage financial risks proactively from a sleek dashboard."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-500 text-sm bg-slate-50 border-t border-slate-200">
        <p>&copy; {new Date().getFullYear()} SpendGuard AI. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2 text-slate-800">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}
