export interface AssetPair {
	id: number
	code: string
	coin: string
	type: 'USDT'
	tick: number
	precision: number
	iconUrl: string
}

export type Period = '1h' | '4h' | '24h'
export type Timeframe = '1m' | '5m' | '15m' | '30m' | '1h' | '2h' | '4h' | '8h' | '12h' | '1d' | '1w' | '1M'

export interface DashboardAssetData {
	ohlcv?: {
		close_latest: number
		close_1h?: number
		close_4h?: number
		close_24h?: number
	}
	oi?: {
		/**
		 * Open interest in base-asset units (coins), exactly as Binance reports
		 * it — never USD notional. Not comparable across pairs (80K BTC vs
		 * 500B SHIB); rank on the percent fields, or derive notional as
		 * `ointerest_latest × ohlcv.close_latest`.
		 */
		ointerest_latest: number
		/** Percent change of coin OI vs ~1h ago. `25` means +25%. */
		ointerest_1h?: number
		ointerest_4h?: number
		ointerest_24h?: number
	}
	liquidations?: {
		buy_turnover_1h?: number
		sell_turnover_1h?: number
		total_turnover_1h?: number
		buy_turnover_4h?: number
		sell_turnover_4h?: number
		total_turnover_4h?: number
		buy_turnover_24h?: number
		sell_turnover_24h?: number
		total_turnover_24h?: number
	}
	cvd?: {
		cvd_1h?: number
		cvd_4h?: number
		cvd_24h?: number
	}
	funding?: { close_latest: number }
	quote_volume_24h?: number
	tick: number
	precision: number
}

export interface Candle {
	time: number
	open: number
	high: number
	low: number
	close: number
	volume: number
	takerBuyVolume: number
}

export interface FootprintFrame {
	time: number
	data: Record<string, { b: number; s: number }>
}

export interface CvdPoint {
	time: number
	value: number
}

export interface LiquidationBar {
	time: number
	buy_volume: number
	sell_volume: number
}

export interface FundingBar {
	time: number
	value: number
}

export interface OIPoint {
	time: number
	value: number
}

export interface LiquidationEvent {
	ts: number
	symbol: string
	side: 'buy' | 'sell'
	price: number
	volume: number
}

export interface TradeEvent {
	ts: number
	symbol: string
	side: 'buy' | 'sell'
	price: number
	volume: number
	isLarge: true
}

// Each /dashboard entry carries identity metadata (`id`, `coin`, `type`,
// `iconUrl`) alongside the live DashboardAssetData fields. The pair `code`
// is the map key — it's not duplicated inside the entry.
export interface DashboardEntry extends DashboardAssetData {
	id: number
	coin: string
	type: 'USDT'
	iconUrl: string
}

export type DashboardSnapshot = Record<string, DashboardEntry>

export type DeepPartial<T> = {
	[K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K]
}

export interface DashboardUpdateMessage {
	ts: number
	updates: Array<{ code: string; patch: DeepPartial<DashboardAssetData> }>
}

