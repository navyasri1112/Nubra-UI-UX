import React, { useState } from 'react';
import { Plus, BookOpen, Zap, TrendingUp, Clock, Target, Brain, CheckCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface TradeEntry {
  id: string;
  date: string;
  stock: string;
  action: 'buy' | 'sell';
  quantity: number;
  price: number;
  reason: string;
  createdAt: Date;
}

interface StrategyRecommendation {
  id: string;
  title: string;
  description: string;
  logic: string;
  confidence: number;
  basedOn: string[];
}

const JournalToStrategy: React.FC = () => {
  const { isDark } = useTheme();
  const [trades, setTrades] = useState<TradeEntry[]>([]);
  const [recommendations, setRecommendations] = useState<StrategyRecommendation[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    stock: '',
    action: 'buy' as 'buy' | 'sell',
    quantity: '',
    price: '',
    reason: ''
  });

  const generateRecommendations = (trades: TradeEntry[]) => {
    if (trades.length < 2) return [];

    const recommendations: StrategyRecommendation[] = [];
    
    // Analyze patterns
    const buyTrades = trades.filter(t => t.action === 'buy');
    const stockFrequency = trades.reduce((acc, trade) => {
      acc[trade.stock] = (acc[trade.stock] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Pattern 1: Frequent stock trading
    const mostTradedStock = Object.keys(stockFrequency).reduce((a, b) => 
      stockFrequency[a] > stockFrequency[b] ? a : b
    );

    if (stockFrequency[mostTradedStock] >= 3) {
      recommendations.push({
        id: '1',
        title: `${mostTradedStock} Momentum Strategy`,
        description: `Automate your frequent ${mostTradedStock} trades based on price momentum`,
        logic: `IF ${mostTradedStock} price increases by 2% in 15 minutes, BUY 10 shares. IF price decreases by 1.5%, SELL all positions.`,
        confidence: 85,
        basedOn: [`You've traded ${mostTradedStock} ${stockFrequency[mostTradedStock]} times`]
      });
    }

    // Pattern 2: Dip buying pattern
    const dipBuying = buyTrades.filter(trade => 
      trade.reason.toLowerCase().includes('dip') || 
      trade.reason.toLowerCase().includes('fall') ||
      trade.reason.toLowerCase().includes('down')
    );

    if (dipBuying.length >= 2) {
      recommendations.push({
        id: '2',
        title: 'Systematic Dip Buying',
        description: 'Automate your dip-buying strategy with risk management',
        logic: 'IF stock falls 3-5% from day high, BUY with stop-loss at -8%. Maximum 3 positions per day.',
        confidence: 78,
        basedOn: [`${dipBuying.length} trades show dip-buying pattern`]
      });
    }

    // Pattern 3: Time-based trading
    const timePatterns = trades.map(trade => new Date(trade.date).getHours());
    const morningTrades = timePatterns.filter(hour => hour >= 9 && hour <= 11).length;
    
    if (morningTrades >= trades.length * 0.6) {
      recommendations.push({
        id: '3',
        title: 'Morning Session Automation',
        description: 'Focus your automated strategies during market opening hours',
        logic: 'Execute strategies only between 9:15 AM - 11:30 AM when volatility is highest.',
        confidence: 72,
        basedOn: [`${Math.round(morningTrades/trades.length*100)}% of your trades are in morning session`]
      });
    }

    return recommendations;
  };

  const handleAddTrade = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newTrade: TradeEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      stock: formData.stock,
      action: formData.action,
      quantity: parseInt(formData.quantity),
      price: parseFloat(formData.price),
      reason: formData.reason,
      createdAt: new Date()
    };

    const newTrades = [...trades, newTrade];
    setTrades(newTrades);
    setRecommendations(generateRecommendations(newTrades));
    
    setFormData({
      stock: '',
      action: 'buy',
      quantity: '',
      price: '',
      reason: ''
    });
    setShowForm(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Journal to Strategy</h1>
        <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Log your manual trades and get AI-powered automation suggestions
        </p>
      </div>

      {/* How it works */}
      <div className={`p-6 rounded-xl ${
        isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
      }`}>
        <h3 className="text-xl font-bold mb-4">How it Works</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${
              isDark ? 'bg-blue-900' : 'bg-blue-100'
            }`}>
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="font-semibold mb-2">1. Log Your Trades</h4>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Record your manual trades with reasons and market conditions
            </p>
          </div>
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${
              isDark ? 'bg-green-900' : 'bg-green-100'
            }`}>
              <Brain className="w-6 h-6 text-green-600" />
            </div>
            <h4 className="font-semibold mb-2">2. AI Analysis</h4>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Our AI identifies patterns and trading behaviors from your journal
            </p>
          </div>
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${
              isDark ? 'bg-purple-900' : 'bg-purple-100'
            }`}>
              <Zap className="w-6 h-6 text-purple-600" />
            </div>
            <h4 className="font-semibold mb-2">3. Get Strategies</h4>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Receive automated strategy suggestions based on your successful patterns
            </p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Trade Journal */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Trade Journal</h2>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Trade</span>
            </button>
          </div>

          {/* Add Trade Form */}
          {showForm && (
            <div className={`p-6 rounded-xl border-2 border-blue-500 ${
              isDark ? 'bg-gray-800' : 'bg-blue-50'
            }`}>
              <form onSubmit={handleAddTrade} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Stock Symbol</label>
                    <input
                      type="text"
                      required
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value.toUpperCase() })}
                      className={`w-full px-3 py-2 rounded-lg border ${
                        isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
                      } focus:outline-none focus:border-blue-500`}
                      placeholder="RELIANCE"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Action</label>
                    <select
                      value={formData.action}
                      onChange={(e) => setFormData({ ...formData, action: e.target.value as 'buy' | 'sell' })}
                      className={`w-full px-3 py-2 rounded-lg border ${
                        isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
                      } focus:outline-none focus:border-blue-500`}
                    >
                      <option value="buy">Buy</option>
                      <option value="sell">Sell</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Quantity</label>
                    <input
                      type="number"
                      required
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border ${
                        isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
                      } focus:outline-none focus:border-blue-500`}
                      placeholder="10"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Price (₹)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border ${
                        isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
                      } focus:outline-none focus:border-blue-500`}
                      placeholder="2500.00"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Reason for Trade</label>
                  <textarea
                    required
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    rows={3}
                    className={`w-full px-3 py-2 rounded-lg border ${
                      isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
                    } focus:outline-none focus:border-blue-500`}
                    placeholder="Stock fell 3% after earnings, good support level..."
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Add Trade
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Trade List */}
          <div className="space-y-4">
            {trades.length === 0 ? (
              <div className={`p-8 text-center rounded-xl ${
                isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              }`}>
                <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  No trades logged yet. Add your first trade to get started!
                </p>
              </div>
            ) : (
              trades.map((trade) => (
                <div
                  key={trade.id}
                  className={`p-4 rounded-lg border transition-colors ${
                    isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                        trade.action === 'buy'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {trade.action.toUpperCase()}
                      </span>
                      <span className="font-semibold">{trade.stock}</span>
                    </div>
                    <div className="text-right text-sm">
                      <div>{trade.quantity} × ₹{trade.price}</div>
                      <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        {new Date(trade.date).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {trade.reason}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">AI Strategy Suggestions</h2>

          {recommendations.length === 0 ? (
            <div className={`p-8 text-center rounded-xl ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
            }`}>
              <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className={`mb-2 font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Waiting for Trade Data
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Add at least 2-3 trades to start getting AI-powered strategy recommendations
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className={`p-6 rounded-xl border transition-all hover:scale-[1.02] ${
                    isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">{rec.title}</h3>
                    <div className="flex items-center space-x-2">
                      <div className={`text-sm font-medium ${
                        rec.confidence >= 80 ? 'text-green-600' : 
                        rec.confidence >= 60 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {rec.confidence}% confidence
                      </div>
                      <Target className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>

                  <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {rec.description}
                  </p>

                  <div className={`p-3 rounded-lg mb-4 ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  }`}>
                    <h4 className="font-medium mb-2 flex items-center">
                      <Zap className="w-4 h-4 mr-2 text-blue-600" />
                      Strategy Logic
                    </h4>
                    <p className={`text-sm font-mono ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {rec.logic}
                    </p>
                  </div>

                  <div>
                    <h5 className="font-medium mb-2 text-sm">Based on your trading patterns:</h5>
                    <ul className={`text-sm space-y-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {rec.basedOn.map((reason, idx) => (
                        <li key={idx} className="flex items-center">
                          <CheckCircle className="w-3 h-3 mr-2 text-green-600 flex-shrink-0" />
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}

              <div className={`p-4 rounded-lg ${
                isDark ? 'bg-blue-900 border border-blue-800' : 'bg-blue-50 border border-blue-200'
              }`}>
                <p className={`text-sm flex items-center ${
                  isDark ? 'text-blue-300' : 'text-blue-800'
                }`}>
                  <Clock className="w-4 h-4 mr-2" />
                  Keep logging trades to get more personalized strategies!
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JournalToStrategy;