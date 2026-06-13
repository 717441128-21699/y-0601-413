export function formatCurrency(value: number): string {
  return '¥' + value.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : ''
  return sign + value.toFixed(2) + '%'
}

export function formatVolume(value: number): string {
  if (value >= 100_000_000) {
    return (value / 100_000_000).toFixed(2) + '亿'
  }
  if (value >= 10_000) {
    return (value / 10_000).toFixed(2) + '万'
  }
  return value.toString()
}

export function formatNumber(value: number, decimals: number = 2): string {
  return value.toLocaleString('zh-CN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

export function profitColor(value: number): string {
  return value >= 0 ? 'text-brand-up' : 'text-brand-down'
}

export function profitBgColor(value: number): string {
  return value >= 0 ? 'bg-brand-up/10 text-brand-up' : 'bg-brand-down/10 text-brand-down'
}
