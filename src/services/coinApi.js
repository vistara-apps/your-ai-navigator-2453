const COINGECKO_API = 'https://api.coingecko.com/api/v3';

export async function getCryptoPrice(coinId) {
  try {
    const response = await fetch(`${COINGECKO_API}/simple/price?ids=${coinId}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true`);
    const data = await response.json();
    return data[coinId];
  } catch (error) {
    console.error('Price fetch error:', error);
    return {
      usd: 0,
      usd_24h_change: 0,
      usd_market_cap: 0
    };
  }
}

export async function getCryptoData(coinId) {
  try {
    const response = await fetch(`${COINGECKO_API}/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=true&developer_data=true`);
    const data = await response.json();
    
    return {
      id: data.id,
      name: data.name,
      symbol: data.symbol,
      description: data.description?.en || 'No description available',
      website: data.links?.homepage?.[0] || '',
      whitepaper: data.links?.whitepaper || '',
      github: data.links?.repos_url?.github?.[0] || '',
      price: data.market_data?.current_price?.usd || 0,
      marketCap: data.market_data?.market_cap?.usd || 0,
      volume: data.market_data?.total_volume?.usd || 0,
      priceChange24h: data.market_data?.price_change_percentage_24h || 0,
      totalSupply: data.market_data?.total_supply || 0,
      circulatingSupply: data.market_data?.circulating_supply || 0,
      image: data.image?.large || ''
    };
  } catch (error) {
    console.error('Crypto data fetch error:', error);
    throw new Error('Failed to fetch crypto data');
  }
}

export async function getTopCryptos(limit = 10) {
  try {
    const response = await fetch(`${COINGECKO_API}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false&price_change_percentage=24h`);
    const data = await response.json();
    
    return data.map(coin => ({
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol,
      price: coin.current_price,
      priceChange24h: coin.price_change_percentage_24h,
      marketCap: coin.market_cap,
      image: coin.image
    }));
  } catch (error) {
    console.error('Top cryptos fetch error:', error);
    return [];
  }
}