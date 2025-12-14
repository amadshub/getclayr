'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  HelpCircle, 
  Settings as SettingsIcon, 
  LogOut, 
  Database,
  ChevronDown,
  Home, 
  TrendingUp, 
  Send, 
  Zap, 
  Download, 
  Trash2, 
  Plus, 
  Search, 
  Filter, 
  ChevronUp,
  FileText, 
  Folder, 
  User,
  ArrowLeft,
} from 'lucide-react';

// ====================================================================
// --- 1. SHARED ASSETS & COMPONENTS ---
// ====================================================================

/**
 * Renders the Clayr application logo.
 */
const ClayrLogo = ({ className = "h-8", size = 20, isSmall = false }) => (
  <div className={`flex items-center gap-2.5 ${className}`}>
    <div className={`bg-gray-900 rounded-lg flex items-center justify-center shadow-sm ${isSmall ? 'w-6 h-6' : 'w-8 h-8'}`}>
       <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
         <path d="M21 12C21 16.9706 16.9706 21 12 21C9.69 21 7.58 20.13 6 18.7M3 12C3 7.02944 7.02944 3 12 3C14.31 3 16.42 3.87 18 5.3" stroke="white" strokeWidth="3" strokeLinecap="round"/>
       </svg>
    </div>
    {!isSmall && <span className="text-xl font-bold text-gray-900 tracking-tight font-sans">Clayr</span>}
  </div>
);

/**
 * Reusable Button component with different variants.
 */
const Button = ({ children, onClick, variant = 'primary', className = '', fullWidth = false, type = 'button', disabled = false, ...props }) => {
  const baseStyle = "px-4 py-2.5 rounded-lg font-medium transition-all duration-200 text-sm flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md disabled:bg-blue-400 disabled:shadow-none",
    secondary: "bg-gray-100 hover:bg-gray-200 text-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed",
    link: "text-blue-600 hover:text-blue-700 p-0 h-auto bg-transparent shadow-none",
  };

  return (
    <button 
      onClick={onClick} 
      className={`${baseStyle} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      type={type}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

/**
 * Sidebar navigation link component.
 */
const SidebarLink = ({ icon: Icon, label, pageKey, activePage, onClick }) => {
  const baseClasses = "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium";
  const isActive = activePage === pageKey;
  const activeClasses = "bg-blue-50 text-blue-700 font-semibold";
  const inactiveClasses = "text-gray-600 hover:bg-gray-100";

  return (
    <button 
      onClick={() => onClick(pageKey)}
      className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses} w-full justify-between`}
    >
      <span className="flex items-center gap-3">
        <Icon className="w-5 h-5" />
        {label}
      </span>
    </button>
  );
};

// ====================================================================
// --- 2. AUTHENTICATION COMPONENTS ---
// ====================================================================

const SignInForm = ({ setAuthState, setIsAuthenticated }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(`Signing in user: ${email}`);
        // Simulate successful sign-in
        setTimeout(() => setIsAuthenticated(true), 500); 
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 text-center">Sign In</h2>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                        type="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" 
                        placeholder="you@company.com"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input 
                        type="password" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" 
                        placeholder="••••••••"
                    />
                </div>
            </div>
            <Button type="submit" fullWidth>
                Sign In
            </Button>
            <p className="text-center text-sm text-gray-600">
                Don&apos;t have an account? {' '}
                <Button variant="link" onClick={() => setAuthState('signup')} className="font-semibold">
                    Sign Up
                </Button>
            </p>
        </form>
    );
};

const SignUpForm = ({ setAuthState }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(`Signing up user: ${name}, ${email}`);
        // Simulate successful sign-up, then switch to sign-in for login
        setTimeout(() => setAuthState('signin'), 500); 
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 text-center">Create Account</h2>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input 
                        type="text" 
                        required 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" 
                        placeholder="Jane Doe"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                        type="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" 
                        placeholder="you@company.com"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input 
                        type="password" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" 
                        placeholder="••••••••"
                    />
                </div>
            </div>
            <Button type="submit" fullWidth>
                Sign Up
            </Button>
            <p className="text-center text-sm text-gray-600">
                Already have an account? {' '}
                <Button variant="link" onClick={() => setAuthState('signin')} className="font-semibold">
                    Sign In
                </Button>
            </p>
        </form>
    );
};

const AuthPage = ({ setIsAuthenticated }) => {
    const [authState, setAuthState] = useState('signin'); // 'signin' or 'signup'

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="max-w-md w-full bg-white p-8 md:p-10 rounded-xl shadow-2xl border border-gray-100">
                <div className="flex justify-center mb-8">
                    <ClayrLogo className="h-10" size={24} />
                </div>
                {authState === 'signin' ? (
                    <SignInForm setAuthState={setAuthState} setIsAuthenticated={setIsAuthenticated} />
                ) : (
                    <SignUpForm setAuthState={setAuthState} />
                )}
            </div>
        </div>
    );
};

// ====================================================================
// --- 3. WORKFLOW & PAGE COMPONENTS ---
// ====================================================================

const NewMenu = ({ setShowNewMenu }) => (
    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50 animate-in fade-in zoom-in-95 duration-100">
        <button 
            onClick={() => { console.log('New Workbook clicked'); setShowNewMenu(false); }}
            className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors"
        >
            <FileText className="w-4 h-4 text-blue-600" /> New Workbook
        </button>
        <button 
            onClick={() => { console.log('New Folder clicked'); setShowNewMenu(false); }}
            className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
        >
            <Folder className="w-4 h-4 text-yellow-500" /> New Folder
        </button>
    </div>
);

/**
 * Component representing an open Workbook/File view.
 */
const WorkbookPage = ({ workbookId, setCurrentRoute }) => {
    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
                <div className="flex items-center gap-3">
                    <Button variant="secondary" className="px-3 py-1.5" onClick={() => setCurrentRoute({ view: 'Home', id: null })}>
                        <ArrowLeft className="w-4 h-4" />
                    </Button>
                    <h1 className="text-xl font-bold text-gray-900">{workbookId.replace(/-/g, ' ')}</h1>
                </div>
                <Button variant="primary" className="px-3 py-1.5">
                    Run Workflow
                </Button>
            </div>

            <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
                <div className="max-w-5xl mx-auto space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                        <h2 className="text-lg font-semibold mb-3">Workbook Content (Spreadsheet/Data)</h2>
                        <p className="text-gray-600">This area simulates a live data spreadsheet or workflow builder for workbook: <span className="font-mono text-xs bg-gray-100 p-1 rounded">{workbookId}</span>.</p>
                        <div className="h-48 mt-4 bg-blue-50 border-2 border-blue-200 rounded-lg flex items-center justify-center text-blue-700 font-medium">
                            [Simulated Data Grid / Workflow Blocks]
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                        <h2 className="text-lg font-semibold mb-3">Latest Results</h2>
                        <ul className="space-y-2 text-gray-700">
                            <li className="flex justify-between items-center text-sm border-b pb-1">Found 45 new leads <span className="text-xs text-emerald-600">2 min ago</span></li>
                            <li className="flex justify-between items-center text-sm border-b pb-1">Enriched 12 accounts <span className="text-xs text-emerald-600">1 hour ago</span></li>
                            <li className="flex justify-between items-center text-sm">Task completed successfully <span className="text-xs text-emerald-600">Yesterday</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * Home Page component containing the file list and AI prompt box.
 */
const HomePage = ({ newButtonRef, showNewMenu, setShowNewMenu, setCurrentRoute }) => {
  const [activeTab, setActiveTab] = useState('All files'); 

  // Dummy data for the file table
  const files = useMemo(() => ([
    { name: 'Archived Workbook', created: 'Aug 7, 2025', lastOpened: 'Nov 17, 2025', access: 'Edit' },
    { name: 'Blockit AI Research', created: 'Sep 18, 2025', lastOpened: 'Dec 7, 2025', access: 'Edit' },
    { name: 'Clearview AI - Senior Data', created: 'Jul 23, 2025', lastOpened: 'Nov 17, 2025', access: 'Edit' },
    { name: 'Concourse Tech - NYC List', created: 'Aug 9, 2025', lastOpened: 'Nov 17, 2025', access: 'Edit' },
    { name: 'Dataspec - GTM Recruiting', created: 'Dec 2, 2025', lastOpened: 'Dec 2, 2025', access: 'Edit' },
  ]), []);

  const fileTabs = ['All files', 'Recents', 'Favorites'];

  return (
    <div className="max-w-7xl mx-auto">
        
        {/* AI Prompt / Suggestion Box */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-8">
            <div className="flex items-center gap-3 mb-4">
                <span role="img" aria-label="sparkles" className="text-xl">✨</span>
                <h2 className="text-lg font-bold text-gray-900">What can we help you build today?</h2>
            </div>
            <div className="relative">
                <textarea 
                    className="w-full p-4 pr-12 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none outline-none transition-all h-24"
                    placeholder="Tell us how you'd like to get started or pick a suggested use case below..."
                ></textarea>
                <button className="absolute top-4 right-4 p-2 bg-gray-200 hover:bg-gray-300 text-gray-600 rounded-lg transition-colors">
                    <ChevronUp className="w-4 h-4" />
                </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
                {['List building', 'Account research and scoring', 'Inbound lead enrichment & routing', 'Personalized outbound'].map(tag => (
                    <button key={tag} className="flex items-center px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
                        {tag}
                    </button>
                ))}
            </div>
        </div>

        {/* File Management Section */}
        <div>
            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-6">
                {fileTabs.map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 text-sm font-medium transition-all ${
                            activeTab === tab
                            ? 'border-b-2 border-blue-600 text-blue-700'
                            : 'text-gray-500 hover:text-gray-700 hover:border-b-2 hover:border-gray-300'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>
            
            {/* Files Header (All Files + Search + New Button) */}
            <div className="flex justify-between items-center mb-5">
                <h3 className="text-xl font-bold text-gray-900">All Files</h3>
                <div className="flex items-center gap-4">
                        <div className="relative">
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input 
                            type="text" 
                            placeholder="Search files..." 
                            className="pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 w-64 outline-none" 
                        />
                    </div>
                    
                    <div className="relative" ref={newButtonRef}>
                        <Button 
                            variant="primary" 
                            className="px-4 py-2"
                            onClick={() => setShowNewMenu(!showNewMenu)}
                        >
                            <Plus className="w-4 h-4" />
                            New
                        </Button>
                        {showNewMenu && <NewMenu setShowNewMenu={setShowNewMenu} />}
                    </div>

                </div>
            </div>

            {/* Owner/Filter/Tags Bar */}
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1 cursor-pointer hover:text-gray-900">
                    Owner <ChevronDown className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-1 cursor-pointer hover:text-gray-900">
                    <Filter className="w-4 h-4" /> Filters
                </div>
                <div className="flex-1 border-t border-gray-200 -mt-2"></div> 
            </div>


            {/* Files Table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/3">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tags</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created at</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last opened by me</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Access</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {files.map((file, index) => (
                            <tr 
                                key={index} 
                                className="hover:bg-gray-50 transition-colors cursor-pointer"
                                onClick={() => setCurrentRoute({ view: 'Workbook', id: file.name.replace(/\s/g, '-') })}
                            >
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 flex items-center gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-300 hover:text-yellow-400 cursor-pointer transition-colors" viewBox="0 0 20 20" fill="currentColor">
                                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 00-.364 1.118l1.07-3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 00-.364-1.118L2.98 8.72c-.783-.57-.381-1.81.588-1.81h3.461a1 1 00.951-.69l1.07-3.292z" />
                                    </svg>
                                    {file.name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">—</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{file.created}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{file.lastOpened}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button className="text-blue-600 hover:text-blue-900 transition-colors">Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};

// Generic Placeholder Pages for main sections
const PlaceholderPage = ({ title }) => (
    <div className="max-w-7xl mx-auto p-8 bg-white rounded-xl shadow-lg border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{title}</h1>
        <p className="text-gray-600">This is the dedicated page for {title}. Content and workflows related to this area will be developed here.</p>
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-400 text-blue-800">
            <p className="font-medium">You can click other links in the sidebar to navigate to different sections.</p>
        </div>
    </div>
);

const SignalsPage = () => <PlaceholderPage title="Signals: Real-Time Data Insights" />;
const CampaignsPage = () => <PlaceholderPage title="Campaigns: Automated Outreach" />;
const ClaygentsPage = () => <PlaceholderPage title="Claygents: Custom AI Agents" />;
const ExportsPage = () => <PlaceholderPage title="Exports" />;
const TrashPage = () => <PlaceholderPage title="Trash" />;

const SettingsPage = () => (
    <div className="max-w-4xl mx-auto p-8 bg-white rounded-xl shadow-lg border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Settings</h1>
        <div className="space-y-8">
            <section className="border-b pb-4">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Account Information</h2>
                <div className="space-y-3">
                    <div className="flex items-center gap-4">
                        <img 
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                            alt="User" 
                            className="w-16 h-16 rounded-full bg-gray-100 border border-gray-200"
                        />
                        <div>
                            <p className="text-sm font-medium text-gray-900">Mohammed Shahrukh</p>
                            <p className="text-xs text-gray-500">mshahrukh@remotebridge.org</p>
                        </div>
                    </div>
                    <Button variant="secondary" className="text-sm">Change Name / Photo</Button>
                </div>
            </section>
            <section className="border-b pb-4">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Subscription & Billing</h2>
                <div className="text-gray-700">
                    <p className="mb-2">Current Plan: <span className="font-semibold text-emerald-600">PRO PLAN</span></p>
                    <p className="mb-4">Credits Remaining: 2,400</p>
                    <Button variant="primary" className="text-sm">Manage Subscription</Button>
                </div>
            </section>
            <section>
                 <h2 className="text-xl font-semibold text-gray-800 mb-3">API Keys</h2>
                 <p className="text-gray-600 mb-4">Generate and manage your Clayr API keys for external integrations.</p>
                 <Button variant="secondary" className="text-sm">Generate New Key</Button>
            </section>
        </div>
    </div>
);

// ====================================================================
// --- 4. MAIN APPLICATION COMPONENT (App) ---
// ====================================================================

export default function ClayrApp() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentRoute, setCurrentRoute] = useState({ view: 'Home', id: null });
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const [showNewMenu, setShowNewMenu] = useState(false); 

  const creditsRef = useRef(null);
  const userRef = useRef(null);
  const newButtonRef = useRef(null); 

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Only check if authenticated to prevent issues on auth page
      if (!isAuthenticated) return;
      
      if (creditsRef.current && !creditsRef.current.contains(event.target)) setShowCredits(false);
      if (userRef.current && !userRef.current.contains(event.target)) setShowUserMenu(false);
      if (newButtonRef.current && !newButtonRef.current.contains(event.target)) setShowNewMenu(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isAuthenticated]);
  
  // Renders the current page component based on state
  const renderContent = () => {
    switch (currentRoute.view) {
      case 'Home':
        return <HomePage 
                newButtonRef={newButtonRef} 
                showNewMenu={showNewMenu} 
                setShowNewMenu={setShowNewMenu} 
                setCurrentRoute={setCurrentRoute}
               />;
      case 'Workbook':
        return <WorkbookPage workbookId={currentRoute.id} setCurrentRoute={setCurrentRoute} />;
      case 'Signals':
        return <SignalsPage />;
      case 'Campaigns':
        return <CampaignsPage />;
      case 'Claygents':
        return <ClaygentsPage />;
      case 'Exports':
        return <ExportsPage />;
      case 'Trash':
        return <TrashPage />;
      case 'Settings':
        return <SettingsPage />;
      default:
        return <HomePage 
                newButtonRef={newButtonRef} 
                showNewMenu={showNewMenu} 
                setShowNewMenu={setShowNewMenu} 
                setCurrentRoute={setCurrentRoute}
               />;
    }
  };

  if (!isAuthenticated) {
    return <AuthPage setIsAuthenticated={setIsAuthenticated} />;
  }

  // Determine if we are in a sub-view (like Workbook), which changes layout
  const isSubView = currentRoute.view === 'Workbook';
  const mainContentClasses = isSubView 
    ? 'flex-1 overflow-y-auto h-[calc(100vh-4rem)]' // Full height for workbook page
    : 'flex-1 overflow-y-auto p-8';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-slate-800">
      
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-30">
        
        {/* Left: Logo and Workbook Breadcrumb (if applicable) */}
        <div className="flex items-center gap-6">
            <ClayrLogo className="h-7 w-auto" isSmall={isSubView} />
            {isSubView && (
                <div className="hidden sm:flex items-center gap-1 text-sm text-gray-500">
                    <span className="text-gray-900 font-medium">Home</span> 
                    <ChevronDown className="w-3 h-3 rotate-[-90deg]"/> 
                    <span>{currentRoute.id.replace(/-/g, ' ')}</span>
                </div>
            )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-6">
            
            {/* Credits Dropdown */}
            <div className="relative" ref={creditsRef}>
                <button 
                    onClick={() => setShowCredits(!showCredits)}
                    className="flex items-center gap-2 text-sm font-semibold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-3 py-2 rounded-lg transition-colors border border-emerald-100/50"
                >
                    <Database className="w-4 h-4" />
                    <span>2,400 Credits</span>
                </button>

                {showCredits && (
                    <div className="absolute top-full right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-gray-100 p-5 z-50 animate-in fade-in zoom-in-95 duration-100">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-semibold text-gray-900">Credit Balance</h3>
                                <p className="text-xs text-gray-500 mt-1">Renews in 14 days</p>
                            </div>
                            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-1 rounded tracking-wide">PRO PLAN</span>
                        </div>
                        
                        <div className="h-2 bg-gray-200 rounded-full mb-2">
                             <div className="w-2/3 h-2 bg-emerald-500 rounded-full"></div>
                        </div>
                        <p className="text-sm text-gray-700 text-center">Remaining: 66%</p>

                        <div className="mt-5 pt-3 border-t border-gray-100">
                            <button className="text-xs text-blue-600 font-semibold hover:text-blue-700 w-full text-center uppercase tracking-wide">Manage Subscription</button>
                        </div>
                    </div>
                )}
            </div>

            {/* Help & User Dropdowns */}
            <button className={`p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors`}>
                <HelpCircle className="w-5 h-5" />
            </button>

            <div className="relative" ref={userRef}>
                <button 
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-3 hover:bg-gray-50 pl-2 pr-1 py-1 rounded-full transition-colors group"
                >
                    <div className="text-right hidden md:block">
                        <div className="text-sm font-semibold text-gray-900 group-hover:text-black">Mohammed Shahrukh</div>
                        <div className="text-xs text-gray-500">Remotebridge</div>
                    </div>
                    <img 
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                        alt="User" 
                        className="w-9 h-9 rounded-full bg-gray-100 border border-gray-200"
                    />
                    <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                </button>

                {/* User Menu Content */}
                {showUserMenu && (
                    <div className="absolute top-full right-0 mt-3 w-60 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50">
                         <div className="px-5 py-4 border-b border-gray-100">
                            <p className="text-sm font-semibold text-gray-900">Mohammed Shahrukh</p>
                            <p className="text-xs text-gray-500 truncate mt-0.5">mshahrukh@remotebridge.org</p>
                        </div>
                        <div className="py-1">
                            <button 
                                onClick={() => { setCurrentRoute({ view: 'Settings', id: null }); setShowUserMenu(false); }}
                                className="w-full text-left px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                            >
                                <SettingsIcon className="w-4 h-4" /> Settings
                            </button>
                        </div>
                        <div className="border-t border-gray-100 py-1">
                            <button onClick={() => setIsAuthenticated(false)} className="w-full text-left px-5 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3">
                                <LogOut className="w-4 h-4" /> Sign out
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
      </header>

      {/* Main Layout: Sidebar + Content */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Sidebar (Hidden in Workbook view) */}
        {!isSubView && (
            <nav className="w-60 bg-white border-r border-gray-200 p-4 flex flex-col justify-between shrink-0">
                <div className="space-y-1">
                    <SidebarLink icon={Home} label="Home" pageKey="Home" activePage={currentRoute.view} onClick={(key) => setCurrentRoute({ view: key, id: null })} />
                    <SidebarLink icon={TrendingUp} label="Signals" pageKey="Signals" activePage={currentRoute.view} onClick={(key) => setCurrentRoute({ view: key, id: null })} />
                    <SidebarLink icon={Send} label="Campaigns" pageKey="Campaigns" activePage={currentRoute.view} onClick={(key) => setCurrentRoute({ view: key, id: null })} />
                    <SidebarLink icon={Zap} label="Claygents" pageKey="Claygents" activePage={currentRoute.view} onClick={(key) => setCurrentRoute({ view: key, id: null })} />
                </div>

                <div className="space-y-1 mt-6 pt-4 border-t border-gray-100">
                    <SidebarLink icon={Download} label="Exports" pageKey="Exports" activePage={currentRoute.view} onClick={(key) => setCurrentRoute({ view: key, id: null })} />
                    <SidebarLink icon={Trash2} label="Trash" pageKey="Trash" activePage={currentRoute.view} onClick={(key) => setCurrentRoute({ view: key, id: null })} />
                    <SidebarLink 
                        icon={SettingsIcon} 
                        label="Settings" 
                        pageKey="Settings" 
                        activePage={currentRoute.view} 
                        onClick={(key) => setCurrentRoute({ view: key, id: null })}
                    />
                </div>
            </nav>
        )}

        {/* Main Content Area */}
        <main className={mainContentClasses}>
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
