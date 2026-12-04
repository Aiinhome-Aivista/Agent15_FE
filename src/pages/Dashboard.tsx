import React, { useEffect, useState } from 'react';
import { IndianRupee, FileText, Users, AlertCircle, ShieldAlert, BarChart3, PieChart as PieIcon, Activity } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface MetricData {
  total_spend: number;
  total_invoices: number;
  total_vendors: number;
  active_alerts: number;
}

interface AlertData {
  id: number;
  title: string;
  description: string;
  severity: string;
  time: string;
}

interface VendorInsight {
  vname: string;
  category: string;
  volume: number;
  inr: number;
}

const SEVERITY_COLORS: { [key: string]: string } = {
  CRITICAL: '#ef4444', // red-500
  HIGH: '#f97316',     // orange-500
  MEDIUM: '#f59e0b',   // amber-500
  LOW: '#3b82f6',      // blue-500
  DEFAULT: '#64748b'   // slate-500
};

export default function Dashboard() {
  const [metrics, setMetrics] = useState<MetricData>({
    total_spend: 0,
    total_invoices: 0,
    total_vendors: 0,
    active_alerts: 0
  });
  const [alerts, setAlerts] = useState<AlertData[]>([]);
  const [vendorTrends, setVendorTrends] = useState<VendorInsight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch Metrics
        const metricsRes = await fetch(`${import.meta.env.VITE_API_BASE_URL}/dashboard/metrics`);
        const metricsData = await metricsRes.json();
        setMetrics(metricsData);

        // Fetch Alerts
        const alertsRes = await fetch(`${import.meta.env.VITE_API_BASE_URL}/alerts/`);
        const alertsData = await alertsRes.json();
        setAlerts(alertsData);

        // Fetch Vendor Trends for chart aggregations
        const trendsRes = await fetch(`${import.meta.env.VITE_API_BASE_URL}/dashboard/vendor-trends`);
        const trendsData = await trendsRes.json();
        if (Array.isArray(trendsData)) {
          setVendorTrends(trendsData);
        }
      } catch (err) {
        console.error("Failed to load dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 1. Aggregate Spend by Category for Bar Chart
  const categorySpendData = React.useMemo(() => {
    const categoryMap: { [key: string]: number } = {};
    vendorTrends.forEach(v => {
      const cat = v.category || "General Supply";
      categoryMap[cat] = (categoryMap[cat] || 0) + (v.inr || 0);
    });

    return Object.entries(categoryMap).map(([name, spend]) => ({
      name,
      Spend: parseFloat(spend.toFixed(2))
    })).sort((a, b) => b.Spend - a.Spend);
  }, [vendorTrends]);

  // 2. Aggregate Alerts by Severity for Pie Chart
  const alertSeverityData = React.useMemo(() => {
    const severityMap: { [key: string]: number } = {};
    alerts.forEach(a => {
      const sev = (a.severity || "MEDIUM").toUpperCase();
      severityMap[sev] = (severityMap[sev] || 0) + 1;
    });

    return Object.entries(severityMap).map(([name, value]) => ({
      name,
      value
    }));
  }, [alerts]);

  const hasData = metrics.total_spend > 0 || metrics.total_invoices > 0 || vendorTrends.length > 0;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 min-h-screen">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
            <Activity className="w-8 h-8 text-indigo-600 animate-pulse" />
            Spend Analytics Dashboard
          </h1>
          <p className="text-slate-500 mt-1">
            Real-time tracking of procurement spend, vendor categories, and risk compliance metrics.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-40">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      ) : !hasData ? (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-16 text-center max-w-xl mx-auto mt-10">
          <ShieldAlert className="w-16 h-16 text-slate-300 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-slate-700">No Enterprise Data Ingested</h3>
          <p className="text-slate-500 text-sm mt-3 leading-relaxed">
            Connect your systems or upload Vendor Master, Purchase Order, and Invoice datasets in the <strong>Connectors</strong> page to generate graphs, compliance statistics, and AI risk reports.
          </p>
        </div>
      ) : (
        <>
          {/* KPI Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Total Spend Card */}
            <div className="bg-gradient-to-br from-indigo-50/30 to-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Spend</span>
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <IndianRupee className="w-5 h-5" />
                </div>
              </div>
              <div className="text-3xl font-extrabold text-slate-800 tracking-tight mb-1">
                ₹ {metrics.total_spend.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
              </div>
              <div className="text-xs text-indigo-600 font-semibold flex items-center gap-1">
                <span>Enterprise spend analyzed</span>
              </div>
            </div>

            {/* Total Invoices Card */}
            <div className="bg-gradient-to-br from-blue-50/30 to-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Invoices</span>
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <FileText className="w-5 h-5" />
                </div>
              </div>
              <div className="text-3xl font-extrabold text-slate-800 tracking-tight mb-1">
                {metrics.total_invoices.toLocaleString()}
              </div>
              <div className="text-xs text-blue-600 font-semibold">
                Billed invoices records
              </div>
            </div>

            {/* Active Vendors Card */}
            <div className="bg-gradient-to-br from-emerald-50/30 to-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Vendors</span>
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Users className="w-5 h-5" />
                </div>
              </div>
              <div className="text-3xl font-extrabold text-slate-800 tracking-tight mb-1">
                {metrics.total_vendors.toLocaleString()}
              </div>
              <div className="text-xs text-emerald-600 font-semibold">
                Onboarded suppliers
              </div>
            </div>

            {/* Active Alerts Card */}
            <div className="bg-gradient-to-br from-rose-50/30 to-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-rose-200 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Compliance Risks</span>
                <div className="p-2 bg-rose-50 text-rose-600 rounded-xl group-hover:bg-rose-600 group-hover:text-white transition-colors">
                  <AlertCircle className="w-5 h-5" />
                </div>
              </div>
              <div className="text-3xl font-extrabold text-slate-800 tracking-tight mb-1">
                {metrics.active_alerts}
              </div>
              <div className="text-xs text-rose-600 font-semibold">
                Active alerts flagged
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Spend by Category Bar Chart */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col min-h-[420px]">
              <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                <BarChart3 className="w-5 h-5 text-indigo-600" />
                Spend by Category Segment
              </h3>
              <p className="text-xs text-slate-500 mb-6">Distribution of billed amounts across different procurement categories.</p>
              
              {categorySpendData.length === 0 ? (
                <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">
                  No category aggregation available.
                </div>
              ) : (
                <div className="flex-1 w-full min-h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={categorySpendData}
                      margin={{ top: 10, right: 10, left: 10, bottom: 20 }}
                    >
                      <defs>
                        <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.9}/>
                          <stop offset="95%" stopColor="#818cf8" stopOpacity={0.4}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="name" 
                        stroke="#64748b" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false} 
                        dy={10}
                      />
                      <YAxis 
                        stroke="#64748b" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        width={60}
                        tickFormatter={(v) => v >= 1000 ? (v >= 100000 ? `₹${(v / 100000).toFixed(1)}L` : `₹${(v / 1000).toFixed(0)}k`) : `₹${v}`}
                        dx={-5}
                      />
                      <Tooltip 
                        formatter={(value: any) => [`₹ ${Number(value).toLocaleString('en-IN')}`, 'Spend']}
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                        itemStyle={{ color: '#fff', fontSize: '12px' }}
                        labelStyle={{ color: '#94a3b8', fontSize: '10px', fontWeight: 'bold' }}
                      />
                      <Bar 
                        dataKey="Spend" 
                        fill="url(#colorSpend)" 
                        radius={[8, 8, 0, 0]}
                        barSize={32}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* Alert Severity Pie Chart */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col min-h-[420px]">
              <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                <PieIcon className="w-5 h-5 text-indigo-600" />
                Anomaly Risk Distribution
              </h3>
              <p className="text-xs text-slate-500 mb-6">Breakdown of audit flags grouped by compliance severity index.</p>
              
              {alertSeverityData.length === 0 ? (
                <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">
                  No active compliance alerts.
                </div>
              ) : (
                <div className="flex-1 flex flex-col md:flex-row items-center justify-around gap-6">
                  <div className="w-full max-w-[240px] h-[240px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={alertSeverityData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {alertSeverityData.map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={SEVERITY_COLORS[entry.name.toUpperCase()] || SEVERITY_COLORS.DEFAULT} 
                            />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value: any) => [`${value} Alerts`, 'Count']}
                          contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                          itemStyle={{ color: '#fff', fontSize: '12px' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  
                  {/* Legend list */}
                  <div className="space-y-3 shrink-0 min-w-[160px]">
                    {alertSeverityData.map((entry, index) => {
                      const color = SEVERITY_COLORS[entry.name.toUpperCase()] || SEVERITY_COLORS.DEFAULT;
                      return (
                        <div key={index} className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: color }}></span>
                          <span className="text-xs font-bold text-slate-700">{entry.name}</span>
                          <span className="text-xs font-semibold text-slate-400">({entry.value})</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Lower Section: High Risk Alerts */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-500" />
                Active Risk Compliance Log
              </h3>
              <span className="px-2.5 py-0.5 bg-rose-50 text-rose-700 text-xs font-semibold rounded-full border border-rose-100">
                Audited Real-time
              </span>
            </div>
            
            {alerts.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm">
                No active anomaly cases registered in database.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {alerts.slice(0, 6).map(alert => {
                  const color = SEVERITY_COLORS[alert.severity.toUpperCase()] || SEVERITY_COLORS.DEFAULT;
                  return (
                    <div 
                      key={alert.id} 
                      className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{alert.time}</span>
                          <span 
                            className="px-2 py-0.5 rounded text-[9px] font-bold text-white tracking-wide uppercase"
                            style={{ backgroundColor: color }}
                          >
                            {alert.severity}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-850 text-sm mb-1">{alert.title}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{alert.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
