import { createPublicClient, http, fallback, defineChain } from 'viem';
import { WORLDCHAIN } from '@/config/chain';

export const worldchain = defineChain({
  id: WORLDCHAIN.id,
  name: WORLDCHAIN.name,
  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: { default: { http: [WORLDCHAIN.rpc] } },
  blockExplorers: { default: { name: 'Worldscan', url: WORLDCHAIN.explorer } },
  contracts: {
    // viem usa esto automáticamente en publicClient.multicall()
    multicall3: { address: WORLDCHAIN.multicall3 as `0x${string}` },
  },
});

// Cliente con fallback: si el RPC principal da 429 o se cae, viem prueba el
// siguiente de la lista automáticamente. Esto arregla los balances que no
// cargaban por rate-limit del endpoint público.
const rpcUrls = [WORLDCHAIN.rpc, ...WORLDCHAIN.rpcFallbacks];

export const publicClient = createPublicClient({
  chain: worldchain,
  transport: fallback(
    rpcUrls.map((url) =>
      http(url, {
        // reintenta un par de veces ante errores transitorios (incl. 429)
        retryCount: 2,
        retryDelay: 300,
        timeout: 12_000,
      })
    )
  ),
  // agrupa lecturas simultáneas en una sola petición multicall
  batch: { multicall: true },
});
