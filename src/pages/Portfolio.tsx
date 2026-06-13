import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import * as echarts from 'echarts'
import { useAppStore } from '@/store'
import { mockAccountSummary, mockRebalanceSuggestion, generateProfitCurve } from '@/mock/data'
import { formatCurrency, formatPercent, profitColor, profitBgColor } from '@/utils/format'
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  ChevronRight,
  PieChart,
} from 'lucide-react'

const SECTOR_COLORS = [
  '#f0b90b', '#2196f3', '#00c853', '#9c27b0', '#ff9800',
  '#00bcd4', '#e91e63', '#8bc34a', '#ff5722', '#3f51b5',
  '#ffc107', '#795548',
]

const allHoldings = mockAccountSummary.accounts.flatMap((a) => a.holdings)

const sectorData = Object.entries(
  allHoldings.reduce<Record<string, number>>((acc, h) => {
    acc[h.sector] = (acc[h.sector] || 0) + h.quantity * h.currentPrice
    return acc
  }, {})
)
  .map(([name, value]) => ({ name, value: +value.toFixed(2) }))
  .sort((a, b) => b.value - a.value)

const summaryCards = [
  { label: '总资产', value: mockAccountSummary.totalAssets, icon: Wallet, gold: true },
  { label: '总收益', value: mockAccountSummary.totalProfit, icon: mockAccountSummary.totalProfit >= 0 ? TrendingUp : TrendingDown, profit: true },
  { label: '今日盈亏', value: mockAccountSummary.todayProfit, icon: mockAccountSummary.todayProfit >= 0 ? ArrowUpRight : ArrowDownRight, profit: true },
  { label: '现金余额', value: mockAccountSummary.cashBalance, icon: DollarSign, gold: false },
]

export default function Portfolio() {
  const toggleRebalanceDrawer = useAppStore((s) => s.toggleRebalanceDrawer)
  const toggleReportModal = useAppStore((s) => s.toggleReportModal)
  const ringRef = useRef<HTMLDivElement>(null)
  const trendRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const chart = echarts.init(ringRef.current!, null, { renderer: 'canvas' })
    chart.setOption({
      tooltip: { trigger: 'item', formatter: '{b}: ¥{c} ({d}%)', backgroundColor: '#111638', borderColor: '#1a2049', textStyle: { color: '#b0b4c0' } },
      legend: { orient: 'vertical', right: 10, top: 'center', textStyle: { color: '#8a8f9e', fontSize: 12 }, itemWidth: 10, itemHeight: 10, itemGap: 8 },
      series: [{
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        label: { show: false },
        emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold', color: '#fff' } },
        labelLine: { show: false },
        data: sectorData.map((d, i) => ({ ...d, itemStyle: { color: SECTOR_COLORS[i % SECTOR_COLORS.length] } })),
      }],
      graphic: [{
        type: 'text',
        left: '28%',
        top: '45%',
        style: { text: formatCurrency(mockAccountSummary.totalAssets), fill: '#fff', fontSize: 14, fontWeight: 'bold', textAlign: 'center' },
      }, {
        type: 'text',
        left: '30%',
        top: '55%',
        style: { text: '总资产', fill: '#8a8f9e', fontSize: 12, textAlign: 'center' },
      }],
    })
    const handleResize = () => chart.resize()
    window.addEventListener('resize', handleResize)
    return () => { window.removeEventListener('resize', handleResize); chart.dispose() }
  }, [])

  useEffect(() => {
    const chart = echarts.init(trendRef.current!, null, { renderer: 'canvas' })
    const curve = generateProfitCurve(30)
    chart.setOption({
      tooltip: { trigger: 'axis', backgroundColor: '#111638', borderColor: '#1a2049', textStyle: { color: '#b0b4c0' }, formatter: (p: any) => `${p[0].axisValue}<br/>¥${p[0].value.toLocaleString()}` },
      grid: { left: 60, right: 20, top: 20, bottom: 30 },
      xAxis: { type: 'category', data: curve.map((d) => d.date.slice(5)), axisLine: { lineStyle: { color: '#1a2049' } }, axisLabel: { color: '#8a8f9e', fontSize: 10 }, axisTick: { show: false } },
      yAxis: { type: 'value', axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { color: '#1a2049' } }, axisLabel: { color: '#8a8f9e', fontSize: 10, formatter: (v: number) => (v / 10000).toFixed(1) + '万' } },
      series: [{
        type: 'line',
        data: curve.map((d) => d.value),
        smooth: true,
        showSymbol: false,
        lineStyle: { color: '#f0b90b', width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(240,185,11,0.3)' },
            { offset: 1, color: 'rgba(240,185,11,0)' },
          ]),
        },
      }],
    })
    const handleResize = () => chart.resize()
    window.addEventListener('resize', handleResize)
    return () => { window.removeEventListener('resize', handleResize); chart.dispose() }
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">投资组合总览</h1>
        <div className="flex gap-3">
          <button
            onClick={toggleRebalanceDrawer}
            className="flex items-center gap-1.5 rounded-lg bg-brand-gold px-4 py-2 text-sm font-medium text-brand-dark hover:bg-brand-gold-light"
          >
            <RefreshCw size={14} />
            智能调仓
          </button>
          <button
            onClick={toggleReportModal}
            className="flex items-center gap-1.5 rounded-lg border border-brand-dark-border px-4 py-2 text-sm font-medium text-brand-gray-light hover:border-brand-gold hover:text-brand-gold"
          >
            <PieChart size={14} />
            月度报告
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {summaryCards.map((card, i) => {
          const Icon = card.icon
          const iconColor = card.gold ? 'text-brand-gold' : card.profit ? profitColor(card.value) : 'text-brand-gray'
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl bg-brand-dark-card p-5 border border-brand-dark-border"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-brand-gray">{card.label}</span>
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gold/10 ${iconColor}`}>
                  <Icon size={16} />
                </div>
              </div>
              <div className={`font-mono text-2xl font-bold ${card.profit ? profitColor(card.value) : 'text-white'}`}>
                {formatCurrency(card.value)}
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-5 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32 }}
          className="col-span-3 rounded-xl bg-brand-dark-card border border-brand-dark-border p-5"
        >
          <h2 className="mb-3 text-sm font-medium text-brand-gray-light">资产配置</h2>
          <div ref={ringRef} className="h-72" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="col-span-2 rounded-xl bg-brand-dark-card border border-brand-dark-border p-5"
        >
          <h2 className="mb-3 text-sm font-medium text-brand-gray-light">收益趋势</h2>
          <div ref={trendRef} className="h-72" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.48 }}
        className="rounded-xl bg-brand-dark-card border border-brand-dark-border overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-brand-dark-border">
          <h2 className="text-sm font-medium text-brand-gray-light">持仓明细</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-brand-gray text-xs">
                <th className="px-5 py-3 text-left font-medium">股票代码</th>
                <th className="px-5 py-3 text-left font-medium">股票名称</th>
                <th className="px-5 py-3 text-right font-medium">持仓数量</th>
                <th className="px-5 py-3 text-right font-medium">成本价</th>
                <th className="px-5 py-3 text-right font-medium">现价</th>
                <th className="px-5 py-3 text-right font-medium">盈亏</th>
                <th className="px-5 py-3 text-right font-medium">盈亏比例</th>
                <th className="px-5 py-3 text-left font-medium">板块</th>
                <th className="px-5 py-3 text-center font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {allHoldings.map((h, i) => (
                <tr
                  key={h.code}
                  className={`border-t border-brand-dark-border hover:bg-brand-dark-light ${i % 2 === 1 ? 'bg-brand-dark/50' : ''}`}
                >
                  <td className="px-5 py-3 font-mono text-white">{h.code}</td>
                  <td className="px-5 py-3 text-white">{h.name}</td>
                  <td className="px-5 py-3 text-right font-mono text-brand-gray-light">{h.quantity}</td>
                  <td className="px-5 py-3 text-right font-mono text-brand-gray-light">{h.costPrice.toFixed(2)}</td>
                  <td className="px-5 py-3 text-right font-mono text-white">{h.currentPrice.toFixed(2)}</td>
                  <td className={`px-5 py-3 text-right font-mono ${profitColor(h.profit)}`}>
                    {formatCurrency(h.profit)}
                  </td>
                  <td className={`px-5 py-3 text-right font-mono ${profitColor(h.profitRate)}`}>
                    {formatPercent(h.profitRate)}
                  </td>
                  <td className="px-5 py-3 text-brand-gray">{h.sector}</td>
                  <td className="px-5 py-3 text-center">
                    <a href={`/analysis/${h.code}`} className="text-brand-gold text-xs hover:underline">
                      查看分析
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
