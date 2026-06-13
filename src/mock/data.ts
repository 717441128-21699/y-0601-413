import type {
  AccountSummary,
  StockQuote,
  NewsItem,
  KLineData,
  RebalanceSuggestion,
  SimulationAccount,
  MemberInfo,
  AdminMetrics,
  SectorPrediction,
  AlertRule,
  Transaction,
} from '../types'

function seededRandom(seed: string): () => number {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash |= 0
  }
  let state = Math.abs(hash) || 1
  return () => {
    state = (state * 1664525 + 1013904223) & 0x7fffffff
    return state / 0x7fffffff
  }
}

export const mockAccountSummary: AccountSummary = {
  totalAssets: 2856000,
  totalProfit: 328500,
  todayProfit: 12680,
  cashBalance: 156200,
  accounts: [
    {
      accountId: 'ACC-HUATAI-001',
      brokerName: '华泰证券',
      cashBalance: 68500,
      holdings: [
        { code: '600519', name: '贵州茅台', quantity: 10, costPrice: 1680.00, currentPrice: 1856.30, profit: 1763.00, profitRate: 10.49, sector: '白酒' },
        { code: '300750', name: '宁德时代', quantity: 200, costPrice: 198.50, currentPrice: 226.80, profit: 5660.00, profitRate: 14.26, sector: '新能源' },
        { code: '002594', name: '比亚迪', quantity: 100, costPrice: 245.00, currentPrice: 278.50, profit: 3350.00, profitRate: 13.67, sector: '新能源汽车' },
        { code: '601318', name: '中国平安', quantity: 500, costPrice: 42.30, currentPrice: 48.65, profit: 3175.00, profitRate: 15.01, sector: '保险' },
        { code: '600036', name: '招商银行', quantity: 800, costPrice: 32.80, currentPrice: 35.20, profit: 1920.00, profitRate: 7.32, sector: '银行' },
        { code: '000858', name: '五粮液', quantity: 200, costPrice: 148.60, currentPrice: 162.30, profit: 2740.00, profitRate: 9.22, sector: '白酒' },
      ],
      transactions: [],
    },
    {
      accountId: 'ACC-GUOJIN-002',
      brokerName: '国金证券',
      cashBalance: 52300,
      holdings: [
        { code: '688981', name: '中芯国际', quantity: 300, costPrice: 52.80, currentPrice: 58.60, profit: 1740.00, profitRate: 10.98, sector: '半导体' },
        { code: '002415', name: '海康威视', quantity: 400, costPrice: 34.50, currentPrice: 36.80, profit: 920.00, profitRate: 6.67, sector: '安防' },
        { code: '600900', name: '长江电力', quantity: 600, costPrice: 26.50, currentPrice: 29.80, profit: 1980.00, profitRate: 12.45, sector: '电力' },
        { code: '601012', name: '隆基绿能', quantity: 500, costPrice: 24.80, currentPrice: 22.10, profit: -1350.00, profitRate: -10.89, sector: '光伏' },
        { code: '000333', name: '美的集团', quantity: 300, costPrice: 56.20, currentPrice: 62.40, profit: 1860.00, profitRate: 11.03, sector: '家电' },
        { code: '002475', name: '立讯精密', quantity: 400, costPrice: 31.20, currentPrice: 34.50, profit: 1320.00, profitRate: 10.58, sector: '消费电子' },
        { code: '603259', name: '药明康德', quantity: 200, costPrice: 62.00, currentPrice: 54.30, profit: -1540.00, profitRate: -12.42, sector: '医药CXO' },
        { code: '300059', name: '东方财富', quantity: 500, costPrice: 18.60, currentPrice: 20.40, profit: 900.00, profitRate: 9.68, sector: '券商' },
      ],
      transactions: [],
    },
    {
      accountId: 'ACC-ZHONGJIAN-003',
      brokerName: '中建投证券',
      cashBalance: 35400,
      holdings: [
        { code: '600276', name: '恒瑞医药', quantity: 400, costPrice: 44.50, currentPrice: 48.20, profit: 1480.00, profitRate: 8.31, sector: '医药' },
        { code: '601888', name: '中国中免', quantity: 200, costPrice: 82.60, currentPrice: 76.30, profit: -1260.00, profitRate: -7.63, sector: '免税' },
        { code: '300760', name: '迈瑞医疗', quantity: 100, costPrice: 298.00, currentPrice: 326.50, profit: 2850.00, profitRate: 9.56, sector: '医疗器械' },
        { code: '002371', name: '北方华创', quantity: 150, costPrice: 286.00, currentPrice: 328.40, profit: 6360.00, profitRate: 14.83, sector: '半导体设备' },
        { code: '688012', name: '中微公司', quantity: 200, costPrice: 158.00, currentPrice: 172.60, profit: 2920.00, profitRate: 9.24, sector: '半导体设备' },
      ],
      transactions: [],
    },
  ],
}

export const mockQuotes: StockQuote[] = [
  { code: '600519', name: '贵州茅台', currentPrice: 1856.30, change: 23.50, changeRate: 1.28, volume: 32560, turnover: 6042100, high: 1868.00, low: 1832.80, open: 1835.00, prevClose: 1832.80 },
  { code: '300750', name: '宁德时代', currentPrice: 226.80, change: 5.30, changeRate: 2.39, volume: 86400, turnover: 19526800, high: 228.50, low: 220.60, open: 221.50, prevClose: 221.50 },
  { code: '002594', name: '比亚迪', currentPrice: 278.50, change: -3.20, changeRate: -1.14, volume: 52300, turnover: 14540800, high: 283.60, low: 276.80, open: 281.70, prevClose: 281.70 },
  { code: '601318', name: '中国平安', currentPrice: 48.65, change: 0.85, changeRate: 1.78, volume: 125600, turnover: 6106800, high: 49.20, low: 47.80, open: 47.80, prevClose: 47.80 },
  { code: '600036', name: '招商银行', currentPrice: 35.20, change: -0.35, changeRate: -0.98, volume: 98700, turnover: 3474240, high: 35.80, low: 35.00, open: 35.55, prevClose: 35.55 },
  { code: '000858', name: '五粮液', currentPrice: 162.30, change: 2.10, changeRate: 1.31, volume: 45200, turnover: 7332000, high: 163.80, low: 159.50, open: 160.20, prevClose: 160.20 },
  { code: '688981', name: '中芯国际', currentPrice: 58.60, change: 1.40, changeRate: 2.45, volume: 76300, turnover: 4467180, high: 59.20, low: 57.00, open: 57.20, prevClose: 57.20 },
  { code: '002415', name: '海康威视', currentPrice: 36.80, change: -0.60, changeRate: -1.60, volume: 89200, turnover: 3282560, high: 37.60, low: 36.50, open: 37.40, prevClose: 37.40 },
  { code: '600900', name: '长江电力', currentPrice: 29.80, change: 0.42, changeRate: 1.43, volume: 56800, turnover: 1692640, high: 30.05, low: 29.35, open: 29.38, prevClose: 29.38 },
  { code: '601012', name: '隆基绿能', currentPrice: 22.10, change: -0.75, changeRate: -3.28, volume: 112400, turnover: 2483960, high: 23.10, low: 21.90, open: 22.85, prevClose: 22.85 },
  { code: '000333', name: '美的集团', currentPrice: 62.40, change: 1.20, changeRate: 1.96, volume: 63500, turnover: 3962400, high: 62.80, low: 61.00, open: 61.20, prevClose: 61.20 },
  { code: '002475', name: '立讯精密', currentPrice: 34.50, change: 0.68, changeRate: 2.01, volume: 58900, turnover: 2032050, high: 34.80, low: 33.60, open: 33.82, prevClose: 33.82 },
  { code: '603259', name: '药明康德', currentPrice: 54.30, change: -1.80, changeRate: -3.21, volume: 45200, turnover: 2453760, high: 56.30, low: 53.80, open: 56.10, prevClose: 56.10 },
  { code: '300059', name: '东方财富', currentPrice: 20.40, change: 0.35, changeRate: 1.75, volume: 135600, turnover: 2766240, high: 20.55, low: 19.95, open: 20.05, prevClose: 20.05 },
  { code: '600276', name: '恒瑞医药', currentPrice: 48.20, change: 0.90, changeRate: 1.90, volume: 42300, turnover: 2038860, high: 48.60, low: 47.20, open: 47.30, prevClose: 47.30 },
  { code: '601888', name: '中国中免', currentPrice: 76.30, change: -2.10, changeRate: -2.68, volume: 38600, turnover: 2946180, high: 78.80, low: 75.90, open: 78.40, prevClose: 78.40 },
  { code: '300760', name: '迈瑞医疗', currentPrice: 326.50, change: 6.80, changeRate: 2.13, volume: 18600, turnover: 6072900, high: 328.00, low: 318.50, open: 319.70, prevClose: 319.70 },
  { code: '002371', name: '北方华创', currentPrice: 328.40, change: 12.60, changeRate: 3.99, volume: 28500, turnover: 9359400, high: 332.00, low: 314.00, open: 315.80, prevClose: 315.80 },
  { code: '688012', name: '中微公司', currentPrice: 172.60, change: 3.80, changeRate: 2.25, volume: 22100, turnover: 3811450, high: 174.00, low: 168.00, open: 168.80, prevClose: 168.80 },
  { code: '000001', name: '平安银行', currentPrice: 12.35, change: -0.08, changeRate: -0.64, volume: 186500, turnover: 2306275, high: 12.50, low: 12.28, open: 12.43, prevClose: 12.43 },
  { code: '601398', name: '工商银行', currentPrice: 5.82, change: 0.03, changeRate: 0.52, volume: 256300, turnover: 1491666, high: 5.85, low: 5.78, open: 5.79, prevClose: 5.79 },
  { code: '600887', name: '伊利股份', currentPrice: 30.60, change: 0.45, changeRate: 1.49, volume: 67800, turnover: 2074680, high: 30.80, low: 30.10, open: 30.15, prevClose: 30.15 },
]

export const mockNews: NewsItem[] = [
  { id: 'N001', title: 'A股三大指数集体收涨 半导体板块掀涨停潮', summary: '受全球芯片需求回暖及国产替代加速影响，半导体板块今日表现强势，北方华创、中微公司等多股涨停。', source: '财联社', publishTime: '2026-06-13 15:30', relatedStocks: ['002371', '688012', '688981'], sector: '半导体' },
  { id: 'N002', title: '央行宣布定向降准0.25个百分点 释放长期资金约5000亿', summary: '央行决定于下月15日下调金融机构存款准备金率0.25个百分点，预计释放长期资金约5000亿元，利好银行及券商板块。', source: '新华社', publishTime: '2026-06-13 14:20', relatedStocks: ['600036', '000001', '601398', '300059'], sector: '银行' },
  { id: 'N003', title: '贵州茅台发布2026年中期分红预案 每股派现23.8元', summary: '贵州茅台董事会审议通过2026年中期利润分配方案，拟每10股派发现金红利238元，分红总额约300亿元。', source: '上海证券报', publishTime: '2026-06-13 12:00', relatedStocks: ['600519', '000858'], sector: '白酒' },
  { id: 'N004', title: '宁德时代与宝马集团签署百亿欧元电池供应协议', summary: '宁德时代宣布与宝马集团签署长期合作协议，将在2027-2032年间为其提供动力电池，合同总金额超百亿欧元。', source: '证券时报', publishTime: '2026-06-13 10:30', relatedStocks: ['300750'], sector: '新能源' },
  { id: 'N005', title: '比亚迪6月新能源车销量预计突破50万辆 创历史新高', summary: '据产业链调研，比亚迪6月新能源车销量有望突破50万辆大关，海外市场贡献显著增长。', source: '第一财经', publishTime: '2026-06-13 09:15', relatedStocks: ['002594'], sector: '新能源汽车' },
  { id: 'N006', title: '光伏产业链价格持续下行 隆基绿能股价承压', summary: '硅料及组件价格持续走低，行业整体利润承压，隆基绿能等龙头企业股价回调明显。', source: '中国证券报', publishTime: '2026-06-12 16:00', relatedStocks: ['601012'], sector: '光伏' },
  { id: 'N007', title: '国务院发文支持中医药传承创新发展 恒瑞医药受益', summary: '国务院常务会议审议通过关于促进中医药传承创新发展的意见，创新药企业有望受益政策红利。', source: '人民日报', publishTime: '2026-06-12 15:30', relatedStocks: ['600276', '300760'], sector: '医药' },
  { id: 'N008', title: '海康威视AI大模型赋能安防 机构上调目标价', summary: '多家券商发布研报，看好海康威视AI大模型在安防领域的落地应用，上调目标价至42元。', source: '券商中国', publishTime: '2026-06-12 14:00', relatedStocks: ['002415'], sector: '安防' },
  { id: 'N009', title: '中国中免离岛免税销售增速放缓 机构观点分化', summary: '5月离岛免税销售额同比增长8%，增速较上月放缓12个百分点，市场对消费复苏节奏存在分歧。', source: '经济观察报', publishTime: '2026-06-12 11:30', relatedStocks: ['601888'], sector: '免税' },
  { id: 'N010', title: '长江电力分红方案落地 股息率超4%引资金追捧', summary: '长江电力2025年度分红方案实施，每股派现1.28元，股息率达4.3%，险资及社保持续加仓。', source: '中国基金报', publishTime: '2026-06-12 10:00', relatedStocks: ['600900'], sector: '电力' },
  { id: 'N011', title: '东方财富基金代销规模再创新高 券商IT板块活跃', summary: '东方财富5月基金代销规模突破800亿元，同业领先优势扩大，带动券商IT板块整体走强。', source: '21世纪经济报道', publishTime: '2026-06-11 16:30', relatedStocks: ['300059'], sector: '券商' },
  { id: 'N012', title: '药明康德海外订单回暖 CXO板块估值修复进行时', summary: '药明康德公告称二季度海外新签订单同比增长15%，CXO行业底部或已确认，估值修复行情有望延续。', source: '界面新闻', publishTime: '2026-06-11 15:00', relatedStocks: ['603259'], sector: '医药CXO' },
  { id: 'N013', title: '立讯精密获苹果Vision Pro二代订单 消费电子板块异动', summary: '立讯精密确认获得苹果Vision Pro二代核心零部件订单，预计下半年开始量产，消费电子板块闻风而动。', source: '台湾经济日报', publishTime: '2026-06-11 13:30', relatedStocks: ['002475'], sector: '消费电子' },
  { id: 'N014', title: '美的集团海外收入占比首超50% 全球化布局成效显现', summary: '美的集团年报显示海外收入占比首次超过50%，全球化品牌战略成效显著，机构维持买入评级。', source: '南方都市报', publishTime: '2026-06-11 10:00', relatedStocks: ['000333'], sector: '家电' },
  { id: 'N015', title: '中芯国际14nm产能利用率满载 先进制程扩产在即', summary: '中芯国际表示14nm制程产能利用率已达到满载水平，计划年内扩产30%，满足国产芯片替代需求。', source: '集微网', publishTime: '2026-06-10 16:00', relatedStocks: ['688981', '002371'], sector: '半导体' },
  { id: 'N016', title: '五粮液批价稳中有升 经销商信心增强', summary: '五粮液第八代普五批价维持在960元左右，较年初上涨3%，渠道库存处于健康水平。', source: '微酒', publishTime: '2026-06-10 14:30', relatedStocks: ['000858', '600519'], sector: '白酒' },
  { id: 'N017', title: '招商银行零售AUM突破12万亿 财富管理转型深化', summary: '招商银行零售客户AUM突破12万亿元大关，财富管理手续费收入同比增长18%，转型效果持续验证。', source: '21世纪经济报道', publishTime: '2026-06-10 11:00', relatedStocks: ['600036', '000001'], sector: '银行' },
  { id: 'N018', title: '中国平安科技赋能成效显著 平安好医生扭亏为盈', summary: '中国平安旗下平安好医生实现首次盈利，医疗健康生态圈战略进入收获期。', source: '财新网', publishTime: '2026-06-09 16:30', relatedStocks: ['601318'], sector: '保险' },
  { id: 'N019', title: '迈瑞医疗海外高端市场突破 欧洲订单翻倍增长', summary: '迈瑞医疗在欧洲市场高端医疗设备订单同比增长120%，海外收入占比提升至48%。', source: '医疗器械创新网', publishTime: '2026-06-09 14:00', relatedStocks: ['300760'], sector: '医疗器械' },
  { id: 'N020', title: 'A股成交额连续5日破万亿 市场情绪持续升温', summary: '沪深两市成交额连续5个交易日突破万亿元，北向资金今日净买入86亿元，市场做多情绪高涨。', source: '证券日报', publishTime: '2026-06-09 10:00', relatedStocks: ['300059', '601318', '600036'], sector: '综合' },
  { id: 'N021', title: '北方华创获大基金三期注资 国产设备替代加速', summary: '国家大基金三期宣布向北方华创注资50亿元，用于先进制程设备研发，国产半导体设备替代进程提速。', source: '中国电子报', publishTime: '2026-06-08 15:30', relatedStocks: ['002371', '688012'], sector: '半导体设备' },
  { id: 'N022', title: '中微公司刻蚀设备通过台积电验证 订单有望放量', summary: '中微公司5nm刻蚀设备已通过台积电验证，成为首家进入台积电先进制程产线的国产设备商。', source: '集微网', publishTime: '2026-06-08 11:00', relatedStocks: ['688012', '002371'], sector: '半导体设备' },
]

export function mockKLineData(code: string): KLineData[] {
  const rand = seededRandom(code)
  const startPriceMap: Record<string, number> = {
    '600519': 1750, '300750': 205, '002594': 260, '601318': 44,
    '600036': 34, '000858': 155, '688981': 50, '002415': 36,
    '600900': 28, '601012': 26, '000333': 58, '002475': 30,
    '603259': 60, '300059': 18, '600276': 46, '601888': 85,
    '300760': 305, '002371': 290, '688012': 160, '000001': 12.5,
    '601398': 5.7, '600887': 29,
  }
  let price = startPriceMap[code] || 50

  const data: KLineData[] = []
  const startDate = new Date('2025-12-15')

  for (let i = 0; i < 120; i++) {
    const date = new Date(startDate)
    date.setDate(date.getDate() + i)
    if (date.getDay() === 0 || date.getDay() === 6) continue

    const changePercent = (rand() - 0.48) * 0.06
    const open = price
    const close = +(price * (1 + changePercent)).toFixed(2)
    const high = +(Math.max(open, close) * (1 + rand() * 0.015)).toFixed(2)
    const low = +(Math.min(open, close) * (1 - rand() * 0.015)).toFixed(2)
    const volume = Math.floor(30000 + rand() * 80000)

    data.push({
      date: date.toISOString().slice(0, 10),
      open: +open.toFixed(2),
      close,
      high,
      low,
      volume,
    })

    price = close
  }

  return data
}

export const mockRebalanceSuggestion: RebalanceSuggestion = {
  model: '股债平衡策略',
  targetAllocation: [
    { sector: '科技成长', ratio: 30 },
    { sector: '消费医药', ratio: 20 },
    { sector: '金融地产', ratio: 15 },
    { sector: '新能源', ratio: 15 },
    { sector: '红利防御', ratio: 10 },
    { sector: '现金', ratio: 10 },
  ],
  actions: [
    { code: '002371', name: '北方华创', action: 'buy', quantity: 50, reason: '半导体设备国产替代加速，目标仓位不足' },
    { code: '688981', name: '中芯国际', action: 'buy', quantity: 200, reason: '产能利用率满载，科技成长板块需增配' },
    { code: '300750', name: '宁德时代', action: 'buy', quantity: 100, reason: '海外订单持续增长，新能源配置偏低' },
    { code: '601012', name: '隆基绿能', action: 'sell', quantity: 300, reason: '光伏行业景气下行，减仓规避风险' },
    { code: '603259', name: '药明康德', action: 'sell', quantity: 100, reason: 'CXO板块不确定性较高，降低暴露' },
    { code: '601888', name: '中国中免', action: 'sell', quantity: 100, reason: '消费复苏不及预期，减仓至目标比例' },
    { code: '600900', name: '长江电力', action: 'buy', quantity: 400, reason: '红利防御配置不足，增加稳定收益资产' },
    { code: '601398', name: '工商银行', action: 'buy', quantity: 5000, reason: '银行板块估值低位，股息率吸引力强' },
  ],
  riskScore: 62,
}

export const mockSimulationAccounts: SimulationAccount[] = [
  {
    id: 'SIM-001',
    name: '趋势跟踪策略',
    initialCapital: 500000,
    currentCapital: 562800,
    positions: [
      { code: '688981', name: '中芯国际', quantity: 500, avgCost: 54.20 },
      { code: '002371', name: '北方华创', quantity: 100, avgCost: 310.50 },
      { code: '300750', name: '宁德时代', quantity: 300, avgCost: 215.60 },
      { code: '002594', name: '比亚迪', quantity: 200, avgCost: 270.00 },
    ],
    createdAt: '2026-03-01',
  },
  {
    id: 'SIM-002',
    name: '均值回归策略',
    initialCapital: 300000,
    currentCapital: 315600,
    positions: [
      { code: '601012', name: '隆基绿能', quantity: 800, avgCost: 23.50 },
      { code: '603259', name: '药明康德', quantity: 300, avgCost: 58.80 },
      { code: '601888', name: '中国中免', quantity: 200, avgCost: 80.20 },
    ],
    createdAt: '2026-04-15',
  },
]

export const mockMemberInfo: MemberInfo = {
  level: 'gold',
  monthlyTradeAmount: 1865000,
  levelProgress: 72,
  benefits: [
    { name: '免佣金交易', description: '每月5笔免佣金交易权益', used: true, available: true, icon: '💳' },
    { name: '专属投顾', description: '一对一专属投资顾问服务', used: false, available: true, icon: '👨‍💼' },
    { name: 'Level-2行情', description: '实时Level-2深度行情数据', used: true, available: true, icon: '📊' },
    { name: '策略研报', description: '每日精选策略研究报告', used: false, available: true, icon: '📝' },
    { name: 'VIP客服', description: '7×24小时VIP专属客服通道', used: false, available: true, icon: '🎯' },
    { name: '线下沙龙', description: '季度投资策略沙龙邀请', used: false, available: false, icon: '🏆' },
  ],
  expiryDate: '2027-06-30',
  commissionFreeCount: 5,
  commissionFreeUsed: 2,
}

export const mockAdminMetrics: AdminMetrics = {
  totalUsers: 128560,
  totalBoundAssets: 8965000000,
  simulationActiveUsers: 34500,
  adClickRate: 3.82,
  trends: Array.from({ length: 30 }, (_, i) => {
    const date = new Date('2026-05-14')
    date.setDate(date.getDate() + i)
    const base = 120000 + i * 300
    return {
      date: date.toISOString().slice(0, 10),
      users: base + Math.floor(Math.sin(i * 0.5) * 2000),
      assets: 8500000000 + i * 16000000 + Math.floor(Math.sin(i * 0.3) * 50000000),
      activeUsers: 30000 + i * 150 + Math.floor(Math.cos(i * 0.4) * 1000),
      adClicks: Math.floor(4500 + i * 30 + Math.sin(i * 0.6) * 500),
    }
  }),
}

export const mockSectorPredictions: SectorPrediction[] = [
  { sector: '半导体', score: 92, trend: 'rising', recommendation: '强烈推荐：国产替代加速，产能利用率持续提升，建议重点配置' },
  { sector: '新能源', score: 78, trend: 'rising', recommendation: '推荐：海外订单增长明确，但需关注产业链价格波动风险' },
  { sector: '消费医药', score: 71, trend: 'stable', recommendation: '中性：行业基本面稳健，估值处于合理区间，可适度配置' },
  { sector: '金融地产', score: 65, trend: 'stable', recommendation: '中性：银行股息率吸引力强，但地产风险仍需观察' },
  { sector: '光伏', score: 38, trend: 'falling', recommendation: '谨慎：产能过剩压力持续，价格下行趋势未改，建议观望' },
  { sector: '军工', score: 74, trend: 'rising', recommendation: '推荐：订单景气度高，政策支持力度加大' },
  { sector: '人工智能', score: 88, trend: 'rising', recommendation: '强烈推荐：技术突破与应用落地双轮驱动，处于高速成长期' },
  { sector: '红利防御', score: 60, trend: 'stable', recommendation: '中性：适合防御型配置，股息收益稳定但成长性有限' },
]

export const mockAlertRules: AlertRule[] = [
  { id: 'R001', stockCode: '600519', stockName: '贵州茅台', threshold: 5, direction: 'both', enabled: true },
  { id: 'R002', stockCode: '300750', stockName: '宁德时代', threshold: 3, direction: 'down', enabled: true },
  { id: 'R003', stockCode: '002371', stockName: '北方华创', threshold: 8, direction: 'up', enabled: true },
  { id: 'R004', stockCode: '601012', stockName: '隆基绿能', threshold: 5, direction: 'down', enabled: true },
  { id: 'R005', stockCode: '688981', stockName: '中芯国际', threshold: 4, direction: 'both', enabled: false },
]

export function generateProfitCurve(days: number): { date: string; value: number }[] {
  const data: { date: string; value: number }[] = []
  let value = 100000
  const rand = seededRandom('profit-curve')
  const startDate = new Date('2026-01-02')

  for (let i = 0; i < days; i++) {
    const date = new Date(startDate)
    date.setDate(date.getDate() + i)
    if (date.getDay() === 0 || date.getDay() === 6) continue

    const dailyReturn = (rand() - 0.45) * 0.02
    value = value * (1 + dailyReturn)

    data.push({
      date: date.toISOString().slice(0, 10),
      value: +value.toFixed(2),
    })
  }

  return data
}

export const mockTransactions: Transaction[] = [
  { id: 'T001', code: '600519', name: '贵州茅台', type: 'buy', price: 1838.50, quantity: 2, amount: 3677.00, fee: 3.68, date: '2026-06-13' },
  { id: 'T002', code: '002371', name: '北方华创', type: 'buy', price: 320.80, quantity: 50, amount: 16040.00, fee: 16.04, date: '2026-06-13' },
  { id: 'T003', code: '601012', name: '隆基绿能', type: 'sell', price: 22.85, quantity: 200, amount: 4570.00, fee: 4.57, date: '2026-06-12' },
  { id: 'T004', code: '300750', name: '宁德时代', type: 'buy', price: 222.50, quantity: 100, amount: 22250.00, fee: 22.25, date: '2026-06-12' },
  { id: 'T005', code: '688981', name: '中芯国际', type: 'buy', price: 56.30, quantity: 300, amount: 16890.00, fee: 16.89, date: '2026-06-11' },
  { id: 'T006', code: '603259', name: '药明康德', type: 'sell', price: 55.80, quantity: 100, amount: 5580.00, fee: 5.58, date: '2026-06-11' },
  { id: 'T007', code: '000333', name: '美的集团', type: 'buy', price: 61.20, quantity: 200, amount: 12240.00, fee: 12.24, date: '2026-06-10' },
  { id: 'T008', code: '601888', name: '中国中免', type: 'sell', price: 78.50, quantity: 100, amount: 7850.00, fee: 7.85, date: '2026-06-10' },
  { id: 'T009', code: '600900', name: '长江电力', type: 'buy', price: 29.35, quantity: 400, amount: 11740.00, fee: 11.74, date: '2026-06-09' },
  { id: 'T010', code: '002475', name: '立讯精密', type: 'buy', price: 33.80, quantity: 300, amount: 10140.00, fee: 10.14, date: '2026-06-09' },
]
