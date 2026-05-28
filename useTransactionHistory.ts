export type SwapToken = {
  address: `0x${string}`;
  symbol: string;
  name: string;
  decimals: number;
  logo: string;
};

// === IMPORTANTE: Address de NXCH ===
// NXCH se usa SOLO para detectar descuento en fees (0.1% en vez de 0.3%).
// NO aparece como token swappeable hasta que tenga mas liquidez en Uniswap.
// Cuando agregues 500+ USD al pool, mover NXCH_METADATA al array SWAP_TOKENS.
export const NXCH_ADDRESS =
  '0x7c72F1327590f6e42d71c9b9512e0B320fBcfC1D' as const;

export const NXCH_METADATA: SwapToken = {
  address: NXCH_ADDRESS,
  symbol: 'NXCH',
  name: 'NexChain Token',
  decimals: 18,
  logo: '',
};

// Tokens disponibles para swap (verificados con liquidez en Uniswap V3 World Chain)
// USDT removido por poca liquidez en World Chain (solo USDC tiene liquidez decente).
export const SWAP_TOKENS: SwapToken[] = [
  {
    address: '0x2cFc85d8E48F8EAB294be644d9E25C3030863003',
    symbol: 'WLD',
    name: 'Worldcoin',
    decimals: 18,
    logo: 'https://assets.coingecko.com/coins/images/31069/standard/worldcoin.jpeg',
  },
  {
    address: '0x79A02482A880bCE3F13e09Da970dC34db4CD24d1',
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
    logo: 'https://assets.coingecko.com/coins/images/6319/standard/usdc.png',
  },
  {
    address: '0x4200000000000000000000000000000000000006',
    symbol: 'WETH',
    name: 'Wrapped Ether',
    decimals: 18,
    logo: 'https://assets.coingecko.com/coins/images/2518/standard/weth.png',
  },
  {
    address: '0x03C7054BCB39f7b2e5B2c7AcB37583e32D70Cfa3',
    symbol: 'WBTC',
    name: 'Wrapped BTC',
    decimals: 8,
    logo: 'https://assets.coingecko.com/coins/images/7598/standard/wrapped_bitcoin_wbtc.png',
  },
  {
    address: NXCH_ADDRESS,
    symbol: 'NXCH',
    name: 'NexChain Token',
    decimals: 18,
    logo: 'https://i.ibb.co/4Zxnzjjq/3-C8-E7-D07-87-DE-4-F10-8952-F14-DCA7-E5-B45.jpg',
  },
];

// Tokens visibles en la lista del wallet
// SIEMPRE se muestran a todos los usuarios (curados por Andres)
export const VISIBLE_TOKENS: SwapToken[] = SWAP_TOKENS;

export function findToken(address: string): SwapToken | undefined {
  return VISIBLE_TOKENS.find(
    (t) => t.address.toLowerCase() === address.toLowerCase()
  );
}

export function isKnownToken(address: string): boolean {
  return VISIBLE_TOKENS.some(
    (t) => t.address.toLowerCase() === address.toLowerCase()
  );
}
