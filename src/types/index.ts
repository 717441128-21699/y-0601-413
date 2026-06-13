export interface AccountSummary {
  totalAssets: number
  totalProfit: number
  todayProfit: number
  cashBalance: number
  accounts: SecuritiesAccount[]
}

export interface SecuritiesAccount {
  accountId: string
  brokerName: string
  holdings: Holding[]
  transactions: Transaction[]
  cashBalance: number
}

export interface Holding {
  code: string
  name: string
  quantity: number
  costPrice: number
  currentPrice: number
  profit: number
  profitRate: number
  sector: string
}

export interface Transaction {
  id: string
  code: string
  name: string
  type: 'buy' | 'sell'
  price: number
  quantity: number
  amount: number
  fee: number
  date: string
}

export interface StockQuote {
  code: string
  name: string
  currentPrice: number
  change: number
  changeRate: number
  volume: number
  turnover: number
  high: number
  low: number
  open: number
  prevClose: number
}

export interface NewsItem {
  id: string
  title: string
  summary: string
  source: string
  publishTime: string
  relatedStocks: string[]
  sector: string
}

export interface AlertRule {
  id: string
  stockCode: string
  stockName: string
  threshold: number
  direction: 'up' | 'down' | 'both'
  enabled: boolean
}

export interface RebalanceSuggestion {
  model: string
  targetAllocation: { sector: string; ratio: number }[]
  actions: RebalanceAction[]
  riskScore: number
}

export interface RebalanceAction {
  code: string
  name: string
  action: 'buy' | 'sell'
  quantity: number
  reason: string
}

export interface KLineData {
  date: string
  open: number
  close: number
  high: number
  low: number
  volume: number
}

export interface SimulationAccount {
  id: string
  name: string
  initialCapital: number
  currentCapital: number
  positions: SimPosition[]
  createdAt: string
}

export interface SimPosition {
  code: string
  name: string
  quantity: number
  avgCost: number
}

export interface BacktestResult {
  totalReturn: number
  annualizedReturn: number
  sharpeRatio: number
  maxDrawdown: number
  winRate: number
  profitCurve: { date: string; value: number }[]
}

export interface MemberInfo {
  level: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond'
  monthlyTradeAmount: number
  levelProgress: number
  benefits: Benefit[]
  expiryDate: string
  commissionFreeCount: number
  commissionFreeUsed: number
}

export interface Benefit {
  name: string
  description: string
  used: boolean
  available: boolean
  icon: string
}

export interface AdminMetrics {
  totalUsers: number
  totalBoundAssets: number
  simulationActiveUsers: number
  adClickRate: number
  trends: { date: string; users: number; assets: number; activeUsers: number; adClicks: number }[]
}

export interface SectorPrediction {
  sector: string
  score: number
  trend: 'rising' | 'stable' | 'falling'
  recommendation: string
}
