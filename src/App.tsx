/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Scan, 
  Activity, 
  Layers, 
  Cpu, 
  CircuitBoard, 
  ShieldCheck, 
  Car, 
  Settings, 
  Cctv, 
  Mail, 
  Briefcase,
  ChevronRight,
  Download,
  Terminal
} from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 selection:bg-cyan-500/30 font-sans relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern [mask-image:linear-gradient(to_bottom,white,transparent)] pointer-events-none opacity-20" />
      
      {/* Glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

      <nav className="relative z-10 border-b border-white/5 bg-slate-950/50 backdrop-blur-md print:hidden">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold tracking-wider">
            <Terminal className="w-5 h-5 text-cyan-400" />
            <span>Claude</span>
          </div>
          <a 
            href="mailto:bossworkshop0857@gmail.com"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Contact
          </a>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        
        {/* Hero & Business Card Section */}
        <section className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 mb-32">
          
          {/* Left: Intro */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Available for Freelance Projects
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              Hi, 我是 Claude <br />
              <span className="text-3xl lg:text-4xl text-slate-300 block mt-4 mb-2">AI 產品經理</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 text-4xl lg:text-5xl">
                系統架構與整合專家
              </span>
            </h1>
            
            <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
              專注於將先進的 AI 視覺演算法轉化為穩定可靠的工業級解決方案。從軟硬體整合到微電腦電路設計，提供端到端的技術顧問與開發服務。
            </p>
          </motion.div>

          {/* Right: Digital Business Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 perspective-1000"
          >
            <div className="relative w-full max-w-md mx-auto aspect-[1.58] rounded-2xl p-8 overflow-hidden group border border-white/10 shadow-2xl shadow-cyan-900/20 bg-gradient-to-br from-slate-900 to-slate-950">
              {/* Card Background Effects */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-cyan-500/20 blur-[80px] rounded-full group-hover:bg-cyan-400/30 transition-colors duration-500"></div>
              
              <div className="relative h-full flex flex-col justify-between">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-3xl font-bold text-white tracking-wider">Claude</h2>
                    <p className="text-slate-400 font-mono text-sm mt-1">AI Product Manager</p>
                  </div>
                  <Cpu className="w-8 h-8 text-slate-600" />
                </div>

                {/* Body */}
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 font-mono tracking-widest">核心專長</p>
                  <p className="text-sm text-slate-300">電腦視覺 • 軟硬體整合 • 電路設計</p>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-end border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Mail className="w-4 h-4 text-cyan-500" />
                    <span className="font-mono">bossworkshop0857@gmail.com</span>
                  </div>
                  {/* Faux QR Code / Chip */}
                  <div className="w-8 h-8 rounded bg-gradient-to-br from-yellow-600/20 to-yellow-400/10 border border-yellow-500/30 flex items-center justify-center">
                    <CircuitBoard className="w-5 h-5 text-yellow-500/50" />
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center mt-6 print:hidden">
              <button 
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-cyan-400 transition-colors"
              >
                <Download className="w-4 h-4" />
                儲存網頁為 PDF
              </button>
            </div>
          </motion.div>
        </section>

        {/* Services Section */}
        <section className="mb-32">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">核心業務領域</h2>
            <div className="w-20 h-1 bg-cyan-500 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Scan, title: '物件偵測', desc: '基於深度學習的高精度物件識別與追蹤，適用於工業檢測與安防。' },
              { icon: Activity, title: '人體姿勢分析', desc: '即時骨架提取與動作行為分析，應用於工安防護與人機互動。' },
              { icon: Layers, title: '影像處理', desc: '傳統與 AI 結合的影像增強、去噪與特徵提取技術。' },
              { icon: ServerCog, title: '軟硬體整合系統', desc: '從邊緣運算設備到雲端後台的完整系統架構設計與串接。' },
              { icon: CircuitBoard, title: '微電腦電路設計', desc: '客製化 IoT 感測節點與控制電路板設計開發。' },
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-cyan-500/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience / TSMC Projects */}
        <section id="portfolio" className="mb-32">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">指標性專案實績</h2>
            <p className="text-slate-400">曾為科學園區晶圓廠設計並導入多項關鍵系統</p>
            <div className="w-20 h-1 bg-cyan-500 rounded-full mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { 
                icon: ShieldCheck, 
                title: '管制區防護裝備辨識系統', 
                tags: ['物件偵測', '邊緣運算', '工安防護'],
                desc: '利用 AI 視覺技術，即時檢測進入管制區人員是否依規定穿戴無塵衣、護目鏡、安全帽等防護裝備，確保廠區工安合規。'
              },
              { 
                icon: Car, 
                title: '停車管理系統', 
                tags: ['車牌辨識', '軟硬體整合', '自動化'],
                desc: '整合車牌辨識(LPR)與閘門控制硬體，實現車輛進出自動化放行與車位引導，提升廠區物流與員工停車效率。'
              },
              { 
                icon: Settings, 
                title: '設備管理系統', 
                tags: ['IoT', '狀態監控', '微電腦設計'],
                desc: '透過客製化感測電路與物聯網架構，即時收集機台運作數據，進行預測性維護與異常警報。'
              },
              { 
                icon: Cctv, 
                title: '園區外圍警戒系統', 
                tags: ['人體姿勢分析', '影像處理', '安防'],
                desc: '建置智慧電子圍籬，透過人體姿態與行為分析，精準過濾小動物或樹葉干擾，即時通報異常入侵事件。'
              }
            ].map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                    <project.icon className="w-7 h-7 text-slate-300" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 text-xs font-mono rounded bg-slate-800 text-cyan-400 border border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {project.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA / Footer */}
        <section className="text-center bg-slate-900 rounded-3xl p-12 border border-slate-800 relative overflow-hidden print:hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)]" />
          <div className="relative z-10">
            <Briefcase className="w-12 h-12 text-cyan-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">準備好啟動您的下一個專案了嗎？</h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              無論是概念驗證 (PoC) 還是企業級系統導入，我都能提供專業的 AI 視覺與系統整合解決方案。
            </p>
            <a 
              href="mailto:bossworkshop0857@gmail.com"
              className="inline-flex items-center gap-2 bg-white text-slate-950 font-bold px-8 py-4 rounded-full hover:bg-cyan-50 transition-colors"
            >
              <Mail className="w-5 h-5" />
              bossworkshop0857@gmail.com
            </a>
          </div>
        </section>

      </main>

      <footer className="border-t border-white/5 py-8 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Claude. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Custom icon for ServerCog since it might not be in the older lucide-react version
function ServerCog(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="8" x="2" y="2" rx="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
      <path d="m17 17-1.4-1.4" />
      <path d="m19.8 19.8-1.4-1.4" />
      <path d="M22 17h-2" />
      <path d="M18 16v-2" />
      <path d="m17 21-1.4-1.4" />
      <path d="M18 22v-2" />
      <path d="m22 21-1.4-1.4" />
    </svg>
  );
}
