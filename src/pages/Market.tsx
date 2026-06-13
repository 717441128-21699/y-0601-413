import { useAppStore } from '@/store'
import { mockQuotes, mockNews } from '@/mock/data'
import { formatCurrency, formatPercent, formatVolume, profitColor } from '@/utils/format'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Star, StarOff, Bell, BellRing,
  TrendingUp, TrendingDown, ExternalLink, Filter, X,
} from 'lucide-react'

export default function Market() {
  const {
    watchlist, toggleWatchlist, isWatchlisted,
    searchQuery, setSearchQuery, activeAlerts,
  } = useAppStore()
  const navigate = useNavigate()

  const [alertDismissed, setAlertDismissed] = useState(false)

  const filtered = mockQuotes.filter(
    (q) => q.code.includes(searchQuery) || q.name.includes(searchQuery),
  )

  const alertStocks = new Set(activeAlerts.map((a) => a.code))
  const firstAlert = activeAlerts[0]

  const sectorCount = mockNews.reduce<Record<string, number>>((acc, n) => {
    acc[n.sector] = (acc[n.sector] || 0) + 1
    return acc
  }, {})
  const sortedSectors = Object.entries(sectorCount).sort((a, b) => b[1] - a[1])

  return (
    <div className="min-h-screen p-6 space-y-6">
      <AnimatePresence>
        {firstAlert && !alertDismissed && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="flex items-center justify-between border border-brand-gold/40 bg-brand-gold/5 rounded-xl px-5 py-3"
          >
            <span className="text-brand-gold text-sm">
              ⚠️ {firstAlert.name} {firstAlert.direction === 'up' ? '上涨' : '下跌'} {firstAlert.changeRate.toFixed(2)}%，已触发预警
            </span>
            <button onClick={() => setAlertDismissed(true)}>
              <X className="w-4 h-4 text-brand-gold" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-gray" />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜索股票代码或名称..."
          className="w-full bg-brand-dark-card border border-brand-dark-border rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder:text-brand-gray focus:outline-none focus:border-brand-gold/50"
        />
      </div>

      {watchlist.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-dark overflow-hidden"
        >
          <h2 className="text-lg font-semibold text-brand-gold mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 fill-brand-gold" /> 自选股行情
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-brand-gray border-b border-brand-dark-border">
                  <th className="text-left py-2 px-3">代码</th>
                  <th className="text-left py-2 px-3">名称</th>
                  <th className="text-right py-2 px-3">现价</th>
                  <th className="text-right py-2 px-3">涨跌幅</th>
                  <th className="text-right py-2 px-3">涨跌额</th>
                  <th className="text-right py-2 px-3">成交量</th>
                  <th className="text-right py-2 px-3">换手率</th>
                  <th className="text-center py-2 px-3">操作</th>
                </tr>
              </thead>
              <tbody>
                {watchlist.map((q) => (
                    <tr
                      key={q.code}
                      className="border-b border-brand-dark-border/50 hover:bg-brand-dark-light transition-colors cursor-pointer"
                      onClick={() => navigate(`/analysis/${q.code}`)}
                    >
                      <td className="py-2.5 px-3 font-mono text-brand-gold">{q.code}</td>
                      <td className="py-2.5 px-3">{q.name}</td>
                      <td className="py-2.5 px-3 text-right font-mono">{formatCurrency(q.currentPrice)}</td>
                      <td className={`py-2.5 px-3 text-right font-mono font-bold ${profitColor(q.changeRate)}`}>
                        {formatPercent(q.changeRate)}
                      </td>
                      <td className={`py-2.5 px-3 text-right font-mono ${profitColor(q.change)}`}>
                        {q.change >= 0 ? '+' : ''}{q.change.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-brand-gray-light">{formatVolume(q.volume)}</td>
                      <td className="py-2.5 px-3 text-right font-mono text-brand-gray-light">
                        {((q.volume / (q.turnover / q.currentPrice)) * 100).toFixed(2)}%
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <button
                          onClick={(e) => { e.preventDefault(); toggleWatchlist(q.code) }}
                          className="inline-flex"
                        >
                          {isWatchlisted(q.code) ? (
                            <Star className="w-4 h-4 text-brand-gold fill-brand-gold" />
                          ) : (
                            <StarOff className="w-4 h-4 text-brand-gray" />
                          )}
                        </button>
                      </td>
                    </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-lg font-semibold text-brand-gold mb-4 flex items-center gap-2">
          <Filter className="w-5 h-5" /> 市场总览
        </h2>
        <div className="grid grid-cols-4 gap-4">
          {filtered.map((q) => (
            <motion.div
              key={q.code}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card-dark relative group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-xs text-brand-gold">{q.code}</span>
                  <p className="text-sm mt-0.5">{q.name}</p>
                </div>
                <button onClick={() => toggleWatchlist(q.code)}>
                  {isWatchlisted(q.code) ? (
                    <Star className="w-4 h-4 text-brand-gold fill-brand-gold" />
                  ) : (
                    <StarOff className="w-4 h-4 text-brand-gray group-hover:text-brand-gray-light" />
                  )}
                </button>
              </div>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="font-mono text-lg font-semibold">{formatCurrency(q.currentPrice)}</p>
                  <p className={`text-xs font-mono font-bold flex items-center gap-1 ${profitColor(q.changeRate)}`}>
                    {q.changeRate >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {formatPercent(q.changeRate)}
                  </p>
                </div>
                {alertStocks.has(q.code) ? (
                  <BellRing className="w-4 h-4 text-brand-gold animate-pulse-gold" />
                ) : (
                  <Bell className="w-4 h-4 text-brand-gray opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-2"
        >
          <h2 className="text-lg font-semibold text-brand-gold mb-4 flex items-center gap-2">
            <ExternalLink className="w-5 h-5" /> 财经资讯
          </h2>
          <div className="space-y-3">
            {mockNews.map((n) => (
              <div key={n.id} className="card-dark">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium truncate">{n.title}</h3>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-brand-gray text-xs">{n.publishTime}</span>
                      <span className="text-brand-gray text-xs">· {n.source}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  {n.relatedStocks.map((code) => {
                    const stock = mockQuotes.find((q) => q.code === code)
                    return (
                      <span
                        key={code}
                        className="text-[10px] px-1.5 py-0.5 rounded border border-brand-gold/30 text-brand-gold"
                      >
                        {code} {stock?.name}
                      </span>
                    )
                  })}
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-blue/20 text-brand-blue-light">
                    {n.sector}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-lg font-semibold text-brand-gold mb-4">热门板块</h2>
          <div className="card-dark space-y-2">
            {sortedSectors.map(([sector, count]) => (
              <div
                key={sector}
                className="flex items-center justify-between py-2 border-b border-brand-dark-border/50 last:border-0"
              >
                <span className="text-sm">{sector}</span>
                <span className="text-xs font-mono text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded-full">
                  {count}条
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
