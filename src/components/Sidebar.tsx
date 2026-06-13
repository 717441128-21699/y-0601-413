import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  TrendingUp,
  CandlestickChart,
  FlaskConical,
  Crown,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAppStore } from '@/store';

const navItems = [
  { to: '/', label: '投资组合', icon: LayoutDashboard },
  { to: '/market', label: '行情资讯', icon: TrendingUp },
  { to: '/analysis/600519', label: '技术分析', icon: CandlestickChart },
  { to: '/simulation', label: '模拟交易', icon: FlaskConical },
  { to: '/membership', label: '会员中心', icon: Crown },
  { to: '/admin', label: '管理看板', icon: ShieldCheck },
];

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useAppStore();

  return (
    <aside
      className={`${
        sidebarCollapsed ? 'w-16' : 'w-60'
      } h-screen bg-brand-dark-card border-r border-brand-dark-border flex flex-col transition-all duration-300`}
    >
      <div className="flex items-center justify-center h-16 border-b border-brand-dark-border shrink-0">
        <span className="text-[#f0b90b] font-serif text-xl font-bold">
          {sidebarCollapsed ? 'IP' : 'InvestPro'}
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'bg-[#f0b90b]/15 text-[#f0b90b]'
                  : 'text-gray-400 hover:bg-[#f0b90b]/10 hover:text-[#f0b90b]'
              }`
            }
          >
            <Icon className="w-5 h-5 shrink-0" />
            {!sidebarCollapsed && <span className="text-sm">{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-brand-dark-border p-2 shrink-0">
        <button
          onClick={toggleSidebar}
          className="flex items-center justify-center w-full py-2 rounded-lg text-gray-400 hover:text-[#f0b90b] hover:bg-[#f0b90b]/10 transition-colors duration-200"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>
    </aside>
  );
}
