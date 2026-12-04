import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Activity, 
  Database, 
  AlertTriangle, 
  ArrowLeft,
  FileSearch,
  TrendingDown,
  Clock
} from 'lucide-react';

export default function Features() {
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

      <main className="max-w-6xl mx-auto px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Enterprise-Grade Features</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Discover how our autonomous spend exception management system gives you unparalleled visibility and control over your procurement processes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureItem 
            icon={<FileSearch className="w-8 h-8 text-indigo-500" />}
            title="Duplicate Detection"
            description="Automatically scan historical and current records to identify duplicate purchase orders and invoices, preventing double payments."
          />
          <FeatureItem 
            icon={<TrendingDown className="w-8 h-8 text-blue-500" />}
            title="Price Deviation Alerts"
            description="Monitor price fluctuations across all your vendors. Get instantly notified if a material's price jumps by more than 10% unexpectedly."
          />
          <FeatureItem 
            icon={<Activity className="w-8 h-8 text-emerald-500" />}
            title="Spend Spikes Analysis"
            description="Our AI learns your normal vendor spend patterns and flags unusual monthly or quarterly spending spikes for immediate review."
          />
          <FeatureItem 
            icon={<Database className="w-8 h-8 text-amber-500" />}
            title="Unified Data Ingestion"
            description="Drag and drop CSV files containing Vendor Masters, POs, Requisitions, and Invoices. We parse and link everything seamlessly."
          />
          <FeatureItem 
            icon={<AlertTriangle className="w-8 h-8 text-rose-500" />}
            title="Risk Categorization"
            description="Not all anomalies are equal. Our system categorizes alerts into Critical, High, Medium, and Low severity based on financial impact."
          />
          <FeatureItem 
            icon={<Clock className="w-8 h-8 text-purple-500" />}
            title="Overdue Delivery Tracking"
            description="Correlate PO delivery dates with actual invoices to instantly flag vendors who frequently deliver overdue shipments."
          />
        </div>
      </main>

      <footer className="py-8 text-center text-slate-500 text-sm bg-slate-50 border-t border-slate-200 mt-12">
        <p>&copy; {new Date().getFullYear()} SpendGuard AI. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FeatureItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
      <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center mb-6 border border-slate-100">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
