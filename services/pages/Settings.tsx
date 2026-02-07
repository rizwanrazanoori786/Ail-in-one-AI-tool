
import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/Layout';
import { User, Bell, Shield, Globe, Moon, CreditCard, Check, Edit2, Save, X, History, Clock, ChevronRight, Trash2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  
  // Get active tab from URL or default to 'account'
  const activeTab = searchParams.get('tab') || 'account';

  // Use replace to avoid cluttering history with tab clicks
  const setActiveTab = (tabId: string) => {
    navigate({ search: `?tab=${tabId}` }, { replace: true });
  };
  
  // -- ACCOUNT STATE --
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: 'Guest User',
    email: 'guest@iqradigital.ai'
  });
  
  // Mock History Data
  const [historyData, setHistoryData] = useState([
    { id: 1, tool: 'Text to Image', date: '2 mins ago', status: 'Completed' },
    { id: 2, tool: 'Islamic Assistant', date: '1 hour ago', status: 'Completed' },
    { id: 3, tool: 'Code Generator', date: 'Yesterday', status: 'Saved' },
    { id: 4, tool: 'PDF Summarizer', date: '2 days ago', status: 'Completed' },
  ]);

  // -- PREFERENCES STATE --
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  // Initialize Theme State from DOM/LocalStorage
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setDarkMode(isDark);
  }, []);

  const handleToggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    // Here you would typically save to backend/firebase
    alert("Profile Updated Successfully!");
  };

  const handleClearHistory = () => {
    if(window.confirm("Are you sure you want to clear your activity history?")) {
      setHistoryData([]);
    }
  };

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'preferences', label: 'Preferences', icon: Globe },
    { id: 'billing', label: 'Billing', icon: CreditCard },
  ];

  return (
    <Layout>
      <div className="w-full p-4 md:p-8 pb-20">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Settings</h1>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Tabs */}
          <div className="w-full md:w-64 flex-shrink-0 space-y-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id 
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20' 
                    : 'text-gray-500 dark:text-gray-400 bg-white dark:bg-transparent hover:bg-gray-100 dark:hover:bg-white/5 dark:hover:text-white'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 glass-card bg-white dark:bg-white/5 rounded-2xl p-6 md:p-8 border border-gray-200 dark:border-white/5 min-h-[400px] shadow-sm">
            
            {/* --- ACCOUNT TAB --- */}
            {activeTab === 'account' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                {/* Profile Section */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-gray-200 dark:border-white/10 pb-4">
                     <h3 className="text-xl font-bold text-slate-900 dark:text-white">Profile Information</h3>
                     {!isEditing ? (
                        <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 text-sm text-emerald-600 hover:text-emerald-500 font-medium">
                           <Edit2 size={16} /> Edit
                        </button>
                     ) : (
                        <div className="flex gap-2">
                            <button onClick={() => setIsEditing(false)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg">
                                <X size={18} />
                            </button>
                            <button onClick={handleSaveProfile} className="p-2 text-emerald-500 hover:bg-emerald-500/10 rounded-lg">
                                <Save size={18} />
                            </button>
                        </div>
                     )}
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                     <div className="w-24 h-24 rounded-full bg-dark-800 flex items-center justify-center text-3xl font-bold text-emerald-400 border-4 border-emerald-500/20 shadow-xl relative group cursor-pointer">
                       {userInfo.name.charAt(0)}
                       <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <Edit2 size={20} className="text-white" />
                       </div>
                     </div>
                     <div className="flex-1 w-full space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase">Display Name</label>
                            <input 
                                type="text" 
                                value={userInfo.name} 
                                readOnly={!isEditing}
                                onChange={(e) => setUserInfo({...userInfo, name: e.target.value})}
                                className={`w-full bg-gray-50 dark:bg-dark-900 border rounded-lg px-4 py-2.5 text-slate-900 dark:text-gray-300 focus:outline-none transition-all ${isEditing ? 'border-emerald-500 ring-1 ring-emerald-500/50' : 'border-gray-200 dark:border-white/10'}`} 
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
                            <input 
                                type="email" 
                                value={userInfo.email} 
                                readOnly={!isEditing}
                                onChange={(e) => setUserInfo({...userInfo, email: e.target.value})}
                                className={`w-full bg-gray-50 dark:bg-dark-900 border rounded-lg px-4 py-2.5 text-slate-900 dark:text-gray-300 focus:outline-none transition-all ${isEditing ? 'border-emerald-500 ring-1 ring-emerald-500/50' : 'border-gray-200 dark:border-white/10'}`} 
                            />
                        </div>
                     </div>
                  </div>
                </div>

                {/* History Section */}
                <div className="space-y-4 pt-4">
                   <div className="flex items-center justify-between border-b border-gray-200 dark:border-white/10 pb-4">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <History size={20} className="text-emerald-500" /> Recent Activity
                        </h3>
                        {historyData.length > 0 && (
                            <button onClick={handleClearHistory} className="text-xs text-red-400 hover:text-red-500 flex items-center gap-1">
                                <Trash2 size={14} /> Clear History
                            </button>
                        )}
                   </div>

                   <div className="space-y-2">
                       {historyData.length > 0 ? (
                           historyData.map((item) => (
                               <div key={item.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/5 hover:border-emerald-500/30 transition-colors group">
                                   <div className="flex items-center gap-3">
                                       <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg">
                                           <Clock size={16} />
                                       </div>
                                       <div>
                                           <p className="text-sm font-bold text-slate-800 dark:text-gray-200">{item.tool}</p>
                                           <p className="text-xs text-gray-500">{item.date}</p>
                                       </div>
                                   </div>
                                   <div className="flex items-center gap-3">
                                       <span className="text-[10px] font-bold px-2 py-1 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full">
                                           {item.status}
                                       </span>
                                       <ChevronRight size={16} className="text-gray-400 group-hover:text-emerald-500 transition-colors" />
                                   </div>
                               </div>
                           ))
                       ) : (
                           <div className="text-center py-8 text-gray-500">
                               <p>No recent activity found.</p>
                           </div>
                       )}
                   </div>
                </div>
              </div>
            )}

            {/* --- PREFERENCES TAB --- */}
            {activeTab === 'preferences' && (
               <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                 <h3 className="text-xl font-bold text-slate-900 dark:text-white border-b border-gray-200 dark:border-white/10 pb-4">App Preferences</h3>
                 
                 {/* Dark Mode Toggle */}
                 <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
                          <Moon size={22}/>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">Dark Mode</p>
                        <p className="text-xs text-gray-500">Reduce eye strain with dark interface</p>
                      </div>
                    </div>
                    <button 
                        onClick={handleToggleTheme}
                        className={`w-14 h-7 rounded-full relative transition-colors duration-300 ${darkMode ? 'bg-emerald-600' : 'bg-gray-300 dark:bg-gray-700'}`}
                    >
                      <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${darkMode ? 'left-[calc(100%-1.5rem)]' : 'left-1'}`}></div>
                    </button>
                 </div>

                 {/* Notifications Toggle */}
                 <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-xl">
                          <Bell size={22}/>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">Notifications</p>
                        <p className="text-xs text-gray-500">Receive updates and usage alerts</p>
                      </div>
                    </div>
                     <button 
                        onClick={() => setNotifications(!notifications)}
                        className={`w-14 h-7 rounded-full relative transition-colors duration-300 ${notifications ? 'bg-emerald-600' : 'bg-gray-300 dark:bg-gray-700'}`}
                    >
                      <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${notifications ? 'left-[calc(100%-1.5rem)]' : 'left-1'}`}></div>
                    </button>
                 </div>

                 {/* Language Placeholder */}
                 <div className="flex items-center justify-between py-3 opacity-70 pointer-events-none">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl">
                          <Globe size={22}/>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">Language</p>
                        <p className="text-xs text-gray-500">Change application language</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-gray-500">Use Header Menu</span>
                 </div>
               </div>
            )}
             
             {/* --- BILLING TAB --- */}
             {activeTab === 'billing' && (
              <div className="text-center py-10 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="w-20 h-20 bg-gradient-to-tr from-gold-400 to-amber-600 text-white rounded-full flex items-center justify-center mx-auto shadow-xl shadow-gold-500/20">
                  <CreditCard size={36} />
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Free Plan</h3>
                    <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto mt-2">
                        You are currently on the free tier. Upgrade to unlock all 35+ premium AI tools and remove limits.
                    </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto text-left bg-gray-50 dark:bg-white/5 p-4 rounded-xl border border-gray-200 dark:border-white/10">
                    <div className="text-xs text-gray-500 uppercase font-bold">Credits Left</div>
                    <div className="text-right font-bold text-slate-900 dark:text-white">5 / 10</div>
                    <div className="w-full col-span-2 h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-1/2 bg-emerald-500 rounded-full"></div>
                    </div>
                </div>

                <button 
                  onClick={() => navigate('/pricing')}
                  className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-500/30 hover:-translate-y-1"
                >
                  Upgrade Now
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;
