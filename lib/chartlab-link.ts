/**
 * 작도 차트(CHARTLAB) 연결.
 * next.config.ts 가 /chart 아래를 작도 차트 배포(binance-chart-ten)로 중계하므로
 * 같은 사이트 주소 /chart 로 연다. 해시 형식: #futures:<심볼>[:<봉 주기>]
 */
export const CHARTLAB_PATH = "/chart";

export function chartLabHref(symbol: string, timeframe?: string): string {
  const safeSymbol = symbol.toUpperCase().replace(/[^A-Z0-9]/g, "");
  return `${CHARTLAB_PATH}#futures:${safeSymbol}${timeframe ? `:${timeframe}` : ""}`;
}
