/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  User, 
  Briefcase, 
  Building2, 
  IndianRupee, 
  Calendar, 
  Printer, 
  Download, 
  Plus, 
  Trash2, 
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Moon,
  Sun,
  ZoomIn,
  ZoomOut,
  Copy,
  Mail,
  ChevronDown,
  Maximize2,
  Check,
  Info,
  Upload,
  Image as ImageIcon
} from 'lucide-react';
import { ProposalData, CommercialItem, TimelineItem, SecurityGap } from './types';

// --- Custom Components ---

const Logo = ({ src }: { src?: string }) => (
  <div className="flex items-center gap-3">
    <div className="relative w-12 h-12 flex items-center justify-center">
      <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-indigo-700 rounded-xl rotate-6 opacity-20"></div>
      <div className="absolute inset-0 bg-linear-to-br from-blue-600 to-indigo-800 rounded-xl shadow-lg flex items-center justify-center overflow-hidden">
        {src ? (
          <img src={src} alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        ) : (
          <svg viewBox="0 0 100 100" className="w-8 h-8 fill-white">
            <path d="M30 20 L70 20 L70 35 L50 35 L50 65 L70 65 L70 80 L30 80 Z" />
            <path d="M45 40 L55 40 L55 60 L45 60 Z" opacity="0.5" />
          </svg>
        )}
      </div>
    </div>
    <div className="flex flex-col">
      <h1 className="text-xl font-extrabold tracking-tight text-white leading-none">CAP SOLUTIONS</h1>
      <p className="text-[10px] text-blue-300 font-medium uppercase tracking-[0.2em] mt-1">Intelligent Solutions. Trusted Delivery.</p>
    </div>
  </div>
);

const FloatingInput = ({ 
  label, 
  icon: Icon, 
  value, 
  onChange, 
  type = "text", 
  textarea = false 
}: { 
  label: string, 
  icon: any, 
  value: string, 
  onChange: (val: string) => void, 
  type?: string, 
  textarea?: boolean 
}) => {
  const [isFocused, setIsFocused] = useState(false);
  
  return (
    <div className="relative group">
      <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${isFocused ? 'text-blue-500' : 'text-slate-400 dark:text-slate-500'}`}>
        <Icon className="w-4 h-4" />
      </div>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`w-full pl-12 pr-4 pt-6 pb-2 bg-slate-50 dark:bg-navy-900/50 border-2 rounded-xl outline-none transition-all resize-none min-h-[100px] text-slate-900 dark:text-white ${isFocused ? 'border-blue-500 ring-4 ring-blue-500/10' : 'border-slate-200 dark:border-white/10'}`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`w-full pl-12 pr-4 pt-6 pb-2 bg-slate-50 dark:bg-navy-900/50 border-2 rounded-xl outline-none transition-all text-slate-900 dark:text-white ${isFocused ? 'border-blue-500 ring-4 ring-blue-500/10' : 'border-slate-200 dark:border-white/10'}`}
        />
      )}
      <label className={`absolute left-12 transition-all duration-300 pointer-events-none ${isFocused || value ? 'top-2 text-[10px] font-bold text-blue-500 uppercase tracking-wider' : 'top-1/2 -translate-y-1/2 text-sm text-slate-400 dark:text-slate-500'}`}>
        {label}
      </label>
    </div>
  );
};

const Toast = ({ message, visible, onHide }: { message: string, visible: boolean, onHide: () => void }) => {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onHide, 3000);
      return () => clearTimeout(timer);
    }
  }, [visible, onHide]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-navy-950 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-white/10"
        >
          <div className="bg-emerald-500 p-1 rounded-full">
            <Check className="w-3 h-3 text-white" />
          </div>
          <span className="text-sm font-medium">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [data, setData] = useState<ProposalData>({
    customerName: 'Mr. Vikas Arya',
    designation: 'Secretary',
    company: 'DAV Group of Schools',
    subject: 'Proposal for Strengthening Website Security – DAV Chennai Website',
    commercials: [
      { label: 'Detailed Security Testing', amount: 15000 },
      { label: 'Fixing of Issues', amount: 35000 },
      { label: 'Deployment Support', amount: 10000 },
    ],
    timelines: [
      { label: 'Security Testing', days: 3 },
      { label: 'Fix Implementation', days: 7 },
      { label: 'Deployment & Validation', days: 2 },
    ],
    securityGaps: [
      { label: 'Strict-Transport-Security', severity: 'critical' },
      { label: 'Content-Security-Policy', severity: 'critical' },
      { label: 'X-Frame-Options', severity: 'moderate' },
      { label: 'Referrer-Policy', severity: 'low' },
      { label: 'Permissions-Policy', severity: 'low' },
    ],
    scopeOfWork: [
      'Detailed cyber security testing by analysing the website codebase for security header-related vulnerabilities across affected pages',
      'Fixing of identified issues by implementing required security headers and ensuring compatibility with the existing setup',
      'Deployment support including implementation of fixes and validation after deployment'
    ],
    notInScope: [
      'Website development or UI/UX changes'
    ],
    signOffConditions: [
      'All six critical security headers will be implemented and validated using recognized tools such as SecurityHeaders.com'
    ],
    requirements: [
      'Access to website source code or server configuration'
    ],
    confidentiality: 'We are open to executing a Non-Disclosure Agreement. If required, our resource can work from DAV premises to ensure that the source code remains entirely within your environment.',
    paymentTerms: 'Payment to be made within two weeks from completion of work.',
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
  });

  const [activeTab, setActiveTab] = useState<'details' | 'scope' | 'commercials' | 'timelines'>('details');
  const [darkMode, setDarkMode] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [paperFormat, setPaperFormat] = useState<'A4' | 'Letter'>('A4');
  const [toast, setToast] = useState({ visible: false, message: '' });
  const [showExportOptions, setShowExportOptions] = useState(false);

  const showToast = (message: string) => {
    setToast({ visible: true, message });
  };

  useEffect(() => {
    // Auto-save simulation
    const timer = setTimeout(() => {
      if (data.customerName) showToast("Proposal auto-saved");
    }, 1000);
    return () => clearTimeout(timer);
  }, [data]);

  const handlePrint = () => {
    window.print();
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast("Link copied to clipboard");
  };

  const updateCommercial = (index: number, field: keyof CommercialItem, value: string | number) => {
    const newCommercials = [...data.commercials];
    newCommercials[index] = { ...newCommercials[index], [field]: value };
    setData({ ...data, commercials: newCommercials });
  };

  const updateTimeline = (index: number, field: keyof TimelineItem, value: string | number) => {
    const newTimelines = [...data.timelines];
    newTimelines[index] = { ...newTimelines[index], [field]: value };
    setData({ ...data, timelines: newTimelines });
  };

  const addCommercial = () => {
    setData({
      ...data,
      commercials: [...data.commercials, { label: 'New Item', amount: 0 }]
    });
  };

  const removeCommercial = (index: number) => {
    const newCommercials = data.commercials.filter((_, i) => i !== index);
    setData({ ...data, commercials: newCommercials });
  };

  const addTimeline = () => {
    setData({
      ...data,
      timelines: [...data.timelines, { label: 'New Phase', days: 0 }]
    });
  };

  const removeTimeline = (index: number) => {
    const newTimelines = data.timelines.filter((_, i) => i !== index);
    setData({ ...data, timelines: newTimelines });
  };

  const totalAmount = data.commercials.reduce((sum, item) => sum + Number(item.amount), 0);

  // Progress Calculation
  const getProgress = () => {
    let score = 0;
    if (data.customerName && data.company && data.subject) score += 1;
    if (data.commercials.length > 0) score += 1;
    if (data.timelines.length > 0) score += 1;
    return score;
  };

  const progress = getProgress();
  const isDraft = progress < 3;

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({ ...data, logo: reader.result as string });
        setToast({ message: 'Logo uploaded successfully!', visible: true });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className={`min-h-screen flex print:block print:bg-white ${darkMode ? 'dark bg-navy-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      {/* Sidebar - Form Area */}
      <aside className="w-full lg:w-[450px] xl:w-[500px] h-screen sticky top-0 bg-navy-950 border-r border-white/10 flex flex-col z-20 print:hidden overflow-hidden">
        <div className="p-8 border-b border-white/5">
          <Logo src={data.logo} />
          
          <div className="mt-8 space-y-2">
            <div className="flex justify-between items-end mb-2">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Completion Status</span>
              <span className="text-xs font-bold text-white">{progress} of 3 sections filled</span>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(progress / 3) * 100}%` }}
                className="h-full bg-linear-to-r from-blue-400 to-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Form Tabs */}
        <div className="px-8 py-4 bg-white/5">
          <div className="flex p-1 bg-navy-950/50 rounded-xl border border-white/5">
            {(['details', 'scope', 'commercials', 'timelines'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 text-[10px] font-extrabold uppercase tracking-widest rounded-lg transition-all duration-300 ${activeTab === tab ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:text-slate-300'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Form Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            {activeTab === 'details' && (
              <motion.div 
                key="details"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <FloatingInput 
                  label="Customer Name" 
                  icon={User} 
                  value={data.customerName} 
                  onChange={(val) => setData({ ...data, customerName: val })} 
                />
                <FloatingInput 
                  label="Designation" 
                  icon={Briefcase} 
                  value={data.designation} 
                  onChange={(val) => setData({ ...data, designation: val })} 
                />
                <FloatingInput 
                  label="Company" 
                  icon={Building2} 
                  value={data.company} 
                  onChange={(val) => setData({ ...data, company: val })} 
                />
                <FloatingInput 
                  label="Subject" 
                  icon={FileText} 
                  value={data.subject} 
                  onChange={(val) => setData({ ...data, subject: val })} 
                  textarea 
                />

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-blue-400 uppercase tracking-widest ml-1">Company Logo</label>
                  <div className="relative group">
                    <input
                      type="file"
                      id="logo-upload"
                      className="hidden"
                      accept="image/*"
                      onChange={handleLogoUpload}
                    />
                    <label 
                      htmlFor="logo-upload"
                      className="flex flex-col items-center justify-center w-full h-32 bg-navy-900/50 border-2 border-dashed border-white/10 rounded-2xl cursor-pointer hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group"
                    >
                      {data.logo ? (
                        <div className="relative w-full h-full p-2">
                          <img src={data.logo} alt="Uploaded Logo" className="w-full h-full object-contain rounded-lg" referrerPolicy="no-referrer" />
                          <div className="absolute inset-0 bg-navy-950/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-lg">
                            <Upload className="w-6 h-6 text-white" />
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <div className="p-3 bg-white/5 rounded-xl group-hover:bg-blue-500/20 transition-colors">
                            <Upload className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
                          </div>
                          <span className="text-xs font-bold text-slate-500 group-hover:text-blue-400 uppercase tracking-widest">Upload Logo</span>
                        </div>
                      )}
                    </label>
                    {data.logo && (
                      <button 
                        onClick={() => setData({ ...data, logo: undefined })}
                        className="absolute -top-2 -right-2 p-1.5 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'scope' && (
              <motion.div 
                key="scope"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-blue-400 uppercase tracking-widest ml-1">Scope of Work</label>
                  {data.scopeOfWork.map((item, i) => (
                    <div key={i} className="flex gap-2">
                      <FloatingInput 
                        label={`Item ${i + 1}`} 
                        icon={CheckCircle2} 
                        value={item} 
                        onChange={(val) => {
                          const newScope = [...data.scopeOfWork];
                          newScope[i] = val;
                          setData({ ...data, scopeOfWork: newScope });
                        }} 
                      />
                      <button onClick={() => setData({ ...data, scopeOfWork: data.scopeOfWork.filter((_, idx) => idx !== i) })} className="text-slate-500 hover:text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <button onClick={() => setData({ ...data, scopeOfWork: [...data.scopeOfWork, ''] })} className="w-full py-2 border-2 border-dashed border-white/10 rounded-xl text-slate-500 hover:text-blue-400 hover:border-blue-500/50 text-[10px] font-bold uppercase tracking-widest">
                    Add Scope Item
                  </button>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-blue-400 uppercase tracking-widest ml-1">Not in Scope</label>
                  {data.notInScope.map((item, i) => (
                    <div key={i} className="flex gap-2">
                      <FloatingInput 
                        label={`Item ${i + 1}`} 
                        icon={AlertCircle} 
                        value={item} 
                        onChange={(val) => {
                          const newItems = [...data.notInScope];
                          newItems[i] = val;
                          setData({ ...data, notInScope: newItems });
                        }} 
                      />
                      <button onClick={() => setData({ ...data, notInScope: data.notInScope.filter((_, idx) => idx !== i) })} className="text-slate-500 hover:text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <button onClick={() => setData({ ...data, notInScope: [...data.notInScope, ''] })} className="w-full py-2 border-2 border-dashed border-white/10 rounded-xl text-slate-500 hover:text-blue-400 hover:border-blue-500/50 text-[10px] font-bold uppercase tracking-widest">
                    Add Not-in-Scope Item
                  </button>
                </div>

                <FloatingInput 
                  label="Data Confidentiality" 
                  icon={ShieldCheck} 
                  value={data.confidentiality} 
                  onChange={(val) => setData({ ...data, confidentiality: val })} 
                  textarea
                />
                <FloatingInput 
                  label="Payment Terms" 
                  icon={IndianRupee} 
                  value={data.paymentTerms} 
                  onChange={(val) => setData({ ...data, paymentTerms: val })} 
                  textarea
                />
              </motion.div>
            )}

            {activeTab === 'commercials' && (
              <motion.div 
                key="commercials"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4"
              >
                {data.commercials.map((item, index) => (
                  <div key={index} className="bg-navy-900/40 p-4 rounded-2xl border border-white/10 space-y-4 group hover:border-blue-500/30 transition-colors">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Item #{index + 1}</span>
                      <button onClick={() => removeCommercial(index)} className="text-slate-500 hover:text-red-400 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <FloatingInput 
                      label="Description" 
                      icon={FileText} 
                      value={item.label} 
                      onChange={(val) => updateCommercial(index, 'label', val)} 
                    />
                    <FloatingInput 
                      label="Amount (₹)" 
                      icon={IndianRupee} 
                      value={item.amount.toString()} 
                      onChange={(val) => updateCommercial(index, 'amount', Number(val))} 
                      type="number"
                    />
                  </div>
                ))}
                <button 
                  onClick={addCommercial}
                  className="w-full py-4 border-2 border-dashed border-white/10 rounded-2xl text-slate-400 hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest"
                >
                  <Plus className="w-4 h-4" /> Add Item
                </button>
              </motion.div>
            )}

            {activeTab === 'timelines' && (
              <motion.div 
                key="timelines"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4"
              >
                {data.timelines.map((item, index) => (
                  <div key={index} className="bg-navy-900/40 p-4 rounded-2xl border border-white/10 space-y-4 group hover:border-blue-500/30 transition-colors">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Phase #{index + 1}</span>
                      <button onClick={() => removeTimeline(index)} className="text-slate-500 hover:text-red-400 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <FloatingInput 
                      label="Phase Name" 
                      icon={Calendar} 
                      value={item.label} 
                      onChange={(val) => updateTimeline(index, 'label', val)} 
                    />
                    <FloatingInput 
                      label="Duration (Days)" 
                      icon={Calendar} 
                      value={item.days.toString()} 
                      onChange={(val) => updateTimeline(index, 'days', Number(val))} 
                      type="number"
                    />
                  </div>
                ))}
                <button 
                  onClick={addTimeline}
                  className="w-full py-4 border-2 border-dashed border-white/10 rounded-2xl text-slate-400 hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest"
                >
                  <Plus className="w-4 h-4" /> Add Phase
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Summary Card */}
        <div className="p-8 bg-navy-900/80 border-t border-white/5">
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-linear-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-[10px] font-bold uppercase tracking-widest mb-1">Total Investment</p>
                  <h3 className="text-3xl font-black">₹ {totalAmount.toLocaleString('en-IN')}</h3>
                </div>
                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                  <IndianRupee className="w-8 h-8" />
                </div>
              </div>
              
              {/* Tooltip on hover */}
              <div className="mt-4 pt-4 border-t border-white/10 hidden group-hover:block animate-in fade-in slide-in-from-top-2">
                <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-2">Breakdown</p>
                <div className="space-y-1">
                  {data.commercials.map((c, i) => (
                    <div key={i} className="flex justify-between text-[10px]">
                      <span className="opacity-80">{c.label}</span>
                      <span className="font-bold">₹{c.amount.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content - Preview Area */}
      <main className="flex-1 h-screen flex flex-col relative overflow-hidden print:h-auto print:overflow-visible">
        {/* Header */}
        <header className="h-20 bg-white dark:bg-navy-950 border-b border-slate-200 dark:border-white/10 px-8 flex items-center justify-between z-10 print:hidden">
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-slate-100 dark:bg-navy-900 p-1 rounded-lg">
              <button 
                onClick={() => setDarkMode(false)}
                className={`p-2 rounded-md transition-all ${!darkMode ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400 hover:text-white'}`}
              >
                <Sun className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setDarkMode(true)}
                className={`p-2 rounded-md transition-all ${darkMode ? 'bg-navy-800 shadow-sm text-blue-400' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <Moon className="w-4 h-4" />
              </button>
            </div>
            <div className="h-6 w-px bg-slate-200 dark:bg-white/10 mx-2"></div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Preview
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button 
                onClick={() => setShowExportOptions(!showExportOptions)}
                className="flex items-center gap-3 bg-navy-950 dark:bg-blue-600 hover:bg-navy-900 dark:hover:bg-blue-700 text-white px-6 py-2.5 rounded-full transition-all shadow-lg shadow-blue-500/20 active:scale-95 group"
              >
                <Download className="w-4 h-4" />
                <span className="text-sm font-bold">Export Proposal</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showExportOptions ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {showExportOptions && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-navy-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10 overflow-hidden py-2"
                  >
                    <button onClick={handlePrint} className="w-full px-4 py-3 text-left text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 flex items-center gap-3 transition-colors">
                      <Printer className="w-4 h-4 text-blue-500" /> Download PDF
                    </button>
                    <button className="w-full px-4 py-3 text-left text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 flex items-center gap-3 transition-colors">
                      <Mail className="w-4 h-4 text-blue-500" /> Send via Email
                    </button>
                    <button onClick={copyLink} className="w-full px-4 py-3 text-left text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 flex items-center gap-3 transition-colors">
                      <Copy className="w-4 h-4 text-blue-500" /> Copy as Link
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Preview Toolbar */}
        <div className="bg-slate-50 dark:bg-navy-900/50 px-8 py-3 border-b border-slate-200 dark:border-white/10 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-lg p-1">
              <button onClick={() => setZoom(Math.max(0.5, zoom - 0.1))} className="p-1.5 hover:bg-slate-100 dark:hover:bg-white/5 rounded transition-colors">
                <ZoomOut className="w-4 h-4 text-slate-500" />
              </button>
              <span className="px-3 text-xs font-bold text-slate-600 dark:text-slate-400 w-12 text-center">{Math.round(zoom * 100)}%</span>
              <button onClick={() => setZoom(Math.min(1.5, zoom + 0.1))} className="p-1.5 hover:bg-slate-100 dark:hover:bg-white/5 rounded transition-colors">
                <ZoomIn className="w-4 h-4 text-slate-500" />
              </button>
            </div>
            <div className="flex items-center bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-lg p-1">
              <button 
                onClick={() => setPaperFormat('A4')}
                className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded transition-all ${paperFormat === 'A4' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
              >
                A4
              </button>
              <button 
                onClick={() => setPaperFormat('Letter')}
                className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded transition-all ${paperFormat === 'Letter' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
              >
                Letter
              </button>
            </div>
          </div>
          
          <button onClick={copyLink} className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
            <Copy className="w-3 h-3" /> Copy Share Link
          </button>
        </div>

        {/* Document Preview Area */}
        <div className="flex-1 overflow-auto p-12 bg-slate-200 dark:bg-navy-900/30 flex justify-center custom-scrollbar print:block print:p-0 print:bg-white print:overflow-visible">
          <div 
            style={{ 
              transform: `scale(${zoom})`, 
              transformOrigin: 'top center',
              width: paperFormat === 'A4' ? '210mm' : '215.9mm',
              minHeight: paperFormat === 'A4' ? '297mm' : '279.4mm'
            }}
            className="bg-white shadow-2xl relative print:shadow-none print:transform-none print:w-full print:min-h-0 mb-20 flex flex-col print:block"
          >
            {/* Watermark */}
            {isDraft && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-0">
                <div className="text-[150px] font-black text-slate-100 rotate-45 select-none opacity-40">
                  DRAFT
                </div>
              </div>
            )}

            {/* Force light theme for document content always */}
            <div className="p-[25mm] relative z-10 text-slate-900 font-sans flex-1 flex flex-col print:block print:p-0 bg-white">
              <table className="w-full border-collapse">
                <thead className="hidden print:table-header-group">
                  <tr>
                    <td>
                      <div className="relative mb-8 pb-6 border-b-2 border-slate-900">
                        <div className="absolute top-0 right-0 text-right">
                          <p className="text-[9pt] font-black text-slate-400 uppercase tracking-widest">{data.date}</p>
                        </div>
                        <div className="flex items-center gap-6 mb-2">
                          {data.logo ? (
                            <div className="w-20 h-20 rounded-xl overflow-hidden border border-slate-100">
                              <img src={data.logo} alt="Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                            </div>
                          ) : (
                            <div className="w-20 h-20 bg-blue-600 rounded-xl flex items-center justify-center shadow-xl">
                              <svg viewBox="0 0 100 100" className="w-12 h-12 fill-white">
                                <path d="M30 20 L70 20 L70 35 L50 35 L50 65 L70 65 L70 80 L30 80 Z" />
                              </svg>
                            </div>
                          )}
                          <div>
                            <h2 className="text-3xl font-black text-blue-900 uppercase tracking-tighter leading-none">CAP Corporate AI Solutions LLP</h2>
                            <p className="text-[8pt] font-black text-blue-600 uppercase tracking-[0.5em] mt-2">
                              INTELLIGENT SOLUTIONS. TRUSTED DELIVERY.
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-end mt-4">
                          <p className="text-[8pt] font-bold text-slate-500 uppercase tracking-widest">
                            LLPIN: ACG-3316 | 86/131, Lloyds Enclave, Lloyds Road, Royapettah, Chennai – 600014
                          </p>
                          <p className="text-[8pt] font-black text-blue-700 uppercase tracking-widest">shri@capcorporate.com</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="print:pt-4">
                      <div className="flex flex-col flex-1">
                        {/* Header (Screen Only) */}
                        <div className="flex justify-between items-start mb-12 print:hidden">
                          <div className="flex items-center gap-6">
                            {data.logo ? (
                              <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                                <img src={data.logo} alt="Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                              </div>
                            ) : (
                              <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center shadow-xl">
                                <svg viewBox="0 0 100 100" className="w-10 h-10 fill-white">
                                  <path d="M30 20 L70 20 L70 35 L50 35 L50 65 L70 65 L70 80 L30 80 Z" />
                                </svg>
                              </div>
                            )}
                            <div>
                              <h2 className="text-2xl font-black text-blue-900 uppercase tracking-tighter">CAP Corporate AI Solutions LLP</h2>
                              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                                LLPIN: ACG-3316 | Chennai, India
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{data.date}</p>
                          </div>
                        </div>

                        {/* Recipient */}
                        <div className="mb-8 space-y-1 print:mb-6">
                          <p className="text-slate-500 font-medium text-sm">To,</p>
                          <p className="text-xl font-extrabold text-slate-900 print:text-lg">{data.customerName || 'Customer Name'}</p>
                          <p className="text-slate-600 font-semibold">{data.designation || 'Designation'}</p>
                          <p className="text-slate-600 font-semibold">{data.company || 'Company Name'}</p>
                        </div>

                        {/* Subject */}
                        <div className="mb-8 p-6 bg-slate-50 border-l-4 border-blue-600 rounded-r-xl print:mb-6 print:p-4">
                          <p className="text-sm font-bold text-slate-900 leading-relaxed uppercase tracking-tight print:text-xs">
                            <span className="text-blue-600">Subject:</span> {data.subject || 'Proposal Subject'}
                          </p>
                        </div>

                        {/* Body */}
                        <div className="space-y-8 text-slate-700 leading-relaxed text-sm flex-1 print:block print:space-y-4">
                          <p className="font-bold text-slate-900 print:text-[11pt]">Dear Sir,</p>
                          
                          <p className="print:text-[11pt]">
                            Based on our preliminary review conducted through SecurityHeaders.com, we have identified 
                            certain missing security headers that may expose the website to vulnerabilities such as 
                            clickjacking, cross-site scripting, and data leakage.
                          </p>

                          <p className="print:text-[11pt]">
                            Key security gaps identified include the absence of the following standard HTTP security headers:
                          </p>

                          {/* Security Gaps Chips */}
                          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl print:bg-white print:border-slate-300">
                            <div className="flex flex-wrap justify-start gap-2">
                              {data.securityGaps.map((gap, i) => (
                                <div 
                                  key={i} 
                                  className="flex items-center gap-2 px-4 h-10 bg-white border border-slate-200 rounded-lg text-[9pt] font-black text-slate-700 shadow-sm print:shadow-none whitespace-nowrap"
                                >
                                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                                  {gap.label}
                                </div>
                              ))}
                            </div>
                          </div>

                          <p className="print:text-[11pt]">
                            These are standard protections expected in all secure, modern websites. We propose the following 
                            engagement to fully address these vulnerabilities.
                          </p>

                          {/* Section A: Scope of Work */}
                          <div className="space-y-4 print:break-inside-avoid">
                            <h3 className="bg-navy-950 text-white px-4 py-2 text-sm font-black uppercase tracking-widest rounded print:bg-navy-950 print:text-white">A) Scope of Work</h3>
                            <ol className="list-decimal ml-6 space-y-2 print:text-[11pt]">
                              {data.scopeOfWork.map((item, i) => (
                                <li key={i}>{item}</li>
                              ))}
                            </ol>
                          </div>

                          {/* Section B: Not in Scope */}
                          <div className="space-y-4 print:break-inside-avoid">
                            <h3 className="bg-navy-950 text-white px-4 py-2 text-sm font-black uppercase tracking-widest rounded print:bg-navy-950 print:text-white">B) Not in Scope</h3>
                            <ol className="list-decimal ml-6 space-y-2 print:text-[11pt]" start={data.scopeOfWork.length + 1}>
                              {data.notInScope.map((item, i) => (
                                <li key={i}>{item}</li>
                              ))}
                            </ol>
                          </div>

                          {/* Section C: Sign-Off Conditions */}
                          <div className="space-y-4 print:break-inside-avoid">
                            <h3 className="bg-navy-950 text-white px-4 py-2 text-sm font-black uppercase tracking-widest rounded print:bg-navy-950 print:text-white">C) Sign-Off Conditions</h3>
                            <ol className="list-decimal ml-6 space-y-2 print:text-[11pt]" start={data.scopeOfWork.length + data.notInScope.length + 1}>
                              {data.signOffConditions.map((item, i) => (
                                <li key={i}>{item}</li>
                              ))}
                            </ol>
                          </div>

                          {/* Section D: Requirements */}
                          <div className="space-y-4 print:break-inside-avoid">
                            <h3 className="bg-navy-950 text-white px-4 py-2 text-sm font-black uppercase tracking-widest rounded print:bg-navy-950 print:text-white">D) Requirements</h3>
                            <ol className="list-decimal ml-6 space-y-2 print:text-[11pt]" start={data.scopeOfWork.length + data.notInScope.length + data.signOffConditions.length + 1}>
                              {data.requirements.map((item, i) => (
                                <li key={i}>{item}</li>
                              ))}
                            </ol>
                          </div>

                          {/* Section E: Commercials Table */}
                          <div className="space-y-4 commercials-section print:break-inside-avoid">
                            <h3 className="bg-navy-950 text-white px-4 py-2 text-sm font-black uppercase tracking-widest rounded print:bg-navy-950 print:text-white">E) Commercials</h3>
                            <table className="w-full border-collapse">
                              <thead>
                                <tr className="bg-slate-100">
                                  <th className="w-[5%] text-center py-3 border border-slate-300 text-[10pt] font-black uppercase">#</th>
                                  <th className="w-[60%] text-left py-3 px-4 border border-slate-300 text-[10pt] font-black uppercase">Description</th>
                                  <th className="w-[35%] text-right py-3 px-4 border border-slate-300 text-[10pt] font-black uppercase">Amount (excl. GST)</th>
                                </tr>
                              </thead>
                              <tbody>
                                {data.commercials.map((item, i) => (
                                  <tr key={i}>
                                    <td className="text-center py-3 border border-slate-300 print:text-[11pt]">{i + 1}</td>
                                    <td className="py-3 px-4 border border-slate-300 print:text-[11pt]">{item.label}</td>
                                    <td className="py-3 px-4 border border-slate-300 text-right font-bold print:text-[11pt]">₹ {item.amount.toLocaleString('en-IN')}</td>
                                  </tr>
                                ))}
                                <tr className="bg-slate-100">
                                  <td colSpan={2} className="py-4 px-4 border border-slate-300 font-black uppercase text-right text-blue-900">Total Investment</td>
                                  <td className="py-4 px-4 border border-slate-300 text-right font-black text-xl text-blue-900">₹ {totalAmount.toLocaleString('en-IN')}</td>
                                </tr>
                              </tbody>
                            </table>
                            <p className="text-[9pt] italic text-blue-600 text-center">GST @ 18% will be applicable additionally on the above amounts</p>
                          </div>

                          {/* Section F: Timelines */}
                          <div className="space-y-4 timeline-section print:break-inside-avoid">
                            <h3 className="bg-navy-950 text-white px-4 py-2 text-sm font-black uppercase tracking-widest rounded print:bg-navy-950 print:text-white">F) Timelines</h3>
                            <table className="w-full border-collapse">
                              <thead>
                                <tr className="bg-slate-100">
                                  <th className="text-left py-3 px-4 border border-slate-300 text-[10pt] font-black uppercase">Phase</th>
                                  <th className="w-64 text-right py-3 px-4 border border-slate-300 text-[10pt] font-black uppercase">Working Days (Mon–Fri)</th>
                                </tr>
                              </thead>
                              <tbody>
                                {data.timelines.map((item, i) => (
                                  <tr key={i}>
                                    <td className="py-3 px-4 border border-slate-300 print:text-[11pt]">{item.label}</td>
                                    <td className="py-3 px-4 border border-slate-300 text-right font-bold print:text-[11pt]">{item.days} days</td>
                                  </tr>
                                ))}
                                <tr className="bg-blue-50">
                                  <td className="py-3 px-4 border border-slate-300 font-black uppercase">Total</td>
                                  <td className="py-3 px-4 border border-slate-300 text-right font-black text-blue-700">{data.timelines.reduce((s, t) => s + t.days, 0)} working days</td>
                                </tr>
                              </tbody>
                            </table>
                            <p className="text-[9pt] italic text-slate-500 font-bold">Note: Project will commence upon receipt of source code / server access credentials.</p>
                          </div>

                          {/* Section G: Data Confidentiality */}
                          <div className="space-y-4 print:break-inside-avoid">
                            <h3 className="bg-navy-950 text-white px-4 py-2 text-sm font-black uppercase tracking-widest rounded print:bg-navy-950 print:text-white">G) Data Confidentiality</h3>
                            <p className="print:text-[11pt]">{data.confidentiality}</p>
                          </div>

                          {/* Section H: Payment Terms */}
                          <div className="space-y-4 print:break-inside-avoid">
                            <h3 className="bg-navy-950 text-white px-4 py-2 text-sm font-black uppercase tracking-widest rounded print:bg-navy-950 print:text-white">H) Payment Terms</h3>
                            <p className="print:text-[11pt]">{data.paymentTerms}</p>
                          </div>

                          <p className="print:text-[11pt] pt-4">
                            We look forward to the opportunity to support {data.company} in strengthening its digital 
                            security infrastructure. Please feel free to reach out with any queries.
                          </p>

                          {/* Signature */}
                          <div className="pt-8 flex justify-between items-end mt-8 signature-section print:break-inside-avoid relative print:mt-4 print:pt-4">
                            <div className="space-y-1">
                              <p className="text-slate-500 font-medium print:text-[10pt]">Warm regards,</p>
                              <div className="h-12 print:h-8"></div> {/* Space for signature */}
                              <p className="font-black text-slate-900 text-lg print:text-[11pt]">Shrinivaasan L</p>
                              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest print:text-[10pt]">Founder and Partner</p>
                              <p className="text-xs font-black text-blue-700 uppercase tracking-widest print:text-[10pt]">CAP Corporate AI Solutions LLP</p>
                              <p className="text-[9pt] text-blue-600 font-bold">shri@capcorporate.com</p>
                            </div>
                            <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-50/50 border-2 border-dashed border-blue-100 rounded-2xl flex flex-col items-center justify-center text-blue-600/40 print:w-28 print:h-28 print:bg-transparent">
                              <ShieldCheck className="w-12 h-12 mb-1" />
                              <span className="text-[8px] font-black uppercase tracking-widest print:text-[9pt]">Verified</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
                <tfoot className="hidden print:table-footer-group">
                  <tr>
                    <td>
                      <div className="pt-8 border-t border-slate-200 text-center">
                        <p className="text-[8pt] font-bold text-slate-400 uppercase tracking-[0.3em]">
                          CAP Corporate AI Solutions LLP | LLPIN: ACG-3316 | Chennai, India | shri@capcorporate.com
                        </p>
                      </div>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      </main>

      <Toast 
        message={toast.message} 
        visible={toast.visible} 
        onHide={() => setToast({ ...toast, visible: false })} 
      />

      {/* Global Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
        }
        
        @media print {
          @page {
            margin: 15mm 20mm;
            size: ${paperFormat === 'A4' ? '210mm 297mm' : 'letter portrait'};
          }
          
          html, body {
            height: auto !important;
            overflow: visible !important;
            background: white !important;
            font-size: 10pt !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          * {
            box-shadow: none !important;
            animation: none !important;
            transition: none !important;
          }

          /* Reset containers for print */
          aside, header, .toolbar-container {
            display: none !important;
          }

          main {
            display: block !important;
            padding: 0 !important;
            margin: 0 !important;
            overflow: visible !important;
          }

          .flex-1.overflow-auto {
            overflow: visible !important;
            display: block !important;
            padding: 0 !important;
          }

          /* Ensure the document container expands */
          .bg-white.shadow-2xl {
            box-shadow: none !important;
            width: 100% !important;
            min-height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            transform: none !important;
            display: block !important;
            overflow: visible !important;
          }

          /* Avoid breaking sections in middle */
          .commercials-section, .timeline-section, .signature-section {
            break-inside: avoid;
            page-break-inside: avoid;
          }

          /* Allow paragraphs to break if needed to fill space */
          p, li {
            orphans: 3;
            widows: 3;
          }
        }
      `}</style>
    </div>
  );
}
