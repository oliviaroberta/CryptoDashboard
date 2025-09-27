import React, { useState, useEffect } from 'react';
import { RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';
import CryptoCard from './CryptoCard';

interface CryptoData {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  image: string;
  total_volume: number;
}

const CryptoDashboard = () => {
  const [cryptos, setCryptos] = useState<CryptoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [error, setError] = useState<string | null>(null);
  const [isUsingCachedData, setIsUsingCachedData] = useState(false);

  const CACHE_KEY = 'crypto-dashboard-cache';
  const CACHE_TIME_KEY = 'crypto-dashboard-cache-time';
  const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

  const saveCachedData = (data: CryptoData[]) => {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
      localStorage.setItem(CACHE_TIME_KEY, Date.now().toString());
    } catch (err) {
      console.error('Failed to save cached data:', err);
    }
  };

  const loadCachedData = () => {
    try {
      const cachedData = localStorage.getItem(CACHE_KEY);
      const cachedTime = localStorage.getItem(CACHE_TIME_KEY);
      
      if (cachedData && cachedTime) {
        const data = JSON.parse(cachedData);
        const cacheAge = Date.now() - parseInt(cachedTime);
        
        if (cacheAge < CACHE_DURATION) {
          setCryptos(data);
          setLastUpdated(new Date(parseInt(cachedTime)));
          setIsUsingCachedData(true);
          setLoading(false);
          return true;
        }
      }
    } catch (err) {
      console.error('Failed to load cached data:', err);
    }
    return false;
  };

  const fetchCryptoData = async () => {
    try {
      setError(null);
      const response = await fetch(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=12&page=1&sparkline=false&price_change_percentage=24h'
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch crypto data');
      }
      
      const data = await response.json();
      setCryptos(data);
      setLastUpdated(new Date());
      setIsUsingCachedData(false);
      saveCachedData(data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching crypto data:', err);
      
      // If fetch fails and we have cached data, keep using it
      if (cryptos.length > 0) {
        setError('Connection lost. Showing cached data.');
        setIsUsingCachedData(true);
      } else {
        // Only show full error if no cached data available
        const hasCachedData = loadCachedData();
        if (!hasCachedData) {
          setError('Failed to load cryptocurrency data. Please try again.');
        } else {
          setError('Connection lost. Showing cached data.');
        }
      }
      setLoading(false);
    }
  };

  useEffect(() => {
    // Load cached data first if available
    const hasCachedData = loadCachedData();
    
    // Then fetch fresh data
    fetchCryptoData();
    
    // Auto-refresh every 60 seconds
    const interval = setInterval(fetchCryptoData, 60000);
    
    return () => clearInterval(interval);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  if (error && cryptos.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center space-y-4">
          <div className="text-red-400 text-xl">⚠️ {error}</div>
          <button
            onClick={fetchCryptoData}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold gradient-text">
            Crypto Dashboard
          </h1>
          <p className="text-muted-foreground text-lg">
            Real-time cryptocurrency market data
          </p>
          
          {/* Error Banner for Cached Data */}
          {error && isUsingCachedData && (
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 mx-auto max-w-md">
              <div className="flex items-center gap-2 text-yellow-400 text-sm">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span>{error}</span>
              </div>
            </div>
          )}
          
          {/* Status Bar */}
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                isUsingCachedData 
                  ? 'bg-yellow-400' 
                  : 'bg-crypto-green animate-pulse'
              }`}></div>
              <span>{isUsingCachedData ? 'Cached Data' : 'Live Data'}</span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              <span>Last updated: {formatTime(lastUpdated)}</span>
            </div>
            <button
              onClick={fetchCryptoData}
              disabled={loading}
              className="flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Market Overview */}
        {!loading && cryptos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="crypto-card text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-crypto-green" />
                <span className="text-sm text-muted-foreground">Gainers</span>
              </div>
              <div className="text-2xl font-bold text-crypto-green">
                {cryptos.filter(c => c.price_change_percentage_24h > 0).length}
              </div>
            </div>
            
            <div className="crypto-card text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-sm text-muted-foreground">Total Market Cap</span>
              </div>
              <div className="text-2xl font-bold">
                ${(cryptos.reduce((acc, c) => acc + c.market_cap, 0) / 1e12).toFixed(2)}T
              </div>
            </div>
            
            <div className="crypto-card text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingDown className="w-5 h-5 text-crypto-red" />
                <span className="text-sm text-muted-foreground">Losers</span>
              </div>
              <div className="text-2xl font-bold text-crypto-red">
                {cryptos.filter(c => c.price_change_percentage_24h < 0).length}
              </div>
            </div>
          </div>
        )}

        {/* Crypto Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 12 }).map((_, index) => (
              <div key={index} className="crypto-card animate-pulse">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-muted rounded-full"></div>
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-6 bg-muted rounded"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cryptos.map((crypto, index) => (
              <CryptoCard 
                key={crypto.id} 
                crypto={crypto} 
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CryptoDashboard;