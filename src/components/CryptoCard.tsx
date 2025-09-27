import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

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

interface CryptoCardProps {
  crypto: CryptoData;
  index: number;
}

const CryptoCard: React.FC<CryptoCardProps> = ({ crypto, index }) => {
  const isPositive = crypto.price_change_percentage_24h > 0;
  const changeColor = isPositive ? 'price-positive' : 'price-negative';
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  const formatPrice = (price: number) => {
    if (price < 1) {
      return `$${price.toFixed(6)}`;
    } else if (price < 100) {
      return `$${price.toFixed(2)}`;
    } else {
      return `$${price.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    }
  };

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`;
    } else if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`;
    } else if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`;
    } else {
      return `$${marketCap.toLocaleString()}`;
    }
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1e9) {
      return `$${(volume / 1e9).toFixed(2)}B`;
    } else if (volume >= 1e6) {
      return `$${(volume / 1e6).toFixed(2)}M`;
    } else {
      return `$${volume.toLocaleString()}`;
    }
  };

  return (
    <div 
      className="crypto-card group"
      style={{
        animationDelay: `${index * 50}ms`
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative">
          <img
            src={crypto.image}
            alt={crypto.name}
            className="w-10 h-10 rounded-full"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = `https://via.placeholder.com/40/3b82f6/ffffff?text=${crypto.symbol.charAt(0)}`;
            }}
          />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-crypto-green rounded-full animate-pulse"></div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">{crypto.name}</h3>
          <p className="text-sm text-muted-foreground uppercase">{crypto.symbol}</p>
        </div>
      </div>

      {/* Price */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-foreground">
            {formatPrice(crypto.current_price)}
          </div>
          <div className={`flex items-center gap-1 text-sm font-medium ${changeColor}`}>
            <TrendIcon className="w-4 h-4" />
            {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}%
          </div>
        </div>

        {/* Market Stats */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Market Cap</span>
            <span className="font-medium">{formatMarketCap(crypto.market_cap)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Volume (24h)</span>
            <span className="font-medium">{formatVolume(crypto.total_volume)}</span>
          </div>
        </div>

        {/* Price Change Indicator */}
        <div className="mt-4 pt-3 border-t border-border">
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span>Live Price</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CryptoCard;