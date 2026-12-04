import React, { useState, useEffect } from 'react';
import { UploadCloud, FileSpreadsheet, Loader2, Plus, X, Search, BrainCircuit, CheckCircle, AlertTriangle } from 'lucide-react';
import { useDropzone, FileRejection } from 'react-dropzone';
import toast from 'react-hot-toast';

export default function Connectors() {
  const [isUploading, setIsUploading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string, type: string, time: string, status?: string }[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const MAX_SIZE = 50 * 1024 * 1024;

  const fetchFiles = () => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/upload/`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setUploadedFiles(data);
        }
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const onDrop = async (acceptedFiles: File[], fileRejections: FileRejection[]) => {
    if (fileRejections.length > 0) {
      toast.error('File too large or invalid format.');
      return;
    }
    if (acceptedFiles.length === 0) return;

    setIsUploading(true);

    const formData = new FormData();
    acceptedFiles.forEach(file => {
      formData.append('files', file);
    });

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/upload/`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload CSV files');
      }

      const data = await response.json();
      
      // Notify details
      data.files.forEach((f: any) => {
        if (f.status === 'success') {
          toast.success(`${f.filename} classified as ${f.table_type.replace('_', ' ').toUpperCase()}!`);
        } else {
          toast.error(`${f.filename} failed: ${f.message}`);
        }
      });
      
      fetchFiles();
      setShowModal(false);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/csv': ['.csv'] },
    maxSize: MAX_SIZE,
    multiple: true,
    disabled: isUploading
  });

  const filteredFiles = uploadedFiles.filter(file => 
    file.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    file.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filteredFiles.length / ITEMS_PER_PAGE));
  const paginatedFiles = filteredFiles.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // Reset to page 1 when search changes
  const handleSearch = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">

      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Data Connectors</h1>
          <p className="text-slate-500">Upload CSV files. Mistral AI will automatically detect and map schema types.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search datasets..." 
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-9 pr-4 py-2 border-2 border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 transition-colors w-64"
            />
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
          >
            <Plus className="w-5 h-5" />
            Upload Datasets
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">File Name</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">AI Classification</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Upload Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredFiles.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-16 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center">
                    <FileSpreadsheet className="w-12 h-12 text-slate-200 mb-3" />
                    <p className="font-medium text-slate-600">No datasets found.</p>
                    {searchQuery ? <p className="text-sm mt-1">Try adjusting your search query.</p> : <p className="text-sm mt-1">Click 'Upload Datasets' to begin.</p>}
                  </div>
                </td>
              </tr>
            ) : (
              paginatedFiles.map((file, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-indigo-100 text-indigo-600 flex items-center justify-center">
                      <FileSpreadsheet className="w-4 h-4" />
                    </div>
                    <span className="font-semibold text-slate-800">{file.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold capitalize border ${
                      file.type === 'vendor_master' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                      file.type === 'purchase_orders' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' :
                      file.type === 'purchase_invoices' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                      file.type === 'requisitions' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                      'bg-slate-100 text-slate-700 border-slate-200'
                    }`}>
                      <BrainCircuit className="w-3.5 h-3.5" />
                      {file.type.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-emerald-600">
                      <CheckCircle className="w-4 h-4" />
                      Processed & Mapped
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{file.time}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {filteredFiles.length > ITEMS_PER_PAGE && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/50">
            <span className="text-sm text-slate-500">
              Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filteredFiles.length)} of {filteredFiles.length} datasets
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                ← Prev
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1)
                .filter(page => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1)
                .reduce<(number | string)[]>((acc, page, i, arr) => {
                  if (i > 0 && (page as number) - (arr[i - 1] as number) > 1) acc.push('...');
                  acc.push(page);
                  return acc;
                }, [])
                .map((item, idx) =>
                  item === '...' ? (
                    <span key={`ellipsis-${idx}`} className="px-2 text-slate-400">…</span>
                  ) : (
                    <button
                      key={item}
                      onClick={() => setCurrentPage(item as number)}
                      className={`w-8 h-8 rounded-md text-sm font-medium transition-colors ${
                        currentPage === item
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h2 className="text-xl font-bold text-slate-800">Upload Multiple Datasets</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1 rounded-md transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-start gap-3">
                <BrainCircuit className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-indigo-900">AI Auto-Classification Enabled</h4>
                  <p className="text-xs text-indigo-700 mt-1 leading-relaxed">
                    Drop one or multiple files below. Mistral AI will analyze the columns and sample data, classify the table schema, and insert records automatically.
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Upload CSV Files</label>
                <div
                  {...getRootProps()}
                  className={`flex flex-col items-center justify-center p-10 rounded-xl border-2 border-dashed transition-colors
                    ${isDragActive ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-300 bg-slate-50 hover:border-indigo-400 hover:bg-slate-100'}
                    ${isUploading ? 'opacity-50 pointer-events-none' : 'cursor-pointer'}
                  `}
                >
                  <input {...getInputProps()} />
                  {isUploading ? (
                    <div className="flex flex-col items-center text-indigo-600">
                      <Loader2 className="w-10 h-10 animate-spin mb-3" />
                      <span className="font-bold">AI Classifying & Ingesting Files...</span>
                      <p className="text-xs text-slate-400 mt-1">Calling Mistral AI to map column schemas</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-slate-500 text-center">
                      <UploadCloud className="w-10 h-10 mb-3 text-slate-400" />
                      <p className="font-semibold text-slate-700 mb-1">Click to browse or drag files here</p>
                      <p className="text-xs">Supports multiple CSV files (Max 50MB each)</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/50">
              <button
                onClick={() => setShowModal(false)}
                className="px-5 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
                disabled={isUploading}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
