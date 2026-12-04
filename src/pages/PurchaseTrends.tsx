import React, { useEffect, useState } from 'react';
import {
  ShoppingCart,
  History,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Package,
  Activity,
  ChevronDown,
  ChevronUp,
  Tag,
  X,
  Building,
  Brain,
  FileText,
  BarChart3,
  CreditCard
} from 'lucide-react';
import toast from 'react-hot-toast';

interface PurchaseTrend {
  vname: string;
  category: string;
  volume: number;
  insights: string;
  supply_history: string;
  sales_trend_pct: number;
  purchase_history: string;
  past_supply: string[];
  present_supply: string[];
  recent_orders: { po_number: string; qty: number; date: string }[];
  recent_invoices: { invoice_no: string; amount: number; date: string }[];
  previous_orders?: { po_number: string; qty: number; date: string }[];
  previous_invoices?: { invoice_no: string; amount: number; date: string }[];
  recent_spend?: number;
  previous_spend?: number;
  analysis_window?: string;
  deviation?: string;
  price_increases?: string[];
  price_decreases?: string[];
}

export default function PurchaseTrends() {
  const [trends, setTrends] = useState<PurchaseTrend[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedVendor, setExpandedVendor] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/dashboard/purchase-trends`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setTrends(data);
          setCurrentPage(1);
        }
      })
      .catch(err => {
        console.error(err);
        toast.error('Failed to load purchase trends.');
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleExpand = (vname: string) => {
    setExpandedVendor(expandedVendor === vname ? null : vname);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 min-h-screen">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <ShoppingCart className="w-6 h-6 text-indigo-600" />
          Purchase Data Trends
        </h1>
        <p className="text-slate-500 mt-1">
          Track vendor supply history, compare past vs. present purchases, and monitor label changes.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
        </div>
      ) : trends.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 text-center max-w-lg mx-auto">
          <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-700">No Purchase Data Found</h3>
          <p className="text-slate-500 text-sm mt-2">
            Upload purchase orders or wait for the system to process recent transactions.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium whitespace-nowrap">
                <tr>
                  <th className="px-6 py-4">Vendor</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Trend</th>
                  <th className="px-6 py-4 min-w-[320px]">Purchase History</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {(() => {
                  const indexOfLastItem = currentPage * itemsPerPage;
                  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
                  const currentTrends = trends.slice(indexOfFirstItem, indexOfLastItem);

                  return (
                    <>
                      {currentTrends.map((vendor, idx) => (
                        <React.Fragment key={idx}>
                          <tr className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="font-bold text-slate-800">{vendor.vname}</div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200 whitespace-nowrap">
                                {vendor.category}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {vendor.sales_trend_pct > 0 ? (
                                <span className="inline-flex items-center gap-1 text-rose-600 bg-rose-50 px-2 py-1 rounded text-xs font-bold border border-rose-100">
                                  <TrendingUp className="w-3.5 h-3.5" /> UPWARD
                                </span>
                              ) : vendor.sales_trend_pct < 0 ? (
                                <span className="inline-flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-xs font-bold border border-emerald-100">
                                  <TrendingDown className="w-3.5 h-3.5" /> DOWNWARD
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-blue-600 bg-blue-50 px-2 py-1 rounded text-xs font-bold border border-blue-100">
                                  <ArrowRight className="w-3.5 h-3.5" /> STABLE
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 max-w-sm">
                              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                                {vendor.purchase_history || "No transaction history recorded."}
                              </p>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button
                                onClick={() => toggleExpand(vendor.vname)}
                                className="inline-flex items-center justify-center gap-1 text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg transition-colors border border-indigo-100 whitespace-nowrap"
                              >
                                <History className="w-3.5 h-3.5" />
                                {expandedVendor === vendor.vname ? 'Hide' : 'History'}
                              </button>
                            </td>
                          </tr>
                        </React.Fragment>
                      ))}
                    </>
                  );
                })()}
              </tbody>
            </table>
          </div>
          {/* Pagination Controls */}
          {trends.length > itemsPerPage && (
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
                  disabled={currentPage === Math.ceil(trends.length / itemsPerPage)}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(trends.length / itemsPerPage)))}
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
                      {Math.min(currentPage * itemsPerPage, trends.length)}
                    </span>{' '}
                    of <span className="font-semibold text-slate-800">{trends.length}</span> entries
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
                    {Array.from({ length: Math.ceil(trends.length / itemsPerPage) }, (_, i) => i + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        aria-current={currentPage === pageNum ? "page" : undefined}
                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-semibold transition-colors ${currentPage === pageNum
                            ? "z-10 bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-700"
                            : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
                          }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                    <button
                      disabled={currentPage === Math.ceil(trends.length / itemsPerPage)}
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(trends.length / itemsPerPage)))}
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
      {expandedVendor && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setExpandedVendor(null)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 transition-opacity"
          />

          {/* Drawer Panel */}
          <div className="fixed inset-y-0 right-0 w-full max-w-xl bg-white shadow-2xl z-50 flex flex-col h-full border-l border-slate-200 animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <Building className="w-5 h-5 text-indigo-600" />
                  {expandedVendor}
                </h2>
                <p className="text-xs text-slate-500 mt-1">Purchase Order History</p>
              </div>
              <button
                onClick={() => setExpandedVendor(null)}
                className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1.5 rounded-lg transition-colors border border-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {(() => {
                const vendorData = trends.find(v => v.vname === expandedVendor);
                if (!vendorData) return null;

                const yearlyAverage = Math.round(vendorData.volume / 2); // Simple heuristic

                return (
                  <div className="space-y-6">
                    {/* Volume Cards */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center gap-4">
                        <div className="bg-indigo-100 p-2.5 rounded-lg">
                          <Package className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Volume</p>
                          <p className="text-lg font-bold text-slate-800">{vendorData.volume.toLocaleString()} units</p>
                        </div>
                      </div>

                      <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center gap-4">
                        <div className="bg-emerald-100 p-2.5 rounded-lg">
                          <BarChart3 className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Yearly Avg Volume</p>
                          <p className="text-lg font-bold text-slate-800">{yearlyAverage.toLocaleString()} units</p>
                        </div>
                      </div>
                    </div>

                    {/* Material Supply */}
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <FileText className="w-4 h-4" /> Material Supply (History)
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {vendorData.supply_history}
                      </p>
                    </div>

                    {/* PO and Invoice mapping — split into Recent + Previous */}
                    {(() => {
                      const allOrders = vendorData.recent_orders || [];
                      const allInvoices = vendorData.recent_invoices || [];
                      const mid = Math.ceil(allOrders.length / 2);
                      const recentOrders = allOrders.slice(0, mid);
                      const previousOrders = allOrders.slice(mid);
                      const recentInvoices = allInvoices.slice(0, mid);
                      const previousInvoices = allInvoices.slice(mid);

                      const OrderInvoiceTable = ({
                        orders, invoices, label, colorClass
                      }: {
                        orders: typeof allOrders;
                        invoices: typeof allInvoices;
                        label: string;
                        colorClass: string;
                      }) => (
                        <div className="space-y-2">
                          <h3 className={`text-sm font-bold flex items-center gap-1.5 pt-2 ${colorClass === 'indigo' ? 'text-slate-800' : 'text-slate-700'}`}>
                            <History className={`w-4 h-4 ${colorClass === 'indigo' ? 'text-indigo-600' : 'text-amber-500'}`} />
                            {label}
                          </h3>
                          {orders.length > 0 ? (
                            <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                              {/* Sticky header */}
                              <table className="w-full text-left text-xs border-collapse">
                                <thead className={`border-b border-slate-100 ${colorClass === 'indigo' ? 'bg-slate-50' : 'bg-amber-50/60'}`}>
                                  <tr>
                                    <th className="px-4 py-2.5 font-semibold text-slate-500">PO Number</th>
                                    <th className="px-4 py-2.5 font-semibold text-slate-500">PO Qty</th>
                                    <th className={`px-4 py-2.5 font-semibold border-l border-slate-200 ${colorClass === 'indigo' ? 'text-indigo-600 bg-indigo-50/30' : 'text-amber-600 bg-amber-50/40'}`}>Invoice No</th>
                                    <th className={`px-4 py-2.5 font-semibold ${colorClass === 'indigo' ? 'text-indigo-600 bg-indigo-50/30' : 'text-amber-600 bg-amber-50/40'}`}>Billed Amt</th>
                                  </tr>
                                </thead>
                              </table>
                              {/* Scrollable body — ~5 rows */}
                              <div className="max-h-[190px] overflow-y-auto">
                                <table className="w-full text-left text-xs border-collapse">
                                  <tbody className="divide-y divide-slate-100">
                                    {orders.map((po, idx) => {
                                      const inv = invoices[idx];
                                      return (
                                        <tr key={idx} className="hover:bg-slate-50">
                                          <td className="px-4 py-2.5 font-bold text-slate-700">{po.po_number}</td>
                                          <td className="px-4 py-2.5 text-slate-600">{po.qty} units</td>
                                          <td className={`px-4 py-2.5 font-medium border-l border-slate-100 ${colorClass === 'indigo' ? 'text-slate-700 bg-indigo-50/10' : 'text-slate-700 bg-amber-50/10'}`}>
                                            {inv ? inv.invoice_no : <span className="text-slate-400 italic">Pending</span>}
                                          </td>
                                          <td className={`px-4 py-2.5 font-bold ${colorClass === 'indigo' ? 'text-slate-800 bg-indigo-50/10' : 'text-slate-700 bg-amber-50/10'}`}>
                                            {inv ? `₹ ${inv.amount.toLocaleString('en-IN')}` : <span className="text-slate-400 italic">-</span>}
                                          </td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>
                              </div>
                              {orders.length > 5 && (
                                <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 text-[10px] text-slate-400 text-center font-medium">
                                  {orders.length} records · scroll to view all
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="text-center p-6 border border-dashed border-slate-200 rounded-xl bg-slate-50 text-slate-400 text-xs">
                              No records found.
                            </div>
                          )}
                        </div>
                      );

                      return (
                        <>
                          <OrderInvoiceTable
                            orders={recentOrders}
                            invoices={recentInvoices}
                            label="Recent Orders vs Invoices"
                            colorClass="indigo"
                          />
                          <OrderInvoiceTable
                            orders={previousOrders}
                            invoices={previousInvoices}
                            label="Previous Orders vs Invoices"
                            colorClass="amber"
                          />
                        </>
                      );
                    })()}

                    {/* Price Deviation Analysis */}
                    {((vendorData.price_increases && vendorData.price_increases.length > 0) || 
                      (vendorData.price_decreases && vendorData.price_decreases.length > 0)) ? (
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3">
                        <TrendingUp className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                        <div className="w-full">
                          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Price Deviation Analysis</h4>
                          
                          <div className="space-y-2">
                            {vendorData.price_increases && vendorData.price_increases.length > 0 && (
                              <div className="bg-rose-50/50 border border-rose-100 rounded-lg p-2.5">
                                <span className="text-xs font-bold text-rose-700 mb-1 block">Price Increases (Hikes)</span>
                                <ul className="text-sm font-medium text-rose-600 space-y-1 ml-4 list-disc marker:text-rose-400">
                                  {vendorData.price_increases.map((inc, i) => <li key={i}>{inc}</li>)}
                                </ul>
                              </div>
                            )}
                            
                            {vendorData.price_decreases && vendorData.price_decreases.length > 0 && (
                              <div className="bg-emerald-50/50 border border-emerald-100 rounded-lg p-2.5">
                                <span className="text-xs font-bold text-emerald-700 mb-1 block">Price Decreases (Drops)</span>
                                <ul className="text-sm font-medium text-emerald-600 space-y-1 ml-4 list-disc marker:text-emerald-400">
                                  {vendorData.price_decreases.map((dec, i) => <li key={i}>{dec}</li>)}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-4 flex items-start gap-3">
                        <TrendingUp className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-1">Price Deviation Analysis</h4>
                          <p className="text-sm text-amber-800 font-medium leading-relaxed">
                            {vendorData.deviation || "No significant price deviation detected."}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* AI Insights */}
                    <div className="bg-indigo-50/50 border border-indigo-50/80 rounded-xl p-4 flex items-start gap-3">
                      <Brain className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1">AI Insights</h4>
                        <p className="text-sm text-indigo-800 font-medium leading-relaxed">
                          {vendorData.insights}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setExpandedVendor(null)}
                className="bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all shadow-sm"
              >
                Close Panel
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
