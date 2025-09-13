import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { TrendingUp, TrendingDown, DollarSign, BarChart3 } from 'lucide-react';
import { formatCurrency, formatPercentage } from '../lib/utils';

export function SimulationFrame({ 
  variant = 'interactive',
  title = 'Trading Simulation',
  balance = 10000,
  cryptoData = [],
  onTrade,
  className 
}) {
  const [selectedCrypto, setSelectedCrypto] = React.useState(null);
  const [tradeAmount, setTradeAmount] = React.useState('');
  const [tradeType, setTradeType] = React.useState('buy');

  const isReadOnly = variant === 'readOnly';

  const handleTrade = () => {
    if (!selectedCrypto || !tradeAmount) return;
    
    onTrade?.({
      crypto: selectedCrypto,
      amount: parseFloat(tradeAmount),
      type: tradeType,
      price: selectedCrypto.price
    });
    
    setTradeAmount('');
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          {title}
        </CardTitle>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Portfolio Balance:</span>
            <span className="font-semibold">{formatCurrency(balance)}</span>
          </div>
          {!isReadOnly && (
            <Badge variant="outline">Practice Mode</Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Crypto List */}
        <div className="grid gap-3">
          <h4 className="font-medium text-sm text-muted-foreground">Available Cryptocurrencies</h4>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {cryptoData.map((crypto) => (
              <div
                key={crypto.id}
                className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                  selectedCrypto?.id === crypto.id 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setSelectedCrypto(crypto)}
              >
                <div className="flex items-center gap-3">
                  {crypto.image && (
                    <img src={crypto.image} alt={crypto.name} className="h-6 w-6 rounded-full" />
                  )}
                  <div>
                    <div className="font-medium text-sm">{crypto.symbol.toUpperCase()}</div>
                    <div className="text-xs text-muted-foreground">{crypto.name}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-sm">{formatCurrency(crypto.price)}</div>
                  <div className={`flex items-center gap-1 text-xs ${
                    crypto.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {crypto.priceChange24h >= 0 ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {formatPercentage(crypto.priceChange24h)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trading Interface */}
        {!isReadOnly && selectedCrypto && (
          <div className="border rounded-lg p-4 space-y-4">
            <h4 className="font-medium">Trade {selectedCrypto.symbol.toUpperCase()}</h4>
            
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={tradeType === 'buy' ? 'primary' : 'outline'}
                onClick={() => setTradeType('buy')}
                size="sm"
              >
                Buy
              </Button>
              <Button
                variant={tradeType === 'sell' ? 'primary' : 'outline'}
                onClick={() => setTradeType('sell')}
                size="sm"
              >
                Sell
              </Button>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Amount (USD)</label>
              <input
                type="number"
                value={tradeAmount}
                onChange={(e) => setTradeAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <div className="text-xs text-muted-foreground">
                {tradeAmount && `≈ ${(parseFloat(tradeAmount) / selectedCrypto.price).toFixed(6)} ${selectedCrypto.symbol.toUpperCase()}`}
              </div>
            </div>

            <Button 
              onClick={handleTrade}
              className="w-full"
              disabled={!tradeAmount || parseFloat(tradeAmount) <= 0}
            >
              Execute {tradeType === 'buy' ? 'Buy' : 'Sell'} Order
            </Button>
          </div>
        )}

        {isReadOnly && (
          <div className="text-center py-8 text-muted-foreground">
            <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>Connect your wallet or upgrade to access interactive trading</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}