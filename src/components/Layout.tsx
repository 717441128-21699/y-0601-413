import { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, FileDown } from 'lucide-react';
import Sidebar from './Sidebar';
import { useAppStore } from '@/store';

export default function Layout({ children }: { children: ReactNode }) {
  const { sidebarCollapsed, showRebalanceDrawer, showReportModal, toggleRebalanceDrawer, toggleReportModal } = useAppStore();

  return (
    <div className="flex min-h-screen bg-brand-dark">
      <Sidebar />

      <main
        className="flex-1 transition-all duration-300 p-6"
        style={{ marginLeft: sidebarCollapsed ? '4rem' : '15rem' }}
      >
        {children}
      </main>

      <AnimatePresence>
        {showRebalanceDrawer && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 w-96 h-full bg-brand-dark-card border-l border-[#f0b90b]/30 z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-brand-dark-border">
              <h2 className="text-[#f0b90b] text-lg font-semibold">智能调仓建议</h2>
              <button
                onClick={() => toggleRebalanceDrawer()}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <p className="text-gray-400 text-sm leading-relaxed">
                基于您的风险测评结果与股债平衡模型...
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showReportModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center"
            onClick={() => toggleReportModal()}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-brand-dark-card border border-brand-dark-border rounded-xl max-w-2xl w-full mx-4 p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[#f0b90b] text-xl font-semibold">月度投资报告</h2>
                <button
                  onClick={() => toggleReportModal()}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="text-gray-400 text-sm mb-6">
                <p>您的月度投资报告已生成，请查阅。</p>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => toggleReportModal()}
                  className="px-4 py-2 rounded-lg text-gray-400 hover:text-white border border-brand-dark-border hover:border-gray-500 transition-colors text-sm"
                >
                  关闭
                </button>
                <button className="px-4 py-2 rounded-lg bg-[#f0b90b] text-brand-dark font-medium hover:bg-[#d4a50a] transition-colors text-sm flex items-center gap-2">
                  <FileDown className="w-4 h-4" />
                  导出PDF
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
