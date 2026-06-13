import { useState, useEffect, useRef } from 'react'
import { useAppStore } from '@/store'
import { mockQuotes, generateProfitCurve } from '@/mock/data'
import { formatCurrency, formatPercent, profitColor, profitBgColor, formatNumber } from '@/utils/format'
import * as echarts from 'echarts'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Play, BarChart3, TrendingUp, ArrowUpRight, ArrowDownRight, X, Wallet } from 'lucide-react'
import type { SimulationAccount, StockQuote } from '@/types'

export default function Simulation() {
  const { simulationAccounts, addSimulationAccount, removeSimulationAccount } = useAppStore()
  const [selectedAccount, setSelectedAccount] = useState<SimulationAccount | null>(null)
  const [showTradePanel, setShowTradePanel] = useState(false)
  const [showBacktest, setShowBacktest] = useState(false)
  const [showReport, setShowReport] = useState(false)
  const [showCreateAccount, setShowCreateAccount] = useState(false)
  const [tradeDirection, setTradeDirection] = useState<'buy' | 'sell'>('buy')
  const [tradeStock, setTradeStock] = useState<StockQuote | null>(null)
  const [tradeQuantity, setTradeQuantity] = useState(100)
  const [tradeSearch, setTradeSearch] = useState('')
  const [backtestStrategy, setBacktestStrategy] = useState('均线交叉策略')
  const [backtestResult, setBacktestResult] = useState<{ totalReturn: number; annualizedReturn: number; sharpeRatio: number; maxDrawdown: number; winRate: number } | null>(null)
  const [newAccountName, setNewAccountName] = useState('')
  const [newAccountCapital, setNewAccountCapital] = useState(500000)
  const backtestChartRef = useRef<HTMLDivElement>(null)
  const radarChartRef = useRef<HTMLDivElement>(null)
  const backtestChartInstance = useRef<echarts.ECharts | null>(null)
  const radarChartInstance = useRef<echarts.ECharts | null>(null)

  const filteredStocks = mockQuotes.filter(q => q.code.includes(tradeSearch) || q.name.includes(tradeSearch))

  useEffect(() => {
    if (showBacktest && backtestResult && backtestChartRef.current) {
      const chart = echarts.init(backtestChartRef.current)
      backtestChartInstance.current = chart
      const curve = generateProfitCurve(90)
      const benchmark = curve.map((_, i) => ({ date: curve[i].date, value: 100000 * (1 + 0.0003 * i) }))
      chart.setOption({
        backgroundColor: 'transparent',
        tooltip: { trigger: 'axis' },
        legend: { data: ['策略收益', '基准收益'], textStyle: { color: '#9ca3af' } },
        grid: { left: 60, right: 20, top: 40, bottom: 30 },
        xAxis: { type: 'category', data: curve.map(c => c.date), axisLabel: { color: '#6b7280', fontSize: 10 }, axisLine: { lineStyle: { color: '#374151' } } },
        yAxis: { type: 'value', axisLabel: { color: '#6b7280', fontSize: 10 }, splitLine: { lineStyle: { color: '#1f2937' } } },
        series: [
          { name: '策略收益', type: 'line', data: curve.map(c => c.value), lineStyle: { color: '#f0b90b', width: 2 }, itemStyle: { color: '#f0b90b' }, areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(240,185,11,0.3)' }, { offset: 1, color: 'rgba(240,185,11,0)' }] } } },
          { name: '基准收益', type: 'line', data: benchmark.map(b => b.value), lineStyle: { color: '#6b7280', width: 1, type: 'dashed' }, itemStyle: { color: '#6b7280' } },
        ],
      })
      const onResize = () => chart.resize()
      window.addEventListener('resize', onResize)
      return () => { window.removeEventListener('resize', onResize); chart.dispose() }
    }
  }, [showBacktest, backtestResult])

  useEffect(() => {
    if (showReport && radarChartRef.current) {
      const chart = echarts.init(radarChartRef.current)
      radarChartInstance.current = chart
      chart.setOption({
        backgroundColor: 'transparent',
        radar: {
          indicator: [{ name: '收益率', max: 100 }, { name: '风险控制', max: 100 }, { name: '稳定性', max: 100 }, { name: '流动性', max: 100 }, { name: '夏普比率', max: 100 }],
          axisName: { color: '#9ca3af' },
          splitArea: { areaStyle: { color: ['rgba(240,185,11,0.02)', 'rgba(240,185,11,0.05)'] } },
          axisLine: { lineStyle: { color: '#374151' } },
          splitLine: { lineStyle: { color: '#1f2937' } },
        },
        series: [{
          type: 'radar',
          data: [
            { value: [82, 68, 75, 90, 71], name: '当前策略', areaStyle: { color: 'rgba(240,185,11,0.2)' }, lineStyle: { color: '#f0b90b' }, itemStyle: { color: '#f0b90b' } },
            { value: [60, 75, 65, 80, 62], name: '基准', lineStyle: { color: '#6b7280', type: 'dashed' }, itemStyle: { color: '#6b7280' } },
          ],
        }],
      })
      const onResize = () => chart.resize()
      window.addEventListener('resize', onResize)
      return () => { window.removeEventListener('resize', onResize); chart.dispose() }
    }
  }, [showReport])

  const handleCreateAccount = () => {
    addSimulationAccount({ id: `SIM-${Date.now()}`, name: newAccountName || '新策略账户', initialCapital: newAccountCapital, currentCapital: newAccountCapital, positions: [], createdAt: new Date().toISOString().slice(0, 10) })
    setShowCreateAccount(false)
    setNewAccountName('')
    setNewAccountCapital(500000)
  }

  const handleRunBacktest = () => {
    setBacktestResult({ totalReturn: 12.56, annualizedReturn: 18.34, sharpeRatio: 1.42, maxDrawdown: -8.23, winRate: 58.7 })
  }

  const openTradePanel = (account: SimulationAccount) => {
    setSelectedAccount(account)
    setShowTradePanel(true)
    setTradeStock(null)
    setTradeQuantity(100)
    setTradeDirection('buy')
    setTradeSearch('')
  }

  return (
    <div className="min-h-screen p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-gold flex items-center gap-2"><Wallet className="w-6 h-6" /> 模拟交易</h1>
        <button onClick={() => setShowCreateAccount(true)} className="btn-gold flex items-center gap-1.5"><Plus className="w-4 h-4" /> 创建账户</button>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {simulationAccounts.map((account) => {
          const profit = account.currentCapital - account.initialCapital
          const profitRate = (profit / account.initialCapital) * 100
          const ratio = account.currentCapital / account.initialCapital
          return (
            <motion.div key={account.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-dark border-t-2 border-t-brand-gold cursor-pointer" onClick={() => openTradePanel(account)}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-medium text-lg">{account.name}</p>
                  <p className="text-brand-gray text-xs mt-0.5">创建于 {account.createdAt}</p>
                </div>
                {simulationAccounts.length > 1 && (
                  <button onClick={(e) => { e.stopPropagation(); removeSimulationAccount(account.id) }} className="text-brand-down hover:text-brand-down/80 p-1"><Trash2 className="w-4 h-4" /></button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div><p className="text-brand-gray text-xs">初始资金</p><p className="font-mono text-sm">{formatCurrency(account.initialCapital)}</p></div>
                <div><p className="text-brand-gray text-xs">当前资金</p><p className="font-mono text-sm">{formatCurrency(account.currentCapital)}</p></div>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-sm font-mono font-bold ${profitColor(profit)}`}>{formatCurrency(profit)}</span>
                <span className={`text-xs font-mono px-2 py-0.5 rounded ${profitBgColor(profitRate)}`}>{formatPercent(profitRate)}</span>
              </div>
              <div className="h-1.5 bg-brand-dark-border rounded-full overflow-hidden mb-4">
                <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(ratio * 100, 100)}%`, backgroundColor: profit >= 0 ? '#00c853' : '#ff1744' }} />
              </div>
              <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => { setSelectedAccount(account); setShowBacktest(true); setBacktestResult(null) }} className="btn-gold-outline flex-1 flex items-center justify-center gap-1.5 text-xs py-2"><Play className="w-3.5 h-3.5" /> 开始回测</button>
                <button onClick={() => { setSelectedAccount(account); setShowReport(true) }} className="btn-gold-outline flex-1 flex items-center justify-center gap-1.5 text-xs py-2"><BarChart3 className="w-3.5 h-3.5" /> 绩效报告</button>
              </div>
            </motion.div>
          )
        })}
      </div>

      <AnimatePresence>
        {showTradePanel && selectedAccount && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center" onClick={() => setShowTradePanel(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-brand-dark-card border border-brand-dark-border rounded-2xl p-6 w-[480px] max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-brand-gold flex items-center gap-2"><TrendingUp className="w-5 h-5" /> 交易面板</h2>
                <button onClick={() => setShowTradePanel(false)}><X className="w-5 h-5 text-brand-gray hover:text-white" /></button>
              </div>
              <p className="text-sm text-brand-gray mb-4">账户：{selectedAccount.name}</p>
              <input value={tradeSearch} onChange={(e) => { setTradeSearch(e.target.value); setTradeStock(null) }} placeholder="搜索股票代码或名称..." className="w-full bg-brand-dark-light border border-brand-dark-border rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-brand-gray focus:outline-none focus:border-brand-gold/50 mb-3" />
              {tradeSearch && !tradeStock && (
                <div className="max-h-40 overflow-y-auto mb-3 border border-brand-dark-border rounded-lg">
                  {filteredStocks.slice(0, 8).map(q => (
                    <button key={q.code} onClick={() => { setTradeStock(q); setTradeSearch('') }} className="w-full flex items-center justify-between px-4 py-2 hover:bg-brand-dark-light text-sm">
                      <span><span className="font-mono text-brand-gold mr-2">{q.code}</span>{q.name}</span>
                      <span className="font-mono">{formatCurrency(q.currentPrice)}</span>
                    </button>
                  ))}
                </div>
              )}
              <div className="flex gap-2 mb-4">
                <button onClick={() => setTradeDirection('buy')} className={`flex-1 py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-1.5 ${tradeDirection === 'buy' ? 'bg-brand-up text-white' : 'bg-brand-dark-light text-brand-gray'}`}><ArrowUpRight className="w-4 h-4" /> 买入</button>
                <button onClick={() => setTradeDirection('sell')} className={`flex-1 py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-1.5 ${tradeDirection === 'sell' ? 'bg-brand-down text-white' : 'bg-brand-dark-light text-brand-gray'}`}><ArrowDownRight className="w-4 h-4" /> 卖出</button>
              </div>
              {tradeStock && (
                <div className="bg-brand-dark-light rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{tradeStock.name} <span className="font-mono text-brand-gold text-xs">{tradeStock.code}</span></span>
                    <span className={`font-mono font-bold ${profitColor(tradeStock.changeRate)}`}>{formatCurrency(tradeStock.currentPrice)}</span>
                  </div>
                </div>
              )}
              <div className="mb-4">
                <label className="text-brand-gray text-xs mb-1 block">数量</label>
                <input type="number" value={tradeQuantity} onChange={(e) => setTradeQuantity(Math.max(0, +e.target.value))} className="w-full bg-brand-dark-light border border-brand-dark-border rounded-lg px-4 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-brand-gold/50" />
              </div>
              {tradeStock && (
                <div className="bg-brand-dark-light rounded-lg p-3 mb-5">
                  <div className="flex justify-between text-sm"><span className="text-brand-gray">预估金额</span><span className="font-mono">{formatCurrency(tradeStock.currentPrice * tradeQuantity)}</span></div>
                </div>
              )}
              <button disabled={!tradeStock || tradeQuantity <= 0} className="btn-gold w-full py-3 disabled:opacity-40 disabled:cursor-not-allowed">确认交易</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showBacktest && selectedAccount && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center" onClick={() => setShowBacktest(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-brand-dark-card border border-brand-dark-border rounded-2xl p-6 w-[640px] max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-brand-gold flex items-center gap-2"><Play className="w-5 h-5" /> 策略回测</h2>
                <button onClick={() => setShowBacktest(false)}><X className="w-5 h-5 text-brand-gray hover:text-white" /></button>
              </div>
              <div className="space-y-3 mb-5">
                <div><label className="text-brand-gray text-xs mb-1 block">策略选择</label>
                  <select value={backtestStrategy} onChange={(e) => setBacktestStrategy(e.target.value)} className="w-full bg-brand-dark-light border border-brand-dark-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold/50">
                    <option>均线交叉策略</option><option>动量策略</option><option>均值回归策略</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="text-brand-gray text-xs mb-1 block">开始日期</label><input type="date" defaultValue="2026-01-02" className="w-full bg-brand-dark-light border border-brand-dark-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold/50" /></div>
                  <div><label className="text-brand-gray text-xs mb-1 block">结束日期</label><input type="date" defaultValue="2026-06-13" className="w-full bg-brand-dark-light border border-brand-dark-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold/50" /></div>
                </div>
                <div><label className="text-brand-gray text-xs mb-1 block">初始资金</label><input type="number" value={selectedAccount.initialCapital} readOnly className="w-full bg-brand-dark-light border border-brand-dark-border rounded-lg px-4 py-2.5 text-sm font-mono text-brand-gray focus:outline-none" /></div>
              </div>
              <button onClick={handleRunBacktest} className="btn-gold w-full py-3 mb-5">开始回测</button>
              {backtestResult && (
                <>
                  <div ref={backtestChartRef} className="h-64 mb-4" />
                  <div className="grid grid-cols-5 gap-3">
                    {[
                      { label: '总收益率', value: formatPercent(backtestResult.totalReturn), color: profitColor(backtestResult.totalReturn) },
                      { label: '年化收益率', value: formatPercent(backtestResult.annualizedReturn), color: profitColor(backtestResult.annualizedReturn) },
                      { label: '夏普比率', value: formatNumber(backtestResult.sharpeRatio), color: 'text-brand-gold' },
                      { label: '最大回撤', value: formatPercent(backtestResult.maxDrawdown), color: 'text-brand-down' },
                      { label: '胜率', value: formatNumber(backtestResult.winRate) + '%', color: 'text-brand-up' },
                    ].map(m => (
                      <div key={m.label} className="bg-brand-dark-light rounded-lg p-3 text-center">
                        <p className="text-brand-gray text-xs mb-1">{m.label}</p>
                        <p className={`font-mono text-sm font-bold ${m.color}`}>{m.value}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showReport && selectedAccount && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center" onClick={() => setShowReport(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-brand-dark-card border border-brand-dark-border rounded-2xl p-6 w-[600px] max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-brand-gold flex items-center gap-2"><BarChart3 className="w-5 h-5" /> 绩效报告</h2>
                <button onClick={() => setShowReport(false)}><X className="w-5 h-5 text-brand-gray hover:text-white" /></button>
              </div>
              <div ref={radarChartRef} className="h-72 mb-5" />
              <table className="w-full text-sm mb-5">
                <thead><tr className="text-brand-gray border-b border-brand-dark-border"><th className="text-left py-2 px-3">指标</th><th className="text-right py-2 px-3">当前策略</th><th className="text-right py-2 px-3">基准</th></tr></thead>
                <tbody>
                  {[
                    { label: '总收益率', strategy: '+12.56%', benchmark: '+5.20%' },
                    { label: '年化收益率', strategy: '+18.34%', benchmark: '+8.10%' },
                    { label: '夏普比率', strategy: '1.42', benchmark: '0.85' },
                    { label: '最大回撤', strategy: '-8.23%', benchmark: '-12.50%' },
                    { label: '胜率', strategy: '58.70%', benchmark: '52.30%' },
                  ].map(r => (
                    <tr key={r.label} className="border-b border-brand-dark-border/50">
                      <td className="py-2.5 px-3 text-brand-gray">{r.label}</td>
                      <td className="py-2.5 px-3 text-right font-mono text-brand-gold">{r.strategy}</td>
                      <td className="py-2.5 px-3 text-right font-mono text-brand-gray">{r.benchmark}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCreateAccount && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center" onClick={() => setShowCreateAccount(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-brand-dark-card border border-brand-dark-border rounded-2xl p-6 w-[400px]" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-brand-gold">创建账户</h2>
                <button onClick={() => setShowCreateAccount(false)}><X className="w-5 h-5 text-brand-gray hover:text-white" /></button>
              </div>
              <div className="space-y-4">
                <div><label className="text-brand-gray text-xs mb-1 block">账户名称</label><input value={newAccountName} onChange={(e) => setNewAccountName(e.target.value)} placeholder="输入账户名称" className="w-full bg-brand-dark-light border border-brand-dark-border rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-brand-gray focus:outline-none focus:border-brand-gold/50" /></div>
                <div><label className="text-brand-gray text-xs mb-1 block">初始资金</label><input type="number" value={newAccountCapital} onChange={(e) => setNewAccountCapital(+e.target.value)} className="w-full bg-brand-dark-light border border-brand-dark-border rounded-lg px-4 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-brand-gold/50" /></div>
              </div>
              <button onClick={handleCreateAccount} className="btn-gold w-full py-3 mt-5">创建</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
