import React, { useEffect, useState } from 'react';
import { 
  BellRing, 
  Mail, 
  Send,
  ChevronRight,
  ChevronDown,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import toast from 'react-hot-toast';

interface EmailLog {
  id: number;
  recipient: string;
  topic: string;
  body: string;
  sent_at: string;
}

export default function Alerts() {
  const [emails, setEmails] = useState<EmailLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedEmailId, setExpandedEmailId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const itemsPerPage = 10;

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/dashboard/emails`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setEmails(data);
          setCurrentPage(1);
        }
      })
      .catch(err => {
        console.error(err);
        toast.error('Failed to load email logs.');
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleExpand = (id: number) => {
    setExpandedEmailId(expandedEmailId === id ? null : id);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 min-h-screen">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <BellRing className="w-6 h-6 text-indigo-600 animate-pulse" />
          Escalations
        </h1>
        <p className="text-slate-500 mt-1">
          View system escalations and the history of automatically sent manager emails.
        </p>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Mail className="w-5 h-5 text-slate-400" />
          Escalation Email Log
        </h2>
        
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
          </div>
        ) : emails.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 text-center max-w-lg mx-auto">
            <Send className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-700">No Emails Sent</h3>
            <p className="text-slate-500 text-sm mt-2">
              No escalation emails have been sent to managers yet.
            </p>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
                  <tr>
                    <th className="px-6 py-4 w-12 text-center"></th>
                    <th className="px-6 py-4">Recipient</th>
                    <th className="px-6 py-4">Subject</th>
                    <th 
                      className="px-6 py-4 whitespace-nowrap cursor-pointer hover:text-indigo-600 transition-colors select-none"
                      onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
                    >
                      <div className="flex items-center gap-2">
                        Sent At
                        {sortOrder === 'desc' ? (
                          <ArrowDown className="w-4 h-4" />
                        ) : (
                          <ArrowUp className="w-4 h-4" />
                        )}
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {(() => {
                    // Sort emails first
                    const sortedEmails = [...emails].sort((a, b) => {
                      const dateA = new Date(a.sent_at).getTime();
                      const dateB = new Date(b.sent_at).getTime();
                      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
                    });

                    const indexOfLastItem = currentPage * itemsPerPage;
                    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
                    const currentEmails = sortedEmails.slice(indexOfFirstItem, indexOfLastItem);

                    return (
                      <>
                        {currentEmails.map((email) => {
                          const isExpanded = expandedEmailId === email.id;
                          return (
                            <React.Fragment key={email.id}>
                              {/* Summary Row */}
                              <tr 
                                onClick={() => toggleExpand(email.id)}
                                className="hover:bg-slate-50 cursor-pointer transition-colors"
                              >
                                <td className="px-6 py-4 text-center">
                                  <span className="text-slate-400 inline-flex items-center justify-center">
                                    {isExpanded ? (
                                      <ChevronDown className="w-4 h-4 text-indigo-600" />
                                    ) : (
                                      <ChevronRight className="w-4 h-4" />
                                    )}
                                  </span>
                                </td>
                                <td className="px-6 py-4 font-semibold text-indigo-700">
                                  {email.recipient}
                                </td>
                                <td className="px-6 py-4 text-slate-750 font-bold max-w-md truncate">
                                  {email.topic}
                                </td>
                                <td className="px-6 py-4 text-slate-500 whitespace-nowrap font-medium">
                                  {new Date(email.sent_at).toLocaleString()}
                                </td>
                              </tr>
                              
                              {/* Expanded Detail Row */}
                              {isExpanded && (
                                <tr className="bg-slate-50/30">
                                  <td colSpan={4} className="px-6 py-4 border-t border-slate-100">
                                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs animate-in slide-in-from-top-2 duration-200">
                                      <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
                                        <div className="flex items-center gap-2">
                                          <Mail className="w-4 h-4 text-indigo-500" />
                                          <span className="text-xs font-bold text-slate-450 uppercase tracking-wider">Email Communication Body</span>
                                        </div>
                                        <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-100 text-[10px] font-bold uppercase rounded-full">
                                          Escalation System
                                        </span>
                                      </div>
                                      <pre className="text-sm text-slate-600 whitespace-pre-wrap font-sans leading-relaxed bg-slate-50/50 p-4 rounded-lg border border-slate-200">
                                        {email.body}
                                      </pre>
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </>
                    );
                  })()}
                </tbody>
              </table>
            </div>
            {/* Pagination Controls */}
            {emails.length > itemsPerPage && (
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
                    disabled={currentPage === Math.ceil(emails.length / itemsPerPage)}
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(emails.length / itemsPerPage)))}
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
                        {Math.min(currentPage * itemsPerPage, emails.length)}
                      </span>{' '}
                      of <span className="font-semibold text-slate-800">{emails.length}</span> entries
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
                      {Array.from({ length: Math.ceil(emails.length / itemsPerPage) }, (_, i) => i + 1).map((pageNum) => (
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
                        disabled={currentPage === Math.ceil(emails.length / itemsPerPage)}
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(emails.length / itemsPerPage)))}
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
      </div>
    </div>
  );
}
