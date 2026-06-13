import { create } from 'zustand'
import type { AlertRule, SimulationAccount, StockQuote } from '@/types'
import { mockAlertRules, mockSimulationAccounts, mockQuotes } from '@/mock/data'

interface AppState {
  watchlist: StockQuote[]
  toggleWatchlist: (code: string) => void
  isWatchlisted: (code: string) => boolean

  alertRules: AlertRule[]
  addAlertRule: (rule: AlertRule) => void
  removeAlertRule: (id: string) => void
  toggleAlert: (id: string) => void
  activeAlerts: { code: string; name: string; changeRate: number; direction: string }[]

  simulationAccounts: SimulationAccount[]
  addSimulationAccount: (account: SimulationAccount) => void
  removeSimulationAccount: (id: string) => void

  sidebarCollapsed: boolean
  toggleSidebar: () => void
  showRebalanceDrawer: boolean
  toggleRebalanceDrawer: () => void
  showReportModal: boolean
  toggleReportModal: () => void

  searchQuery: string
  setSearchQuery: (q: string) => void
}

function computeActiveAlerts(
  alertRules: AlertRule[],
  quotes: StockQuote[]
): { code: string; name: string; changeRate: number; direction: string }[] {
  const result: { code: string; name: string; changeRate: number; direction: string }[] = []
  for (const rule of alertRules) {
    if (!rule.enabled) continue
    const stock = quotes.find((q) => q.code === rule.stockCode)
    if (!stock) continue
    const absRate = Math.abs(stock.changeRate)
    if (absRate >= rule.threshold) {
      let direction: string
      if (rule.direction === 'both') {
        direction = stock.changeRate >= 0 ? 'up' : 'down'
      } else {
        direction = rule.direction
      }
      result.push({
        code: stock.code,
        name: stock.name,
        changeRate: stock.changeRate,
        direction,
      })
    }
  }
  return result
}

export const useAppStore = create<AppState>((set, get) => ({
  watchlist: mockQuotes.slice(0, 8),
  toggleWatchlist: (code: string) => {
    set((state) => {
      const exists = state.watchlist.find((q) => q.code === code)
      if (exists) {
        return { watchlist: state.watchlist.filter((q) => q.code !== code) }
      }
      const stock = mockQuotes.find((q) => q.code === code)
      if (stock) {
        return { watchlist: [...state.watchlist, stock] }
      }
      return {}
    })
  },
  isWatchlisted: (code: string) => {
    return get().watchlist.some((q) => q.code === code)
  },

  alertRules: [...mockAlertRules],
  addAlertRule: (rule: AlertRule) => {
    set((state) => {
      const next = [...state.alertRules, rule]
      return { alertRules: next, activeAlerts: computeActiveAlerts(next, mockQuotes) }
    })
  },
  removeAlertRule: (id: string) => {
    set((state) => {
      const next = state.alertRules.filter((r) => r.id !== id)
      return { alertRules: next, activeAlerts: computeActiveAlerts(next, mockQuotes) }
    })
  },
  toggleAlert: (id: string) => {
    set((state) => {
      const next = state.alertRules.map((r) =>
        r.id === id ? { ...r, enabled: !r.enabled } : r
      )
      return { alertRules: next, activeAlerts: computeActiveAlerts(next, mockQuotes) }
    })
  },
  activeAlerts: computeActiveAlerts(mockAlertRules, mockQuotes),

  simulationAccounts: [...mockSimulationAccounts],
  addSimulationAccount: (account: SimulationAccount) => {
    set((state) => ({ simulationAccounts: [...state.simulationAccounts, account] }))
  },
  removeSimulationAccount: (id: string) => {
    set((state) => ({
      simulationAccounts: state.simulationAccounts.filter((a) => a.id !== id),
    }))
  },

  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  showRebalanceDrawer: false,
  toggleRebalanceDrawer: () =>
    set((state) => ({ showRebalanceDrawer: !state.showRebalanceDrawer })),
  showReportModal: false,
  toggleReportModal: () => set((state) => ({ showReportModal: !state.showReportModal })),

  searchQuery: '',
  setSearchQuery: (q: string) => set({ searchQuery: q }),
}))
