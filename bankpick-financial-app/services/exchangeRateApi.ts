// Public read-only exchange rate API. No API key or bank data is required.
export const EXCHANGE_RATE_URL = 'https://open.er-api.com/v6/latest/USD';

export type ExchangeRates = { USD: number; KZT: number; EUR: number };
export type RateSnapshot = { rates: ExchangeRates; updatedAt: string | null };

export async function fetchExchangeRates(): Promise<RateSnapshot> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(EXCHANGE_RATE_URL, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (data.result !== 'success' || data.base_code !== 'USD') {
      throw new Error('Invalid exchange rate response');
    }
    const { USD, KZT, EUR } = data.rates || {};
    if (USD !== 1 || typeof KZT !== 'number' || !Number.isFinite(KZT) || KZT <= 0 ||
        typeof EUR !== 'number' || !Number.isFinite(EUR) || EUR <= 0) {
      throw new Error('Invalid currency rates');
    }
    const updatedAt = typeof data.time_last_update_utc === 'string' &&
      Number.isFinite(Date.parse(data.time_last_update_utc))
      ? data.time_last_update_utc : null;
    return { rates: { USD, KZT, EUR }, updatedAt };
  } finally {
    clearTimeout(timeout);
  }
}
