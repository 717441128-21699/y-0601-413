import { useState, useEffect, useRef } from 'react'
import { mockAdminMetrics, mockSectorPredictions, mockQuotes } from '@/mock/data'
import { formatCurrency, formatNumber, formatPercent } from '@/utils/format'
import * as echarts from 'echarts'
import { motion } from 'framer-motion'
import {
  Users, Wallet, Activity, MousePointer, TrendingUp, TrendingDown,
  ArrowUpRight, ArrowDownRight, Calendar, Filter, BarChart3, Target, Lightbulb,
} from 'lucide-react'

const rangeMap: Record<string, number> = { '近7天': 7, '近30天': 30, '近90天': 90 }

function useChart(ref: React.RefObject<HTMLDivElement | null>, option: echarts.EChartsOption) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const chart = echarts.init(el, 'dark')
    chart.setOption(option)
    const onResize = () => chart.resize()
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      chart.dispose()
    }
  }, [option])
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const option: echarts.EChartsOption = {
    backgroundColor: 'transparent',
    grid: { top: 0, bottom: 0, left: 0, right: 0 },
    xAxis: { show: false, type: 'category', data: data.map((_, i) => i) },
    yAxis: { show: false, type: 'value' },
    series: [{
      type: 'line', data, smooth: true, symbol: 'none', lineStyle: { width: 1.5, color },
      areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: color + '40' }, { offset: 1, color: color + '05' },
      ]) },
    }],
  }
  useChart(ref, option)
  return <div ref={ref} className="h-12 w-full" />
}

function KpiCard({ icon: Icon, label, value, trend, sparkData, sparkColor, gold, delay }: {
  icon: React.ElementType; label: string; value: string; trend: number
  sparkData: number[]; sparkColor: string; gold?: boolean; delay: number
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }} className="card-dark">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon className={`w-4 h-4 ${gold ? 'text-brand-gold' : 'text-brand-gray-light'}`} />
          <span className="text-sm text-brand-gray">{label}</span>
        </div>
        <span className={`text-xs font-mono flex items-center gap-0.5 ${trend >= 0 ? 'text-brand-up' : 'text-brand-down'}`}>
          {trend >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {Math.abs(trend).toFixed(1)}%
        </span>
      </div>
      <p className={`font-mono text-2xl font-bold ${gold ? 'text-brand-gold' : 'text-white'}`}>{value}</p>
      <Sparkline data={sparkData} color={sparkColor} />
    </motion.div>
  )
}

export default function Admin() {
  const [range, setRange] = useState('近7天')
  const userTrendRef = useRef<HTMLDivElement>(null)
  const activeTrendRef = useRef<HTMLDivElement>(null)
  const days = rangeMap[range]
  const trends = mockAdminMetrics.trends.slice(-days)

  const kpis = [
    { icon: Users, label: '注册用户数', value: formatNumber(mockAdminMetrics.totalUsers, 0),
      trend: 5.2, sparkData: trends.map(t => t.users), sparkColor: '#3b82f6' },
    { icon: Wallet, label: '绑定资产总值', value: formatCurrency(mockAdminMetrics.totalBoundAssets),
      trend: 3.8, sparkData: trends.map(t => t.assets / 1e8), sparkColor: '#f0b90b', gold: true },
    { icon: Activity, label: '模拟交易活跃度', value: formatNumber(mockAdminMetrics.simulationActiveUsers, 0),
      trend: 8.1, sparkData: trends.map(t => t.activeUsers), sparkColor: '#3b82f6' },
    { icon: MousePointer, label: '广告点击率', value: formatPercent(mockAdminMetrics.adClickRate),
      trend: -1.3, sparkData: trends.map(t => t.adClicks), sparkColor: '#f0b90b' },
  ]

  const userTrendOption: echarts.EChartsOption = {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis', backgroundColor: '#0f1535', borderColor: '#1a2049', textStyle: { color: '#e8eaf0' } },
    legend: { data: ['用户数', '总资产'], textStyle: { color: '#6b7294' }, top: 0 },
    grid: { top: 40, bottom: 30, left: 50, right: 60 },
    xAxis: { type: 'category', data: trends.map(t => t.date.slice(5)), axisLine: { lineStyle: { color: '#1a2049' } }, axisLabel: { color: '#6b7294', fontSize: 10 } },
    yAxis: [
      { type: 'value', name: '用户', axisLabel: { color: '#6b7294', fontSize: 10 }, splitLine: { lineStyle: { color: '#1a2049' } } },
      { type: 'value', name: '资产', axisLabel: { color: '#6b7294', fontSize: 10 }, splitLine: { show: false } },
    ],
    series: [
      { name: '用户数', type: 'line', data: trends.map(t => t.users), smooth: true, symbol: 'none',
        lineStyle: { color: '#3b82f6', width: 2 }, itemStyle: { color: '#3b82f6' },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(59,130,246,0.3)' }, { offset: 1, color: 'rgba(59,130,246,0.02)' },
        ]) } },
      { name: '总资产', type: 'line', yAxisIndex: 1, data: trends.map(t => t.assets / 1e8), smooth: true, symbol: 'none',
        lineStyle: { color: '#f0b90b', width: 2 }, itemStyle: { color: '#f0b90b' },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(240,185,11,0.3)' }, { offset: 1, color: 'rgba(240,185,11,0.02)' },
        ]) } },
    ],
  }

  const activeTrendOption: echarts.EChartsOption = {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis', backgroundColor: '#0f1535', borderColor: '#1a2049', textStyle: { color: '#e8eaf0' } },
    legend: { data: ['活跃用户', '点击率'], textStyle: { color: '#6b7294' }, top: 0 },
    grid: { top: 40, bottom: 30, left: 50, right: 60 },
    xAxis: { type: 'category', data: trends.map(t => t.date.slice(5)), axisLine: { lineStyle: { color: '#1a2049' } }, axisLabel: { color: '#6b7294', fontSize: 10 } },
    yAxis: [
      { type: 'value', name: '活跃', axisLabel: { color: '#6b7294', fontSize: 10 }, splitLine: { lineStyle: { color: '#1a2049' } } },
      { type: 'value', name: '点击率%', axisLabel: { color: '#6b7294', fontSize: 10 }, splitLine: { show: false } },
    ],
    series: [
      { name: '活跃用户', type: 'bar', data: trends.map(t => t.activeUsers), barWidth: '40%',
        itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#3b82f6' }, { offset: 1, color: '#1e40af' },
        ]), borderRadius: [3, 3, 0, 0] } },
      { name: '点击率', type: 'line', yAxisIndex: 1, data: trends.map((t, i) => +(3.2 + Math.sin(i * 0.5) * 0.8).toFixed(2)),
        smooth: true, symbol: 'circle', symbolSize: 4,
        lineStyle: { color: '#f0b90b', width: 2 }, itemStyle: { color: '#f0b90b' } },
    ],
  }

  useChart(userTrendRef, userTrendOption)
  useChart(activeTrendRef, activeTrendOption)

  const scoreColor = (s: number) => s > 60 ? 'bg-brand-up' : s > 30 ? 'bg-orange-400' : 'bg-brand-down'
  const trendIcon = (t: string) => t === 'rising' ? <TrendingUp className="w-3.5 h-3.5 text-brand-up" /> : t === 'falling' ? <TrendingDown className="w-3.5 h-3.5 text-brand-down" /> : <span className="text-brand-gray text-xs">→</span>
  const trendLabel = (t: string) => t === 'rising' ? '上升' : t === 'falling' ? '下降' : '稳定'

  const strategies = [
    { text: '新能源板块热度持续上升，建议增加相关研报推送频次', sector: '新能源' },
    { text: '白酒板块热度下降，建议减少广告投放占比', sector: '白酒' },
    { text: '半导体板块评分较高，推荐作为本周重点推荐板块', sector: '半导体' },
    { text: '医药板块趋势稳定，维持当前内容策略即可', sector: '消费医药' },
  ]

  return (
    <div className="min-h-screen p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-brand-gold flex items-center gap-2">
          <BarChart3 className="w-5 h-5" /> 管理看板
        </h1>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-brand-gray" />
          {Object.keys(rangeMap).map(r => (
            <button key={r} onClick={() => setRange(r)}
              className={`px-3 py-1.5 rounded-lg text-xs transition-all ${range === r ? 'bg-brand-gold text-brand-dark font-semibold' : 'bg-brand-dark-card border border-brand-dark-border text-brand-gray-light hover:border-brand-gold/30'}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {kpis.map((k, i) => <KpiCard key={k.label} {...k} delay={i * 0.08} />)}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card-dark">
          <h3 className="text-sm font-semibold text-brand-gray-light mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-brand-gold" /> 用户与资产趋势
          </h3>
          <div ref={userTrendRef} className="h-72" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="card-dark">
          <h3 className="text-sm font-semibold text-brand-gray-light mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4 text-brand-gold" /> 活跃度与点击率
          </h3>
          <div ref={activeTrendRef} className="h-72" />
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <h2 className="text-lg font-semibold text-brand-gold mb-4 flex items-center gap-2">
          <Target className="w-5 h-5" /> 板块热度预测
        </h2>
        <div className="grid grid-cols-4 gap-4">
          {mockSectorPredictions.map((s, i) => (
            <motion.div key={s.sector} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.05 }} className="card-dark">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-sm">{s.sector}</span>
                <div className="flex items-center gap-1">{trendIcon(s.trend)} <span className="text-xs text-brand-gray">{trendLabel(s.trend)}</span></div>
              </div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-xl font-bold text-white">{s.score}</span>
                <div className="flex-1 h-2 bg-brand-dark-light rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${scoreColor(s.score)}`} style={{ width: `${s.score}%` }} />
                </div>
              </div>
              <p className="text-xs text-brand-gray leading-relaxed">{s.recommendation}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <h2 className="text-lg font-semibold text-brand-gold mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5" /> 内容策略建议
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {strategies.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.08 }} className="card-dark flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <div>
                <span className="text-xs text-brand-gold bg-brand-gold/10 px-1.5 py-0.5 rounded">{s.sector}</span>
                <p className="text-sm text-brand-gray-light mt-2 leading-relaxed">{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
