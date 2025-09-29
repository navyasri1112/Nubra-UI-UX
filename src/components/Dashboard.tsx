import React, { useState } from 'react';
import { BarChart3, BookOpen, Users, TrendingUp, Moon, Sun, ArrowRight, Zap, Target, Shield, Sparkles } from 'lucide-react';
import CompetitorAnalysis from './CompetitorAnalysis';
import JournalToStrategy from './JournalToStrategy';
import { useTheme } from '../context/ThemeContext';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'competitors' | 'journal'>('overview');
  const { isDark, toggleTheme } = useTheme();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'competitors', label: 'Competitor Analysis', icon: Users },
    { id: 'journal', label: 'Journal to Strategy', icon: BookOpen },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'competitors':
        return <CompetitorAnalysis />;
      case 'journal':
        return <JournalToStrategy />;
      default:
        return (
          <div className="space-y-6">
            {/* Hero Banner */}
            <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-emerald-600 dark:from-slate-800 dark:via-blue-900 dark:to-emerald-900 rounded-3xl p-8 md:p-12 text-white">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-emerald-600/20 backdrop-blur-3xl"></div>
              <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-white/10 to-transparent rounded-full -translate-y-48 translate-x-48"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-emerald-400/20 to-transparent rounded-full translate-y-32 -translate-x-32"></div>
              
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center space-x-2 mb-4">
                    <Sparkles className="w-6 h-6 text-emerald-300" />
                    <span className="text-emerald-300 font-medium">AI-Powered Trading</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                    Transform Your Trading
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-blue-300">
                      Into Automation
                    </span>
                  </h1>
                  <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                    Analyze competitors, convert manual trades to strategies, and automate your trading decisions with advanced AI insights.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => setActiveTab('journal')}
                      className="group flex items-center justify-center space-x-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                    >
                      <span>Start Converting Trades</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button 
                      onClick={() => setActiveTab('competitors')}
                      className="flex items-center justify-center space-x-2 px-8 py-4 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-all duration-300"
                    >
                      <span>Explore Platforms</span>
                    </button>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="relative z-10 bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-white/10 rounded-xl">
                        <TrendingUp className="w-8 h-8 mx-auto mb-2 text-emerald-300" />
                        <div className="text-2xl font-bold">87%</div>
                        <div className="text-sm text-blue-200">Success Rate</div>
                      </div>
                      <div className="text-center p-4 bg-white/10 rounded-xl">
                        <Zap className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                        <div className="text-2xl font-bold">24</div>
                        <div className="text-sm text-blue-200">Active Strategies</div>
                      </div>
                      <div className="text-center p-4 bg-white/10 rounded-xl">
                        <Target className="w-8 h-8 mx-auto mb-2 text-pink-300" />
                        <div className="text-2xl font-bold">₹12.4K</div>
                        <div className="text-sm text-blue-200">Today's P&L</div>
                      </div>
                      <div className="text-center p-4 bg-white/10 rounded-xl">
                        <Shield className="w-8 h-8 mx-auto mb-2 text-blue-300" />
                        <div className="text-2xl font-bold">2.1%</div>
                        <div className="text-sm text-blue-200">Max Drawdown</div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-emerald-400 to-blue-400 rounded-full opacity-20 animate-pulse"></div>
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-tr from-blue-400 to-purple-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-300">Total Strategies</p>
                    <p className="text-2xl font-bold text-slate-800 dark:text-white">24</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-300">Active Trades</p>
                    <p className="text-2xl font-bold text-slate-800 dark:text-white">8</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-300">P&L Today</p>
                    <p className="text-2xl font-bold text-emerald-500">+₹12,450</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-300">Success Rate</p>
                    <p className="text-2xl font-bold text-slate-800 dark:text-white">87%</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-8 border border-white/20 dark:border-slate-700/50">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Platform Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Key Features</h3>
                  <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                    <li className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                        <Users className="w-4 h-4 text-blue-500" />
                      </div>
                      Advanced competitor analysis dashboard
                    </li>
                    <li className="flex items-center">
                      <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mr-3">
                        <Zap className="w-4 h-4 text-emerald-500" />
                      </div>
                      AI-powered strategy generation from trade logs
                    </li>
                    <li className="flex items-center">
                      <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mr-3">
                        <TrendingUp className="w-4 h-4 text-purple-500" />
                      </div>
                      Real-time market insights and analytics
                    </li>
                    <li className="flex items-center">
                      <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mr-3">
                        <Shield className="w-4 h-4 text-orange-500" />
                      </div>
                      Automated backtesting capabilities
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Getting Started</h3>
                  <div className="space-y-3">
                    <button 
                      onClick={() => setActiveTab('competitors')}
                      className="group w-full text-left p-4 bg-gradient-to-r from-blue-500/10 to-emerald-500/10 hover:from-blue-500/20 hover:to-emerald-500/20 border border-blue-500/20 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-blue-600 dark:text-blue-400 font-medium">Explore Competitor Analysis</div>
                          <div className="text-sm text-slate-500 dark:text-slate-400">Compare trading platforms and features</div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-blue-500 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                    
                    <button 
                      onClick={() => setActiveTab('journal')}
                      className="group w-full text-left p-4 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 hover:from-emerald-500/20 hover:to-blue-500/20 border border-emerald-500/20 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-emerald-600 dark:text-emerald-400 font-medium">Try Journal to Strategy</div>
                          <div className="text-sm text-slate-500 dark:text-slate-400">Convert manual trades to automated strategies</div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-emerald-500 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-white/20 dark:border-slate-700/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <TrendingUp className="w-8 h-8 text-blue-500 dark:text-emerald-400" />
              <h1 className="text-xl font-bold text-slate-800 dark:text-white">TradingPro</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border-b border-white/20 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 dark:border-emerald-400 text-blue-600 dark:text-emerald-400'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;