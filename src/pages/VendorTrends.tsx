import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowRight,
  Brain, 
  ChevronRight, 
  MapPin, 
  FileText, 
  ShoppingCart, 
  Building, 
  Award, 
  AlertOctagon, 
  X,
  CreditCard
} from 'lucide-react';
import toast from 'react-hot-toast';

interface VendorInsight {
  vname: string;
  category: string;
  supply_history: string;
  volume: number;
  inr: number;
  periods: string;
  trend: 'UP' | 'DOWN' | 'STABLE' | 'UPWARD' | 'DOWNWARD';
  performance: string;
  insights: string;
}

interface VendorDetails {
  vaddress: string;
  vcity: string;
  vstate: string;
  vPAN: string;
  vGST: string;
  past_supply: string[];
  present_supply: string[];
  sales_trend_pct: number;
  alerts_count: number;
  recent_orders: { po_number: string; qty: number; date: string }[];
  recent_invoices: { invoice_no: string; amount: number; date: string }[];
}

export default function VendorTrends() {
  const [vendors, setVendors] = useState<VendorInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVendor, setSelectedVendor] = useState<string | null>(null);
  const [details, setDetails] = useState<VendorDetails | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const fetchVendors = () => {
    setLoading(true);
    fetch(`${import.meta.env.VITE_API_BASE_URL}/dashboard/vendor-trends`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setVendors(data);
          setCurrentPage(1);
        }
      })
      .catch(err => {
        console.error(err);
        toast.error('Failed to load vendor trends.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const openDetails = (vname: string) => {
    setSelectedVendor(vname);
    setDetailsLoading(true);
    setDetails(null);

    fetch(`${import.meta.env.VITE_API_BASE_URL}/dashboard/vendor-trends/${encodeURIComponent(vname)}`)
      .then(res => res.json())
      .then(data => {
        if (data.details) {
          setDetails(data.details);
        } else {
          toast.error('Details not available for this vendor.');
        }
      })
      .catch(err => {
        console.error(err);
        toast.error('Failed to load vendor details.');
      })
      .finally(() => setDetailsLoading(false));
  };

  const closeDetails = () => {
    setSelectedVendor(null);
    setDetails(null);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 relative min-h-screen">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <Brain className="w-6 h-6 text-indigo-600 animate-pulse" />
          Vendor Data Trends
        </h1>
        <p className="text-slate-500 mt-1">
          Monitor vendor category segments, total supply volumes, trend indicators, and AI-driven performance summaries.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
        </div>
      ) : vendors.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 text-center max-w-lg mx-auto">
          <Brain className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-700">No Vendor Insights Yet</h3>
          <p className="text-slate-500 text-sm mt-2">
            Upload Vendor Master, Purchase Invoices, or PO datasets on the Connectors page. Our AI engine will compile the insights automatically.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
                <tr>
                  <th className="px-6 py-4 whitespace-nowrap">Vendor</th>
                  <th className="px-6 py-4 whitespace-nowrap">Category</th>
                  <th className="px-6 py-4 whitespace-nowrap">Volume</th>
                  <th className="px-6 py-4 whitespace-nowrap">INR Spend</th>
                  <th className="px-6 py-4 hidden md:table-cell">Active Period</th>
                  <th className="px-6 py-4 whitespace-nowrap">Performance</th>
                  <th className="px-6 py-4 whitespace-nowrap">Trend</th>
                  <th className="px-6 py-4 text-right whitespace-nowrap">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {(() => {
                  const indexOfLastItem = currentPage * itemsPerPage;
                  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
                  const currentVendors = vendors.slice(indexOfFirstItem, indexOfLastItem);

                  return (
                    <>
                      {currentVendors.map((vendor, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-bold text-slate-800">{vendor.vname}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                              vendor.category.includes("IT") ? "bg-blue-50 text-blue-700 border-blue-100" :
                              vendor.category.includes("Raw") ? "bg-amber-50 text-amber-700 border-amber-100" :
                              vendor.category.includes("Office") ? "bg-purple-50 text-purple-700 border-purple-100" :
                              vendor.category.includes("Logistics") ? "bg-emerald-50 text-emerald-700 border-emerald-100" :
                              "bg-slate-50 text-slate-700 border-slate-100"
                            }`}>
                              {vendor.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-700 whitespace-nowrap">
                            {vendor.volume.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 font-bold text-slate-800 whitespace-nowrap">
                            ₹ {vendor.inr.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </td>
                          <td className="px-6 py-4 text-slate-600 hidden md:table-cell max-w-sm whitespace-normal break-words">
                            {vendor.periods}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase border inline-flex items-center gap-1 ${
                              vendor.performance === 'Excellent' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                              vendor.performance === 'Bad' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                              'bg-slate-50 text-slate-700 border-slate-100'
                            }`}>
                              {vendor.performance}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {vendor.trend === 'UP' || vendor.trend === 'UPWARD' ? (
                              <span className="inline-flex items-center gap-1 text-rose-600 bg-rose-50 px-2 py-1 rounded text-xs font-bold border border-rose-100">
                                <TrendingUp className="w-3.5 h-3.5" /> UPWARD
                              </span>
                            ) : vendor.trend === 'DOWN' || vendor.trend === 'DOWNWARD' ? (
                              <span className="inline-flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-xs font-bold border border-emerald-100">
                                <TrendingDown className="w-3.5 h-3.5" /> DOWNWARD
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-blue-600 bg-blue-50 px-2 py-1 rounded text-xs font-bold border border-blue-100">
                                <ArrowRight className="w-3.5 h-3.5" /> STABLE
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => openDetails(vendor.vname)}
                              className="inline-flex items-center justify-center gap-1 text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg transition-colors border border-indigo-100"
                            >
                              Details
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </>
                  );
                })()}
              </tbody>
            </table>
          </div>
          {/* Pagination Controls */}
          {vendors.length > itemsPerPage && (
            <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex items-center justify-between">
              <div className="flex-1 flex justify-between sm:hidden">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="relative inline-flex items-center px-4 py-2 border border-slate-300 text-sm font-semibold rounded-xl text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <button
                  disabled={currentPage === Math.ceil(vendors.length / itemsPerPage)}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(vendors.length / itemsPerPage)))}
                  className="ml-3 relative inline-flex items-center px-4 py-2 border border-slate-300 text-sm font-semibold rounded-xl text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-slate-600">
                    Showing <span className="font-semibold text-slate-800">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
                    <span className="font-semibold text-slate-800">
                      {Math.min(currentPage * itemsPerPage, vendors.length)}
                    </span>{' '}
                    of <span className="font-semibold text-slate-800">{vendors.length}</span> entries
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex rounded-xl shadow-xs -space-x-px" aria-label="Pagination">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      className="relative inline-flex items-center px-3 py-2 rounded-l-xl border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <span className="sr-only">Previous</span>
                      &larr;
                    </button>
                    {Array.from({ length: Math.ceil(vendors.length / itemsPerPage) }, (_, i) => i + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        aria-current={currentPage === pageNum ? "page" : undefined}
                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-semibold transition-colors ${
                          currentPage === pageNum
                            ? "z-10 bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-700"
                            : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                    <button
                      disabled={currentPage === Math.ceil(vendors.length / itemsPerPage)}
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(vendors.length / itemsPerPage)))}
                      className="relative inline-flex items-center px-3 py-2 rounded-r-xl border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <span className="sr-only">Next</span>
                      &rarr;
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Right Side Drawer Modal */}
      {selectedVendor && (
        <>
          {/* Backdrop */}
          <div 
            onClick={closeDetails}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 transition-opacity"
          />
          
          {/* Drawer Panel */}
          <div className="fixed inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl z-50 flex flex-col h-full border-l border-slate-200 animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <Building className="w-5 h-5 text-indigo-600" />
                  {selectedVendor}
                </h2>
                <p className="text-xs text-slate-500 mt-1">Vendor Audit & Compliance Ledger</p>
              </div>
              <button 
                onClick={closeDetails}
                className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1.5 rounded-lg transition-colors border border-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Vendor Top Level Supply History (from main list) */}
              {selectedVendor && vendors.find(v => v.vname === selectedVendor) && (
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <FileText className="w-4 h-4" /> Supply History Summary
                  </h4>
                  <p className="text-sm text-slate-700">
                    {vendors.find(v => v.vname === selectedVendor)?.supply_history}
                  </p>
                </div>
              )}

              {detailsLoading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                </div>
              ) : details ? (
                <>
                  {/* Basic Details Ledger */}
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-100 rounded-xl p-4">
                    <div className="col-span-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Company Profile</div>
                    
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-semibold text-slate-400 block">Address</span>
                        <span className="text-sm font-semibold text-slate-700">{details.vaddress}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <Building className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-semibold text-slate-400 block">City/State</span>
                        <span className="text-sm font-semibold text-slate-700">{details.vcity}, {details.vstate}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 border-t border-slate-150 pt-2 col-span-2"></div>

                    <div>
                      <span className="text-[11px] font-semibold text-slate-400 block">PAN Identifier</span>
                      <span className="text-sm font-bold text-slate-800 font-mono">{details.vPAN}</span>
                    </div>

                    <div>
                      <span className="text-[11px] font-semibold text-slate-400 block">GST Registry</span>
                      <span className="text-sm font-bold text-slate-800 font-mono">{details.vGST}</span>
                    </div>
                  </div>

                  {/* Supply Chronology Comparison */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                      <ShoppingCart className="w-4 h-4 text-indigo-600" />
                      Supply Evolution (Past vs Present)
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Past Ingestions</div>
                        <ul className="space-y-1.5">
                          {details.past_supply.map((item, i) => (
                            <li key={i} className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/20">
                        <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-2">Current Ingestions</div>
                        <ul className="space-y-1.5">
                          {details.present_supply.map((item, i) => (
                            <li key={i} className="text-xs font-semibold text-indigo-900 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Sales Dynamics Trends & Auditing */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-slate-200 flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Sales Trajectory</div>
                        <h4 className="text-lg font-bold text-slate-800 flex items-center gap-1.5">
                          {details.sales_trend_pct >= 0 ? (
                            <>
                              <TrendingUp className="w-5 h-5 text-emerald-600" />
                              <span className="text-emerald-700">Sales Up (+{details.sales_trend_pct}%)</span>
                            </>
                          ) : (
                            <>
                              <TrendingDown className="w-5 h-5 text-rose-600" />
                              <span className="text-rose-700">Sales Down ({details.sales_trend_pct}%)</span>
                            </>
                          )}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                        Evaluated by comparing invoice/PO aggregates over split timestamps.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Audit Risk Score</div>
                        <h4 className="text-lg font-bold text-slate-800 flex items-center gap-1.5">
                          {details.alerts_count > 0 ? (
                            <>
                              <AlertOctagon className="w-5 h-5 text-rose-600 animate-bounce" />
                              <span className="text-rose-700">Risk Flags ({details.alerts_count})</span>
                            </>
                          ) : (
                            <>
                              <Award className="w-5 h-5 text-emerald-600" />
                              <span className="text-emerald-700">Audit Compliant</span>
                            </>
                          )}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                        {details.alerts_count > 0 
                          ? "This vendor has active compliance or pricing anomalies flagged." 
                          : "Company details and contract metrics check out cleanly."}
                      </p>
                    </div>
                  </div>

                  {/* Recent Purchase Orders */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                      <ShoppingCart className="w-4 h-4 text-indigo-600" />
                      Recent Purchase Orders (POs)
                    </h3>
                    <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead className="bg-slate-50 border-b border-slate-100">
                          <tr>
                            <th className="px-4 py-2.5 font-semibold text-slate-500">PO Number</th>
                            <th className="px-4 py-2.5 font-semibold text-slate-500">Quantity</th>
                            <th className="px-4 py-2.5 font-semibold text-slate-500">Expected Delivery</th>
                          </tr>
                        </thead>
                      </table>
                      <div className="max-h-[190px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
                        <table className="w-full text-left text-xs border-collapse">
                          <tbody className="divide-y divide-slate-100">
                            {details.recent_orders.length === 0 ? (
                              <tr>
                                <td colSpan={3} className="px-4 py-6 text-center text-slate-400">No POs recorded for this vendor.</td>
                              </tr>
                            ) : (
                              details.recent_orders.map((po, idx) => (
                                <tr key={idx} className="hover:bg-slate-50">
                                  <td className="px-4 py-2.5 font-bold text-slate-700">{po.po_number}</td>
                                  <td className="px-4 py-2.5 text-slate-600">{po.qty} units</td>
                                  <td className="px-4 py-2.5 text-slate-500">{po.date}</td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                      {details.recent_orders.length > 5 && (
                        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 text-[10px] text-slate-400 text-center font-medium">
                          {details.recent_orders.length} records · scroll to view all
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Recent Invoices */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-indigo-600" />
                      Recent Invoices
                    </h3>
                    <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead className="bg-slate-50 border-b border-slate-100">
                          <tr>
                            <th className="px-4 py-2.5 font-semibold text-slate-500">Invoice No</th>
                            <th className="px-4 py-2.5 font-semibold text-slate-500">Billed Amount</th>
                            <th className="px-4 py-2.5 font-semibold text-slate-500">Invoice Date</th>
                          </tr>
                        </thead>
                      </table>
                      <div className="max-h-[190px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
                        <table className="w-full text-left text-xs border-collapse">
                          <tbody className="divide-y divide-slate-100">
                            {details.recent_invoices.length === 0 ? (
                              <tr>
                                <td colSpan={3} className="px-4 py-6 text-center text-slate-400">No Invoices recorded.</td>
                              </tr>
                            ) : (
                              details.recent_invoices.map((inv, idx) => (
                                <tr key={idx} className="hover:bg-slate-50">
                                  <td className="px-4 py-2.5 font-bold text-slate-700">{inv.invoice_no}</td>
                                  <td className="px-4 py-2.5 font-bold text-slate-800">₹ {inv.amount.toLocaleString('en-IN')}</td>
                                  <td className="px-4 py-2.5 text-slate-500">{inv.date}</td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                      {details.recent_invoices.length > 5 && (
                        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 text-[10px] text-slate-400 text-center font-medium">
                          {details.recent_invoices.length} records · scroll to view all
                        </div>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center text-slate-500">Could not retrieve details.</div>
              )}

              {/* AI Insights at the very bottom */}
              {selectedVendor && vendors.find(v => v.vname === selectedVendor) && (
                <div className="bg-indigo-50/50 border border-indigo-50/80 rounded-xl p-4 flex items-start gap-3">
                  <Brain className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1">AI Insights</h4>
                    <p className="text-sm text-indigo-800 font-medium leading-relaxed">
                      {vendors.find(v => v.vname === selectedVendor)?.insights}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button 
                onClick={closeDetails}
                className="bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all shadow-sm"
              >
                Close Audit Panel
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
