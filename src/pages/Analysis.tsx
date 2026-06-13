import { useEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import * as echarts from 'echarts'
import { mockKLineData, mockQuotes } from '@/mock/data'
import { calculateMA, calculateMACD, calculateRSI, calculateKDJ } from '@/utils/chart'
import { formatCurrency, formatPercent, profitColor } from '@/utils/format'
import { motion } from 'framer-motion'
import { ArrowLeft, Settings, LineChart, BarChart3, Activity } from 'lucide-react'

const MA_COLORS: Record<number, string> = { 5: '#f0b90b', 10: '#2196f3', 20: '#ff9800', 60: '#9c27b0' }
const PERIODS = ['日K', '周K', '月K'] as const
const INDICATORS = ['MACD', 'RSI', 'KDJ'] as const

export default function Analysis() {
  const { code } = useParams<{ code: string }>()
  const chartRef = useRef<HTMLDivElement>(null)
  const chartInstance = useRef<echarts.ECharts | null>(null)

  const [period, setPeriod] = useState<string>('日K')
  const [indicator, setIndicator] = useState<string>('MACD')
  const [showParams, setShowParams] = useState(false)
  const [maToggles, setMaToggles] = useState({ 5: true, 10: true, 20: true, 60: true })
  const [indicatorParams, setIndicatorParams] = useState({
    macdShort: 12, macdLong: 26, macdSignal: 9,
    rsiPeriod: 14,
    kdjN: 9, kdjM1: 3, kdjM2: 3,
  })

  const quote = mockQuotes.find((q) => q.code === code)

  useEffect(() => {
    if (!chartRef.current || !code) return

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current, 'dark')
    }
    const chart = chartInstance.current

    const kData = mockKLineData(code)
    const dates = kData.map((d) => d.date)
    const ohlc = kData.map((d) => [d.open, d.close, d.low, d.high])
    const volumes = kData.map((d) => d.volume)
    const volumeColors = kData.map((d) => (d.close >= d.open ? '#00c853' : '#ff1744'))

    const rightMargin = showParams ? '18%' : '2%'

    const maSeries: any[] = []
    const maPeriods = [5, 10, 20, 60] as const
    for (const p of maPeriods) {
      if (maToggles[p]) {
        maSeries.push({
          name: `MA${p}`,
          type: 'line',
          xAxisIndex: 0,
          yAxisIndex: 0,
          data: calculateMA(kData, p),
          smooth: true,
          lineStyle: { width: 1, color: MA_COLORS[p] },
          symbol: 'none',
        } as any)
      }
    }

    let indicatorSeries: any[] = []
    let indicatorMarkLine: any = undefined

    if (indicator === 'MACD') {
      const { dif, dea, macd } = calculateMACD(kData, indicatorParams.macdShort, indicatorParams.macdLong, indicatorParams.macdSignal)
      indicatorSeries = [
        { name: 'DIF', type: 'line', xAxisIndex: 2, yAxisIndex: 2, data: dif, lineStyle: { color: '#f0b90b', width: 1 }, symbol: 'none' } as any,
        { name: 'DEA', type: 'line', xAxisIndex: 2, yAxisIndex: 2, data: dea, lineStyle: { color: '#2196f3', width: 1 }, symbol: 'none' } as any,
        { name: 'MACD', type: 'bar', xAxisIndex: 2, yAxisIndex: 2, data: macd.map((v) => ({ value: v, itemStyle: { color: v >= 0 ? '#00c853' : '#ff1744' } })) } as any,
      ]
    } else if (indicator === 'RSI') {
      const rsiData = calculateRSI(kData, indicatorParams.rsiPeriod)
      indicatorSeries = [
        { name: 'RSI', type: 'line', xAxisIndex: 2, yAxisIndex: 2, data: rsiData, lineStyle: { color: '#f0b90b', width: 1.5 }, symbol: 'none' } as any,
      ]
      indicatorMarkLine = {
        silent: true,
        symbol: 'none',
        lineStyle: { color: '#555', type: 'dashed', width: 1 },
        data: [{ yAxis: 30 }, { yAxis: 70 }],
      }
    } else if (indicator === 'KDJ') {
      const { k, d, j } = calculateKDJ(kData, indicatorParams.kdjN, indicatorParams.kdjM1, indicatorParams.kdjM2)
      indicatorSeries = [
        { name: 'K', type: 'line', xAxisIndex: 2, yAxisIndex: 2, data: k, lineStyle: { color: '#f0b90b', width: 1 }, symbol: 'none' } as any,
        { name: 'D', type: 'line', xAxisIndex: 2, yAxisIndex: 2, data: d, lineStyle: { color: '#2196f3', width: 1 }, symbol: 'none' } as any,
        { name: 'J', type: 'line', xAxisIndex: 2, yAxisIndex: 2, data: j, lineStyle: { color: '#ff9800', width: 1 }, symbol: 'none' } as any,
      ]
    }

    const option = {
      backgroundColor: 'transparent',
      animation: false,
      grid: [
        { left: '8%', right: rightMargin, top: '5%', height: '50%' },
        { left: '8%', right: rightMargin, top: '60%', height: '12%' },
        { left: '8%', right: rightMargin, top: '76%', height: '20%' },
      ],
      xAxis: [
        { type: 'category', data: dates, gridIndex: 0, show: false, boundaryGap: true },
        { type: 'category', data: dates, gridIndex: 1, show: false, boundaryGap: true },
        { type: 'category', data: dates, gridIndex: 2, boundaryGap: true, axisLine: { lineStyle: { color: '#1a2049' } }, axisLabel: { color: '#6b7280', fontSize: 10 } },
      ],
      yAxis: [
        { type: 'value', gridIndex: 0, scale: true, splitLine: { lineStyle: { color: '#1a2049' } }, axisLabel: { color: '#6b7280', fontSize: 10 } },
        { type: 'value', gridIndex: 1, splitLine: { show: false }, axisLabel: { color: '#6b7280', fontSize: 10 } },
        { type: 'value', gridIndex: 2, scale: true, splitLine: { lineStyle: { color: '#1a2049' } }, axisLabel: { color: '#6b7280', fontSize: 10 } },
      ],
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross', crossStyle: { color: '#555' } },
        backgroundColor: 'rgba(10,14,39,0.9)',
        borderColor: '#1a2049',
        textStyle: { color: '#e8eaf0', fontSize: 12 },
      },
      series: [
        {
          name: 'K线',
          type: 'candlestick',
          xAxisIndex: 0,
          yAxisIndex: 0,
          data: ohlc,
          itemStyle: {
            color: '#00c853',
            color0: '#ff1744',
            borderColor: '#00c853',
            borderColor0: '#ff1744',
          },
        },
        ...maSeries,
        {
          name: '成交量',
          type: 'bar',
          xAxisIndex: 1,
          yAxisIndex: 1,
          data: volumes.map((v, i) => ({ value: v, itemStyle: { color: volumeColors[i], opacity: 0.7 } })),
        },
        ...indicatorSeries.map((s) => {
          if (indicator === 'RSI' && (s as any).name === 'RSI') {
            return { ...s, markLine: indicatorMarkLine }
          }
          return s
        }),
      ],
    }

    chart.setOption(option, true)

    const handleResize = () => chart.resize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [code, indicator, maToggles, indicatorParams, showParams])

  useEffect(() => {
    return () => {
      chartInstance.current?.dispose()
      chartInstance.current = null
    }
  }, [])

  const toggleMa = (period: number) => {
    setMaToggles((prev) => ({ ...prev, [period]: !prev[period] }))
  }

  const updateParam = (key: string, value: number) => {
    setIndicatorParams((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-brand-dark-border">
        <div className="flex items-center gap-3">
          <Link to="/market" className="text-brand-gray hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          {quote && (
            <div className="flex items-center gap-3">
              <span className="font-mono text-brand-gold text-sm">{quote.code}</span>
              <span className="font-semibold">{quote.name}</span>
              <span className="font-mono text-lg font-bold">{formatCurrency(quote.currentPrice)}</span>
              <span className={`font-mono text-sm font-bold ${profitColor(quote.changeRate)}`}>
                {formatPercent(quote.changeRate)}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {PERIODS.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={period === p ? 'btn-gold text-xs px-3 py-1' : 'btn-gold-outline text-xs px-3 py-1'}
            >
              {p}
            </button>
          ))}
          <button onClick={() => setShowParams(!showParams)} className="ml-2 text-brand-gray hover:text-brand-gold transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 px-4 py-2 border-b border-brand-dark-border/50">
        <LineChart className="w-4 h-4 text-brand-gold" />
        {INDICATORS.map((ind) => (
          <button
            key={ind}
            onClick={() => setIndicator(ind)}
            className={indicator === ind ? 'btn-gold text-xs px-3 py-1' : 'btn-gold-outline text-xs px-3 py-1'}
          >
            {ind}
          </button>
        ))}
      </div>

      <div className="flex-1 relative">
        <div ref={chartRef} className="w-full h-full" style={{ minHeight: 'calc(100vh - 110px)' }} />

        {showParams && (
          <motion.div
            initial={{ x: 256, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 256, opacity: 0 }}
            className="absolute top-0 right-0 w-64 h-full card-dark border-l border-brand-dark-border overflow-y-auto z-10"
          >
            <div className="space-y-5">
              <div>
                <h3 className="text-brand-gold text-sm font-semibold mb-3 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" /> 均线参数
                </h3>
                {([5, 10, 20, 60] as const).map((p) => (
                  <label key={p} className="flex items-center gap-2 py-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={maToggles[p]}
                      onChange={() => toggleMa(p)}
                      className="accent-brand-gold"
                    />
                    <span className="text-sm" style={{ color: MA_COLORS[p] }}>MA{p}</span>
                  </label>
                ))}
              </div>

              <div>
                <h3 className="text-brand-gold text-sm font-semibold mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4" /> 指标参数
                </h3>
                {indicator === 'MACD' && (
                  <div className="space-y-2">
                    {([
                      { label: '短期', key: 'macdShort', val: indicatorParams.macdShort },
                      { label: '长期', key: 'macdLong', val: indicatorParams.macdLong },
                      { label: '信号', key: 'macdSignal', val: indicatorParams.macdSignal },
                    ] as const).map((item) => (
                      <div key={item.key} className="flex items-center justify-between">
                        <span className="text-sm text-brand-gray-light">{item.label}</span>
                        <input
                          type="number"
                          value={item.val}
                          onChange={(e) => updateParam(item.key, Number(e.target.value))}
                          className="w-16 bg-brand-dark border border-brand-dark-border rounded px-2 py-1 text-xs text-center text-white"
                        />
                      </div>
                    ))}
                  </div>
                )}
                {indicator === 'RSI' && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-brand-gray-light">周期</span>
                    <input
                      type="number"
                      value={indicatorParams.rsiPeriod}
                      onChange={(e) => updateParam('rsiPeriod', Number(e.target.value))}
                      className="w-16 bg-brand-dark border border-brand-dark-border rounded px-2 py-1 text-xs text-center text-white"
                    />
                  </div>
                )}
                {indicator === 'KDJ' && (
                  <div className="space-y-2">
                    {([
                      { label: 'N', key: 'kdjN', val: indicatorParams.kdjN },
                      { label: 'M1', key: 'kdjM1', val: indicatorParams.kdjM1 },
                      { label: 'M2', key: 'kdjM2', val: indicatorParams.kdjM2 },
                    ] as const).map((item) => (
                      <div key={item.key} className="flex items-center justify-between">
                        <span className="text-sm text-brand-gray-light">{item.label}</span>
                        <input
                          type="number"
                          value={item.val}
                          onChange={(e) => updateParam(item.key, Number(e.target.value))}
                          className="w-16 bg-brand-dark border border-brand-dark-border rounded px-2 py-1 text-xs text-center text-white"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
