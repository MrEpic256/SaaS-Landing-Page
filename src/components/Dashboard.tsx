import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, Copy, Check, HardDrive, Key, Activity, 
  Clock, FileCode, FolderOpen, RefreshCw, Crown,
  Eye, EyeOff, Zap, Shield, BarChart3,
  Upload, Download, Trash2, MoreHorizontal, Sparkles,
  TrendingUp, Users, Code2
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'

const Dashboard = () => {
  const { theme } = useTheme()
  const { t } = useLanguage()
  const { user, showDashboard, setShowDashboard } = useAuth()
  
  const [copied, setCopied] = useState(false)
  const [showApiKey, setShowApiKey] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'storage' | 'activity'>('overview')

  const subscription = user?.subscription

  const copyApiKey = () => {
    if (subscription?.apiKey) {
      navigator.clipboard.writeText(subscription.apiKey)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const recentActivity = [
    { type: 'file', name: 'src/components/Header.tsx', action: 'modified', time: '2 min ago', color: 'from-blue-500 to-cyan-500' },
    { type: 'folder', name: 'src/utils', action: 'created', time: '15 min ago', color: 'from-green-500 to-emerald-500' },
    { type: 'file', name: 'package.json', action: 'modified', time: '1 hour ago', color: 'from-orange-500 to-amber-500' },
    { type: 'file', name: 'src/App.tsx', action: 'modified', time: '2 hours ago', color: 'from-purple-500 to-pink-500' },
    { type: 'folder', name: 'src/hooks', action: 'created', time: '3 hours ago', color: 'from-indigo-500 to-violet-500' },
  ]

  const storageFiles = [
    { name: 'project-backup.zip', size: '1.2 GB', date: 'Today', icon: '📦', color: 'from-blue-500 to-indigo-500' },
    { name: 'assets.tar.gz', size: '450 MB', date: 'Yesterday', icon: '🎨', color: 'from-pink-500 to-rose-500' },
    { name: 'database-export.sql', size: '120 MB', date: '2 days ago', icon: '🗄️', color: 'from-amber-500 to-orange-500' },
    { name: 'logs-archive.zip', size: '85 MB', date: '3 days ago', icon: '📋', color: 'from-green-500 to-teal-500' },
  ]

  const stats = [
    { label: 'API Calls', value: '12.5K', change: '+23%', icon: Zap, color: 'from-yellow-500 to-orange-500' },
    { label: 'Storage Used', value: '2.4 GB', change: '+8%', icon: HardDrive, color: 'from-blue-500 to-cyan-500' },
    { label: 'Team Members', value: '8', change: '+2', icon: Users, color: 'from-purple-500 to-pink-500' },
    { label: 'Projects', value: '15', change: '+5', icon: Code2, color: 'from-green-500 to-emerald-500' },
  ]

  if (!showDashboard || !subscription) return null

  const storagePercent = (subscription.storageUsed / subscription.storage) * 100

  const tabs = [
    { id: 'overview' as const, label: t.dashboard?.overview || 'Overview', icon: BarChart3 },
    { id: 'storage' as const, label: t.dashboard?.storage || 'Storage', icon: HardDrive },
    { id: 'activity' as const, label: t.dashboard?.activity || 'Activity', icon: Activity },
  ]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
        onClick={() => setShowDashboard(false)}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl ${
            theme === 'dark' 
              ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 border border-white/10' 
              : 'bg-gradient-to-br from-white via-slate-50 to-slate-100 border border-slate-200'
          }`}
        >
          {/* Decorative gradient orbs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-secondary/20 to-primary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          {/* Header */}
          <div className={`relative p-6 pb-0`}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <motion.div 
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  className="relative"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg shadow-primary/25">
                    <Crown className="w-7 h-7 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-white dark:border-slate-900 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                </motion.div>
                <div>
                  <h2 className={`text-2xl font-bold ${theme === 'light' ? 'text-dark' : 'text-white'}`}>
                    {t.dashboard?.title || 'Dashboard'}
                  </h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gradient-to-r from-primary to-accent text-white">
                      {subscription.plan}
                    </span>
                    <span className={`text-sm ${theme === 'dark' ? 'text-light/50' : 'text-dark/50'}`}>
                      Active since {new Date(subscription.purchasedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowDashboard(false)}
                className={`p-2.5 rounded-xl transition-colors ${
                  theme === 'dark' ? 'hover:bg-white/10 text-light/60' : 'hover:bg-slate-200 text-dark/60'
                }`}
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Beautiful Tabs */}
            <div className={`flex p-1.5 rounded-2xl ${theme === 'dark' ? 'bg-white/5' : 'bg-slate-200/50'}`}>
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      activeTab === tab.id
                        ? 'text-white'
                        : theme === 'dark' ? 'text-light/50 hover:text-light/80' : 'text-dark/50 hover:text-dark/80'
                    }`}
                    whileHover={{ scale: activeTab === tab.id ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-xl shadow-lg"
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                      />
                    )}
                    <Icon className={`w-4 h-4 relative z-10 ${activeTab === tab.id ? 'text-white' : ''}`} />
                    <span className="relative z-10">{tab.label}</span>
                  </motion.button>
                )
              })}
            </div>
          </div>

          {/* Content */}
          <div className="relative p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {stats.map((stat, i) => {
                      const Icon = stat.icon
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          whileHover={{ scale: 1.02, y: -2 }}
                          className={`relative p-4 rounded-2xl overflow-hidden ${
                            theme === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-white border border-slate-200 shadow-sm'
                          }`}
                        >
                          <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.color} opacity-10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2`} />
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <p className={`text-2xl font-bold ${theme === 'light' ? 'text-dark' : 'text-white'}`}>{stat.value}</p>
                          <div className="flex items-center justify-between mt-1">
                            <p className={`text-xs ${theme === 'dark' ? 'text-light/50' : 'text-dark/50'}`}>{stat.label}</p>
                            <span className="text-xs font-medium text-green-500 flex items-center gap-0.5">
                              <TrendingUp className="w-3 h-3" />
                              {stat.change}
                            </span>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>

                  {/* API Key Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className={`relative p-5 rounded-2xl overflow-hidden ${
                      theme === 'dark' ? 'bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20' : 'bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200'
                    }`}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-500 opacity-10 rounded-full blur-3xl" />
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                          <Key className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className={`font-semibold ${theme === 'light' ? 'text-dark' : 'text-white'}`}>
                            {t.dashboard?.apiKey || 'API Key'}
                          </h3>
                          <p className={`text-xs ${theme === 'dark' ? 'text-light/50' : 'text-dark/50'}`}>
                            {t.dashboard?.apiKeyNote || 'Use this key to access storage and API endpoints'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Shield className="w-4 h-4 text-green-500" />
                        <span className="text-xs text-green-500 font-medium">Secure</span>
                      </div>
                    </div>
                    <div className={`flex items-center gap-2 p-3 rounded-xl font-mono text-sm ${
                      theme === 'dark' ? 'bg-black/30 border border-white/10' : 'bg-white border border-slate-200'
                    }`}>
                      <code className={`flex-1 text-sm ${theme === 'dark' ? 'text-indigo-300' : 'text-indigo-600'}`}>
                        {showApiKey ? subscription.apiKey : '•••••••••••••••••••••••••••••••'}
                      </code>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setShowApiKey(!showApiKey)}
                        className={`p-2 rounded-lg transition-colors ${
                          theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                        }`}
                      >
                        {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={copyApiKey}
                        className={`p-2 rounded-lg transition-colors ${
                          theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                        }`}
                      >
                        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                      </motion.button>
                    </div>
                  </motion.div>

                  {/* Storage + Features Grid */}
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Storage Card */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className={`p-5 rounded-2xl ${
                        theme === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-white border border-slate-200 shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                            <HardDrive className="w-5 h-5 text-white" />
                          </div>
                          <h3 className={`font-semibold ${theme === 'light' ? 'text-dark' : 'text-white'}`}>
                            {t.dashboard?.storageUsage || 'Storage Usage'}
                          </h3>
                        </div>
                        <span className={`text-sm font-medium ${theme === 'dark' ? 'text-light/70' : 'text-dark/70'}`}>
                          {storagePercent.toFixed(1)}%
                        </span>
                      </div>
                      <div className={`h-4 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${storagePercent}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 relative"
                        >
                          <div className="absolute inset-0 bg-gradient-to-t from-white/0 to-white/30" />
                        </motion.div>
                      </div>
                      <div className="flex justify-between mt-2">
                        <span className={`text-sm ${theme === 'dark' ? 'text-light/50' : 'text-dark/50'}`}>
                          {subscription.storageUsed} GB used
                        </span>
                        <span className={`text-sm ${theme === 'dark' ? 'text-light/50' : 'text-dark/50'}`}>
                          {subscription.storage} GB total
                        </span>
                      </div>
                    </motion.div>

                    {/* Features Card */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className={`p-5 rounded-2xl ${
                        theme === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-white border border-slate-200 shadow-sm'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center">
                          <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <h3 className={`font-semibold ${theme === 'light' ? 'text-dark' : 'text-white'}`}>
                          {t.dashboard?.planFeatures || 'Plan Features'}
                        </h3>
                      </div>
                      <div className="space-y-2">
                        {subscription.features.slice(0, 4).map((feature, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                              <Check className="w-3 h-3 text-green-500" />
                            </div>
                            <span className={`text-sm ${theme === 'dark' ? 'text-light/70' : 'text-dark/70'}`}>
                              {feature}
                            </span>
                          </div>
                        ))}
                        {subscription.features.length > 4 && (
                          <p className={`text-xs mt-2 ${theme === 'dark' ? 'text-light/40' : 'text-dark/40'}`}>
                            +{subscription.features.length - 4} more features
                          </p>
                        )}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'storage' && (
                <motion.div
                  key="storage"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Storage Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className={`text-lg font-semibold ${theme === 'light' ? 'text-dark' : 'text-white'}`}>
                        {t.dashboard?.yourFiles || 'Your Files'}
                      </h3>
                      <p className={`text-sm ${theme === 'dark' ? 'text-light/50' : 'text-dark/50'}`}>
                        Manage your cloud storage
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${
                          theme === 'dark' ? 'bg-white/10 hover:bg-white/15' : 'bg-slate-100 hover:bg-slate-200'
                        }`}
                      >
                        <Upload className="w-4 h-4" />
                        Upload
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-accent text-white text-sm font-medium"
                      >
                        <RefreshCw className="w-4 h-4" />
                        {t.dashboard?.sync || 'Sync'}
                      </motion.button>
                    </div>
                  </div>

                  {/* Files List */}
                  <div className="space-y-3">
                    {storageFiles.map((file, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ scale: 1.01, x: 4 }}
                        className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer group ${
                          theme === 'dark' ? 'bg-white/5 hover:bg-white/10 border border-white/5' : 'bg-white hover:bg-slate-50 border border-slate-200 shadow-sm'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${file.color} flex items-center justify-center text-2xl`}>
                            {file.icon}
                          </div>
                          <div>
                            <p className={`font-medium ${theme === 'light' ? 'text-dark' : 'text-white'}`}>{file.name}</p>
                            <p className={`text-sm ${theme === 'dark' ? 'text-light/50' : 'text-dark/50'}`}>
                              {file.size} • {file.date}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className={`p-2 rounded-lg ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-slate-100'}`}
                          >
                            <Download className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className={`p-2 rounded-lg ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-slate-100'}`}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className={`p-2 rounded-lg ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-slate-100'}`}
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <p className={`text-center text-sm ${theme === 'dark' ? 'text-light/40' : 'text-dark/40'}`}>
                    {t.dashboard?.storageNote || 'Connect your storage via API to manage files'}
                  </p>
                </motion.div>
              )}

              {activeTab === 'activity' && (
                <motion.div
                  key="activity"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className={`text-lg font-semibold ${theme === 'light' ? 'text-dark' : 'text-white'}`}>
                        {t.dashboard?.recentChanges || 'Recent Changes'}
                      </h3>
                      <p className={`text-sm ${theme === 'dark' ? 'text-light/50' : 'text-dark/50'}`}>
                        Track your project activity
                      </p>
                    </div>
                  </div>

                  <div className="relative">
                    <div className={`absolute left-6 top-0 bottom-0 w-0.5 ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`} />
                    
                    <div className="space-y-4">
                      {recentActivity.map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="relative flex items-start gap-4 pl-12"
                        >
                          <div className={`absolute left-4 w-5 h-5 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                            {item.type === 'file' ? (
                              <FileCode className="w-3 h-3 text-white" />
                            ) : (
                              <FolderOpen className="w-3 h-3 text-white" />
                            )}
                          </div>
                          <div className={`flex-1 p-4 rounded-2xl ${
                            theme === 'dark' ? 'bg-white/5 border border-white/5' : 'bg-white border border-slate-200 shadow-sm'
                          }`}>
                            <div className="flex items-center justify-between">
                              <p className={`font-medium ${theme === 'light' ? 'text-dark' : 'text-white'}`}>{item.name}</p>
                              <span className={`px-2 py-0.5 rounded-full text-xs ${
                                item.action === 'created' 
                                  ? 'bg-green-500/20 text-green-500' 
                                  : 'bg-blue-500/20 text-blue-500'
                              }`}>
                                {item.action}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 mt-1">
                              <Clock className={`w-3 h-3 ${theme === 'dark' ? 'text-light/40' : 'text-dark/40'}`} />
                              <span className={`text-xs ${theme === 'dark' ? 'text-light/40' : 'text-dark/40'}`}>{item.time}</span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default Dashboard
