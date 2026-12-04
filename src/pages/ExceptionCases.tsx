import React, { useEffect, useState } from 'react';
import { 
  AlertOctagon, 
  Brain, 
  FileWarning, 
  TrendingDown, 
  CheckCircle2,
  Mail
} from 'lucide-react';
import toast from 'react-hot-toast';

interface ExceptionCase {
  id: number;
  vendor_name: string;
  invoice_diff: string;
  history_diff: string;
  label: string;
  ai_solution: string;
  is_emailed: boolean;
  created_at: string;
}

export default function ExceptionCases() {
  const [exceptions, setExceptions] = useState<ExceptionCase[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/dashboard/exceptions`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setExceptions(data);
        }
      })
      .catch(err => {
        console.error(err);
        toast.error('Failed to load exceptions.');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 min-h-screen">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <AlertOctagon className="w-6 h-6 text-rose-600" />
          Exception Cases
        </h1>
        <p className="text-slate-500 mt-1">
          Auto-detected anomalies comparing recent invoices against purchase history. 
          Exceptions are automatically escalated to the manager.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-rose-600"></div>
        </div>
      ) : exceptions.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 text-center max-w-lg mx-auto">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-700">No Exceptions Found</h3>
          <p className="text-slate-500 text-sm mt-2">
            All vendor transactions are currently within expected ranges.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {exceptions.map((exc) => (
            <div 
              key={exc.id} 
              className="bg-white border-l-4 border-l-rose-500 border border-slate-200 rounded-2xl shadow-sm transition-all overflow-hidden"
            >
              <div className="p-6">
                <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
                  {/* Header */}
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-slate-800">{exc.vendor_name}</h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-100 uppercase tracking-wide">
                        {exc.label}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 font-medium">
                      Detected at: {new Date(exc.created_at).toLocaleString()}
                    </span>
                  </div>

                  {/* Auto-Email Badge */}
                  {exc.is_emailed && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-100 text-sm font-semibold shrink-0">
                      <Mail className="w-4 h-4" />
                      Auto-Emailed to manager@spend.ai
                    </div>
                  )}
                </div>

                {/* Differences Grid */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <FileWarning className="w-4 h-4" />
                      Invoice Difference
                    </h4>
                    <p className="text-sm text-slate-700">{exc.invoice_diff}</p>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <TrendingDown className="w-4 h-4" />
                      Purchase History Difference
                    </h4>
                    <p className="text-sm text-slate-700">{exc.history_diff}</p>
                  </div>
                </div>

                {/* AI Solution Box */}
                <div className="mt-4 bg-indigo-50/50 border border-indigo-100 rounded-xl p-4 flex items-start gap-3">
                  <div className="bg-indigo-100 p-2 rounded-lg shrink-0 mt-0.5">
                    <Brain className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1">Mistral AI Solution</h4>
                    <p className="text-sm text-indigo-800 leading-relaxed font-medium">
                      {exc.ai_solution}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
