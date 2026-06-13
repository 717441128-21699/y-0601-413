import type { KLineData } from '@/types'

function ema(values: number[], period: number): number[] {
  const result: number[] = []
  const multiplier = 2 / (period + 1)
  result[0] = values[0]
  for (let i = 1; i < values.length; i++) {
    result[i] = (values[i] - result[i - 1]) * multiplier + result[i - 1]
  }
  return result
}

export function calculateMA(data: KLineData[], period: number): (number | null)[] {
  const result: (number | null)[] = []
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(null)
      continue
    }
    let sum = 0
    for (let j = i - period + 1; j <= i; j++) {
      sum += data[j].close
    }
    result.push(sum / period)
  }
  return result
}

export function calculateMACD(
  data: KLineData[],
  shortPeriod: number = 12,
  longPeriod: number = 26,
  signalPeriod: number = 9
): { dif: number[]; dea: number[]; macd: number[] } {
  const closes = data.map((d) => d.close)
  const shortEma = ema(closes, shortPeriod)
  const longEma = ema(closes, longPeriod)

  const dif: number[] = []
  for (let i = 0; i < closes.length; i++) {
    dif.push(shortEma[i] - longEma[i])
  }

  const dea = ema(dif, signalPeriod)

  const macd: number[] = []
  for (let i = 0; i < dif.length; i++) {
    macd.push(2 * (dif[i] - dea[i]))
  }

  return { dif, dea, macd }
}

export function calculateRSI(data: KLineData[], period: number = 14): (number | null)[] {
  const result: (number | null)[] = []

  if (data.length < period + 1) {
    return data.map(() => null)
  }

  for (let i = 0; i < period; i++) {
    result.push(null)
  }

  let avgGain = 0
  let avgLoss = 0
  for (let i = 1; i <= period; i++) {
    const change = data[i].close - data[i - 1].close
    if (change > 0) {
      avgGain += change
    } else {
      avgLoss += Math.abs(change)
    }
  }
  avgGain /= period
  avgLoss /= period

  const rsi = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss)
  result.push(rsi)

  for (let i = period + 1; i < data.length; i++) {
    const change = data[i].close - data[i - 1].close
    const gain = change > 0 ? change : 0
    const loss = change < 0 ? Math.abs(change) : 0
    avgGain = (avgGain * (period - 1) + gain) / period
    avgLoss = (avgLoss * (period - 1) + loss) / period
    const r = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss)
    result.push(r)
  }

  return result
}

export function calculateKDJ(
  data: KLineData[],
  n: number = 9,
  m1: number = 3,
  m2: number = 3
): { k: number[]; d: number[]; j: number[] } {
  const k: number[] = []
  const d: number[] = []
  const j: number[] = []

  let prevK = 50
  let prevD = 50

  for (let i = 0; i < data.length; i++) {
    const start = Math.max(0, i - n + 1)
    let highest = -Infinity
    let lowest = Infinity
    for (let p = start; p <= i; p++) {
      if (data[p].high > highest) highest = data[p].high
      if (data[p].low < lowest) lowest = data[p].low
    }

    const diff = highest - lowest
    const rsv = diff === 0 ? 50 : ((data[i].close - lowest) / diff) * 100

    const curK = (2 / m1) * prevK + (1 / m1) * rsv
    const curD = (2 / m2) * prevD + (1 / m2) * curK
    const curJ = 3 * curK - 2 * curD

    k.push(curK)
    d.push(curD)
    j.push(curJ)

    prevK = curK
    prevD = curD
  }

  return { k, d, j }
}
