import { useState } from 'react'
import { motion } from 'framer-motion'
import { mockMemberInfo } from '@/mock/data'
import { formatCurrency, formatNumber } from '@/utils/format'
import {
  Crown,
  Shield,
  FileText,
  Headphones,
  Star,
  Award,
  ChevronRight,
  Zap,
  Clock,
  Gift,
} from 'lucide-react'

const LEVELS = [
  { key: 'bronze', name: '青铜会员', icon: Shield, required: 0 },
  { key: 'silver', name: '白银会员', icon: Star, required: 50000 },
  { key: 'gold', name: '黄金会员', icon: Crown, required: 200000 },
  { key: 'platinum', name: '铂金会员', icon: Award, required: 500000 },
  { key: 'diamond', name: '钻石会员', icon: Zap, required: 1000000 },
] as const

const BENEFIT_ICONS: Record<string, React.ElementType> = {
  '免佣金交易': Gift,
  '专属投顾': Crown,
  'Level-2行情': Zap,
  '策略研报': FileText,
  'VIP客服': Headphones,
  '线下沙龙': Award,
}

const RECENT_ACTIVITIES = [
  { text: '使用免佣金权益 - 买入贵州茅台', date: '2024-01-15' },
  { text: '查看专属研报 - 新能源行业深度分析', date: '2024-01-12' },
  { text: '使用VIP客服 - 咨询账户问题', date: '2024-01-10' },
  { text: '使用免佣金权益 - 卖出招商银行', date: '2024-01-08' },
  { text: '查看专属研报 - 消费行业季报', date: '2024-01-05' },
]

function daysUntilExpiry(expiryDate: string): number {
  return Math.ceil((new Date(expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
}

export default function Membership() {
  const [activeTab] = useState(0)
  const info = mockMemberInfo
  const currentLevel = LEVELS.find((l) => l.key === info.level)!
  const nextLevel = LEVELS[LEVELS.findIndex((l) => l.key === info.level) + 1]
  const CurrentIcon = currentLevel.icon
  const requiredAmount = nextLevel
    ? Math.round((nextLevel.required - currentLevel.required) * (1 - info.levelProgress / 100))
    : 0
  const daysLeft = daysUntilExpiry(info.expiryDate)
  const showRenewal = daysLeft <= 30 && daysLeft > 0

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-light p-[1px]"
      >
        <div className="rounded-xl bg-brand-dark-card p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-gold/10 text-brand-gold">
              <CurrentIcon size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{currentLevel.name}</h2>
              <p className="text-brand-gray text-sm mt-1">
                本月交易额 {formatCurrency(info.monthlyTradeAmount)}
              </p>
            </div>
          </div>
          <div className="mb-2">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-brand-gray">等级进度</span>
              <span className="text-brand-gold font-medium">{info.levelProgress}%</span>
            </div>
            <div className="bg-brand-dark-border rounded-full h-3">
              <div
                className="bg-gradient-to-r from-brand-gold-dark to-brand-gold rounded-full h-3 transition-all duration-500"
                style={{ width: `${info.levelProgress}%` }}
              />
            </div>
          </div>
          {nextLevel && (
            <p className="text-brand-gray text-sm mt-2">
              距离下一等级还需交易额 ¥{formatNumber(requiredAmount, 0)}
            </p>
          )}
          <div className="flex items-center gap-1.5 mt-3 text-brand-gray text-sm">
            <Clock size={14} />
            <span>有效期至 {info.expiryDate}</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="text-sm font-medium text-brand-gray-light mb-3">等级体系</h3>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {LEVELS.map((level) => {
            const Icon = level.icon
            const isCurrent = level.key === info.level
            return (
              <div
                key={level.key}
                className={`card-dark flex-shrink-0 min-w-[140px] text-center ${
                  isCurrent ? 'border-brand-gold animate-glow' : 'border-brand-dark-border'
                }`}
              >
                <div className={`mx-auto mb-2 ${isCurrent ? 'text-brand-gold' : 'text-brand-gray'}`}>
                  <Icon size={28} />
                </div>
                <p className={`text-sm font-medium ${isCurrent ? 'text-brand-gold' : 'text-white'}`}>
                  {level.name}
                </p>
                <p className="text-xs text-brand-gray mt-1">
                  {level.required === 0 ? '注册即享' : `交易额 ¥${formatNumber(level.required, 0)}`}
                </p>
              </div>
            )
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-sm font-medium text-brand-gray-light mb-3">我的权益</h3>
        <div className="grid grid-cols-3 gap-4">
          {info.benefits.map((benefit, i) => {
            const BenefitIcon = BENEFIT_ICONS[benefit.name] || Star
            return (
              <motion.div
                key={benefit.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.06 }}
                className="card-dark"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand-gold/10 text-brand-gold">
                    <BenefitIcon size={16} />
                  </div>
                  <span className="text-sm font-medium text-white">{benefit.name}</span>
                </div>
                <p className="text-brand-gray text-sm mb-3">{benefit.description}</p>
                <div className="flex items-center justify-between">
                  {benefit.name === '免佣金交易' ? (
                    <span className="text-xs text-brand-gold">
                      {info.commissionFreeUsed}/{info.commissionFreeCount}
                    </span>
                  ) : !benefit.available ? (
                    <span className="text-xs text-brand-down">未解锁</span>
                  ) : benefit.used ? (
                    <span className="text-xs text-brand-gray">已使用</span>
                  ) : (
                    <span className="text-xs text-brand-up">可使用</span>
                  )}
                  {benefit.available && !benefit.used && (
                    <ChevronRight size={14} className="text-brand-gray" />
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {showRenewal && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="card-dark border-l-4 border-l-brand-gold"
        >
          <div className="flex items-center gap-2 mb-2">
            <Clock size={16} className="text-brand-gold" />
            <span className="font-medium text-white">续费提醒</span>
          </div>
          <p className="text-brand-gray text-sm mb-4">
            您的会员将于 {info.expiryDate} 到期，请及时续费以继续享受权益
          </p>
          <div className="flex gap-3">
            <button className="btn-gold text-sm">立即续费</button>
            <button className="btn-gold-outline text-sm">稍后提醒</button>
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-sm font-medium text-brand-gray-light mb-3">权益使用记录</h3>
        <div className="card-dark">
          {RECENT_ACTIVITIES.map((activity, i) => (
            <div
              key={i}
              className={`flex items-center justify-between py-3 ${
                i < RECENT_ACTIVITIES.length - 1 ? 'border-b border-brand-dark-border' : ''
              }`}
            >
              <span className="text-sm text-white">{activity.text}</span>
              <span className="text-xs text-brand-gray flex-shrink-0 ml-4">{activity.date}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
