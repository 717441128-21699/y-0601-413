## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层"
        A["React SPA 应用"]
        A1["投资组合总览"]
        A2["行情资讯"]
        A3["技术分析"]
        A4["模拟交易"]
        A5["会员中心"]
        A6["管理员看板"]
    end

    subgraph "数据与服务层"
        B["Mock 数据服务"]
        B1["证券账户数据"]
        B2["行情数据"]
        B3["新闻数据"]
        B4["用户数据"]
        B5["交易记录数据"]
    end

    subgraph "可视化层"
        C["ECharts 图表引擎"]
        C1["K线图/技术指标"]
        C2["饼图/趋势图"]
        C3["热力图/雷达图"]
    end

    A --> B
    A --> C
    B1 --> A1
    B2 --> A2
    B2 --> A3
    B4 --> A5
    B5 --> A4
    C1 --> A3
    C2 --> A1
    C3 --> A6
```

## 2. 技术说明

- **前端框架**: React@18 + TypeScript
- **样式方案**: Tailwind CSS@3 + CSS Modules（图表区域精细控制）
- **构建工具**: Vite
- **图表库**: ECharts@5（K线、技术指标、饼图、热力图等）
- **路由**: React Router@6
- **状态管理**: Zustand
- **动画**: Framer Motion
- **后端**: 无后端，使用 Mock 数据模拟全部接口
- **数据库**: 无，前端 localStorage 持久化用户设置与模拟交易数据

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 投资组合总览页，资产概览与调仓建议 |
| `/market` | 行情资讯页，自选股行情与财经新闻 |
| `/analysis/:code` | 技术分析页，K线与技术指标图表 |
| `/simulation` | 模拟交易页，虚拟账户与策略回测 |
| `/membership` | 会员中心页，等级与权益管理 |
| `/admin` | 管理员看板页，平台数据监控 |

## 4. API 定义（Mock 数据接口）

```typescript
interface AccountSummary {
  totalAssets: number
  totalProfit: number
  todayProfit: number
  cashBalance: number
  accounts: SecuritiesAccount[]
}

interface SecuritiesAccount {
  accountId: string
  brokerName: string
  holdings: Holding[]
  transactions: Transaction[]
  cashBalance: number
}

interface Holding {
  code: string
  name: string
  quantity: number
  costPrice: number
  currentPrice: number
  profit: number
  profitRate: number
  sector: string
}

interface Transaction {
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

interface StockQuote {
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

interface NewsItem {
  id: string
  title: string
  summary: string
  source: string
  publishTime: string
  relatedStocks: string[]
  sector: string
}

interface AlertRule {
  id: string
  stockCode: string
  threshold: number
  direction: 'up' | 'down' | 'both'
  enabled: boolean
}

interface RebalanceSuggestion {
  model: string
  targetAllocation: { sector: string; ratio: number }[]
  actions: RebalanceAction[]
  riskScore: number
}

interface RebalanceAction {
  code: string
  name: string
  action: 'buy' | 'sell'
  quantity: number
  reason: string
}

interface KLineData {
  date: string
  open: number
  close: number
  high: number
  low: number
  volume: number
}

interface SimulationAccount {
  id: string
  name: string
  initialCapital: number
  currentCapital: number
  positions: SimPosition[]
  createdAt: string
}

interface SimPosition {
  code: string
  name: string
  quantity: number
  avgCost: number
}

interface BacktestResult {
  totalReturn: number
  annualizedReturn: number
  sharpeRatio: number
  maxDrawdown: number
  winRate: number
  profitCurve: { date: string; value: number }[]
}

interface MemberInfo {
  level: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond'
  monthlyTradeAmount: number
  levelProgress: number
  benefits: Benefit[]
  expiryDate: string
  commissionFreeCount: number
  commissionFreeUsed: number
}

interface Benefit {
  name: string
  description: string
  used: boolean
  available: boolean
}

interface AdminMetrics {
  totalUsers: number
  totalBoundAssets: number
  simulationActiveUsers: number
  adClickRate: number
  trends: { date: string; users: number; assets: number; activeUsers: number; adClicks: number }[]
}

interface SectorPrediction {
  sector: string
  score: number
  trend: 'rising' | 'stable' | 'falling'
  recommendation: string
}
```

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
    "User" ||--o{ "SecuritiesAccount" : "binds"
    "User" ||--|| "MemberInfo" : "has"
    "User" ||--o{ "AlertRule" : "creates"
    "User" ||--o{ "SimulationAccount" : "creates"
    "SecuritiesAccount" ||--o{ "Holding" : "contains"
    "SecuritiesAccount" ||--o{ "Transaction" : "records"
    "SimulationAccount" ||--o{ "SimPosition" : "holds"
    "SimulationAccount" ||--|| "BacktestResult" : "generates"
    "StockQuote" ||--o{ "AlertRule" : "monitored_by"
    "SectorPrediction" }o--|| "AdminMetrics" : "part_of"
```

### 5.2 Mock 数据说明

由于无后端，所有数据通过前端 Mock 生成：
- **行情数据**: 生成模拟K线数据（含随机波动），使用数学函数模拟真实股价走势
- **新闻数据**: 预置20+条财经新闻模板，按时间排序
- **持仓数据**: 预设3个证券账户，各含5-10只股票持仓
- **用户数据**: localStorage 存储自选股列表、预警规则、模拟账户
- **技术指标**: 基于模拟K线数据实时计算MACD/RSI/KDJ/MA
