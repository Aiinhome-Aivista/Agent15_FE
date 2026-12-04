import React from 'react';
import { Database, FileText, ShoppingCart, Activity } from 'lucide-react';

export default function Datasets() {
  const schemas = [
    {
      title: "Vendor Master",
      icon: <Database className="w-5 h-5 text-indigo-600" />,
      color: "bg-indigo-50 border-indigo-100",
      description: "Core supplier details including tax identifiers.",
      fields: ["vname", "vaddress", "vcity", "vstate", "vPAN", "vGST"]
    },
    {
      title: "Purchase Orders",
      icon: <ShoppingCart className="w-5 h-5 text-emerald-600" />,
      color: "bg-emerald-50 border-emerald-100",
      description: "Contractual commitments made to vendors.",
      fields: ["po_number", "vendor_name", "qty", "delivery_date"]
    },
    {
      title: "Invoices",
      icon: <FileText className="w-5 h-5 text-blue-600" />,
      color: "bg-blue-50 border-blue-100",
      description: "Billing documents generated against POs.",
      fields: ["master (Invoice No)", "vname", "invoice_date", "total_amount"]
    },
    {
      title: "Alerts & Anomalies",
      icon: <Activity className="w-5 h-5 text-rose-600" />,
      color: "bg-rose-50 border-rose-100",
      description: "System generated intelligence and risk flags.",
      fields: ["type", "description", "severity", "status", "created_at"]
    }
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Data Schemas & Architecture</h1>
        <p className="text-slate-500 mt-1">View the structure of your ingested database tables and their fields.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {schemas.map((schema, idx) => (
          <div key={idx} className={`p-6 rounded-2xl border ${schema.color} shadow-sm bg-white`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100">
                {schema.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-800">{schema.title}</h3>
            </div>
            <p className="text-sm text-slate-600 mb-6">{schema.description}</p>
            
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Database Columns</h4>
              <div className="flex flex-wrap gap-2">
                {schema.fields.map((field, fIdx) => (
                  <span key={fIdx} className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-xs font-semibold text-slate-700 shadow-sm font-mono">
                    {field}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 bg-slate-800 rounded-2xl p-8 text-center border border-slate-700 shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <Database className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Live Data Explorer Coming Soon</h2>
          <p className="text-slate-400 max-w-md mx-auto text-sm">
            We are building a powerful grid interface to let you query, filter, and export the raw database rows directly from this page.
          </p>
        </div>
      </div>
    </div>
  );
}
