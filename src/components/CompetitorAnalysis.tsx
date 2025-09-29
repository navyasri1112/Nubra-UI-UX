import React, { useState, useMemo } from 'react';
import { Search, Filter, TrendingUp, Star, ExternalLink, BarChart3, DollarSign, Zap, Users, Award, Calendar } from 'lucide-react';

interface Platform {
  id: string;
  name: string;
  logo: string;
  description: string;
  backtesting: number;
  algoTrading: number;
  easeOfUse: number;
  pricing: 'Free' | 'Paid' | 'Freemium';
  pricingDetails: string;
  features: string[];
  pros: string[];
  cons: string[];
  rating: number;
  users: string;
  founded: string;
  category: string;
}

const CompetitorAnalysis: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'rating' | 'backtesting' | 'algoTrading' | 'easeOfUse'>('rating');
  const [filterBy, setFilterBy] = useState<'all' | 'Free' | 'Paid' | 'Freemium'>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null);

  const platforms: Platform[] = [
    {
      id: 'zerodha-streak',
      name: 'Zerodha Streak',
      logo: '🚀',
      description: 'Popular algo trading platform in India with simple strategy creation',
      backtesting: 8,
      algoTrading: 9,
      easeOfUse: 9,
      pricing: 'Freemium',
      pricingDetails: 'Free basic plan, ₹499/month pro',
      features: ['Visual Strategy Builder', 'Paper Trading', 'Live Trading', 'Mobile App'],
      pros: ['User-friendly interface', 'Strong community', 'Good documentation'],
      cons: ['Limited to Indian markets', 'Basic backtesting'],
      rating: 4.5,
      users: '500K+',
      founded: '2019',
      category: 'Retail'
    },
    {
      id: 'tradingview',
      name: 'TradingView',
      logo: '📊',
      description: 'Comprehensive charting and social trading platform',
      backtesting: 7,
      algoTrading: 6,
      easeOfUse: 8,
      pricing: 'Freemium',
      pricingDetails: 'Free basic, $14.95-59.95/month',
      features: ['Advanced Charting', 'Pine Script', 'Social Trading', 'Alerts'],
      pros: ['Excellent charts', 'Large community', 'Multi-asset support'],
      cons: ['Limited algo trading', 'Expensive premium plans'],
      rating: 4.4,
      users: '50M+',
      founded: '2011',
      category: 'Professional'
    },
    {
      id: 'algobulls',
      name: 'AlgoBulls',
      logo: '🤖',
      description: 'Advanced algorithmic trading platform with institutional features',
      backtesting: 9,
      algoTrading: 10,
      easeOfUse: 6,
      pricing: 'Paid',
      pricingDetails: '₹999-4999/month based on features',
      features: ['Advanced Backtesting', 'API Trading', 'Risk Management', 'Multi-broker Support'],
      pros: ['Powerful backtesting', 'Professional features', 'Good API'],
      cons: ['Steep learning curve', 'Expensive for beginners'],
      rating: 4.2,
      users: '100K+',
      founded: '2017',
      category: 'Professional'
    },
    {
      id: 'nubra',
      name: 'Nubra',
      logo: '⚡',
      description: 'AI-powered trading platform with smart automation',
      backtesting: 8,
      algoTrading: 8,
      easeOfUse: 7,
      pricing: 'Freemium',
      pricingDetails: 'Free trial, ₹1999/month premium',
      features: ['AI Strategies', 'Portfolio Management', 'Risk Analytics', 'Real-time Alerts'],
      pros: ['AI-powered insights', 'Good risk management', 'Modern interface'],
      cons: ['Newer platform', 'Limited track record'],
      rating: 4.0,
      users: '50K+',
      founded: '2021',
      category: 'AI-Powered'
    },
    {
      id: 'quantconnect',
      name: 'QuantConnect',
      logo: '🔬',
      description: 'Open-source algorithmic trading platform for quants',
      backtesting: 10,
      algoTrading: 10,
      easeOfUse: 4,
      pricing: 'Freemium',
      pricingDetails: 'Free basic, $20-200/month',
      features: ['Multiple Languages', 'Research Environment', 'Live Trading', 'Data Library'],
      pros: ['Powerful platform', 'Open source', 'Great for developers'],
      cons: ['Complex for beginners', 'Requires coding'],
      rating: 4.6,
      users: '200K+',
      founded: '2013',
      category: 'Institutional'
    },
    {
      id: 'metatrader',
      name: 'MetaTrader 5',
      logo: '🏛️',
      description: 'Popular forex and CFD trading platform',
      backtesting: 8,
      algoTrading: 9,
      easeOfUse: 6,
      pricing: 'Free',
      pricingDetails: 'Free platform, broker fees apply',
      features: ['Expert Advisors', 'Strategy Tester', 'Market Analysis', 'Mobile Trading'],
      pros: ['Industry standard', 'Powerful testing', 'Large community'],
      cons: ['Complex interface', 'Mainly for forex'],
      rating: 4.3,
      users: '10M+',
      founded: '2010',
      category: 'Forex'
    }
  ];

  const filteredAndSortedPlatforms = useMemo(() => {
    let filtered = platforms.filter(platform =>
      platform.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterBy === 'all' || platform.pricing === filterBy)
    );

    return filtered.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return (b[sortBy] as number) - (a[sortBy] as number);
    });
  }, [searchTerm, sortBy, filterBy]);

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-slate-300'
        }`}
      />
    ));
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30';
    if (score >= 6) return 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30';
    return 'text-red-500 bg-red-100 dark:bg-red-900/30';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Competitor Analysis</h1>
          </div>
          <p className="text-slate-600 dark:text-slate-300 mt-2">
            Compare top algorithmic trading platforms and their features
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search platforms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-emerald-400 transition-all duration-200"
            />
          </div>
          
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value as any)}
            className="px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-emerald-400 transition-all duration-200"
          >
            <option value="all">All Pricing</option>
            <option value="Free">Free</option>
            <option value="Freemium">Freemium</option>
            <option value="Paid">Paid</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-emerald-400 transition-all duration-200"
          >
            <option value="rating">Sort by Rating</option>
            <option value="name">Sort by Name</option>
            <option value="backtesting">Sort by Backtesting</option>
            <option value="algoTrading">Sort by Algo Trading</option>
            <option value="easeOfUse">Sort by Ease of Use</option>
          </select>
        </div>
      </div>

      {/* Interactive Bar Chart Visualization */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 dark:border-slate-700/50">
        <div className="flex items-center space-x-2 mb-6">
          <BarChart3 className="w-5 h-5 text-blue-500 dark:text-emerald-400" />
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Platform Comparison Chart</h3>
        </div>
        
        <div className="space-y-4">
          {filteredAndSortedPlatforms.slice(0, 5).map((platform) => (
            <div key={platform.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-lg">{platform.logo}</div>
                  <span className="font-medium text-slate-800 dark:text-white">{platform.name}</span>
                </div>
                <div className="flex items-center space-x-1">
                  {getRatingStars(platform.rating)}
                  <span className="text-sm text-slate-600 dark:text-slate-300 ml-1">{platform.rating}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-600 dark:text-slate-400">Backtesting</span>
                    <span className="text-xs font-medium text-slate-800 dark:text-white">{platform.backtesting}/10</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${platform.backtesting * 10}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-600 dark:text-slate-400">Algo Trading</span>
                    <span className="text-xs font-medium text-slate-800 dark:text-white">{platform.algoTrading}/10</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full transition-all duration-1000 ease-out delay-200"
                      style={{ width: `${platform.algoTrading * 10}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-600 dark:text-slate-400">Ease of Use</span>
                    <span className="text-xs font-medium text-slate-800 dark:text-white">{platform.easeOfUse}/10</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out delay-400"
                      style={{ width: `${platform.easeOfUse * 10}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Platform Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAndSortedPlatforms.map((platform) => (
          <div
            key={platform.id}
            className="group bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 dark:border-slate-700/50 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer"
            onClick={() => setSelectedPlatform(platform)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{platform.logo}</div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">{platform.name}</h3>
                  <div className="flex items-center space-x-1">
                    {getRatingStars(platform.rating)}
                    <span className="text-sm text-slate-600 dark:text-slate-300 ml-1">
                      {platform.rating}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                  platform.pricing === 'Free' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                  platform.pricing === 'Freemium' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                  'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
                }`}>
                  {platform.pricing}
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 mt-2 transition-colors" />
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2">
              {platform.description}
            </p>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 ${getScoreColor(platform.backtesting)}`}>
                  <span className="text-xs font-bold">{platform.backtesting}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Backtesting</p>
              </div>
              <div className="text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 ${getScoreColor(platform.algoTrading)}`}>
                  <span className="text-xs font-bold">{platform.algoTrading}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Algo Trading</p>
              </div>
              <div className="text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 ${getScoreColor(platform.easeOfUse)}`}>
                  <span className="text-xs font-bold">{platform.easeOfUse}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Ease of Use</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-center space-x-1">
                <Users className="w-3 h-3" />
                <span>{platform.users}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>{platform.founded}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Modal */}
      {selectedPlatform && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">{selectedPlatform.logo}</div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                      {selectedPlatform.name}
                    </h2>
                    <div className="flex items-center space-x-1">
                      {getRatingStars(selectedPlatform.rating)}
                      <span className="text-slate-600 dark:text-slate-300 ml-2">
                        {selectedPlatform.rating} • {selectedPlatform.users} users
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPlatform(null)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">Description</h3>
                <p className="text-slate-600 dark:text-slate-300">{selectedPlatform.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <BarChart3 className="w-6 h-6 text-blue-500" />
                  </div>
                  <div className="text-2xl font-bold text-slate-800 dark:text-white">
                    {selectedPlatform.backtesting}/10
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Backtesting</p>
                </div>
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Zap className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div className="text-2xl font-bold text-slate-800 dark:text-white">
                    {selectedPlatform.algoTrading}/10
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Algo Trading</p>
                </div>
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                  <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Star className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div className="text-2xl font-bold text-slate-800 dark:text-white">
                    {selectedPlatform.easeOfUse}/10
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Ease of Use</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">Key Features</h3>
                  <ul className="space-y-2">
                    {selectedPlatform.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-slate-600 dark:text-slate-300">
                        <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">Pricing</h3>
                  <div className="bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-700/50 dark:to-blue-900/20 rounded-xl p-4 border border-slate-200 dark:border-slate-600">
                    <div className="flex items-center space-x-2 mb-3">
                      <DollarSign className="w-5 h-5 text-green-500" />
                      <span className="font-medium text-slate-800 dark:text-white">Pricing Details</span>
                    </div>
                    <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium mb-2 ${
                      selectedPlatform.pricing === 'Free' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                      selectedPlatform.pricing === 'Freemium' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                      'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
                    }`}>
                      {selectedPlatform.pricing}
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">{selectedPlatform.pricingDetails}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">Pros</h3>
                  <ul className="space-y-2">
                    {selectedPlatform.pros.map((pro, index) => (
                      <li key={index} className="flex items-center text-emerald-600 dark:text-emerald-400">
                        <div className="w-6 h-6 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mr-3">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                        </div>
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">Cons</h3>
                  <ul className="space-y-2">
                    {selectedPlatform.cons.map((con, index) => (
                      <li key={index} className="flex items-center text-red-500 dark:text-red-400">
                        <div className="w-6 h-6 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center mr-3">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        </div>
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompetitorAnalysis;