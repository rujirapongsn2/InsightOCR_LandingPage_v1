import React from 'react';
import { ArrowRight, Shield, Zap, FileSearch, Code, ScanLine, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-softnix-dark/5 skew-x-12 translate-x-20 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-softnix-primary/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="text-left space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-softnix-dark border border-blue-200">
              <span className="animate-pulse w-2 h-2 bg-softnix-success rounded-full mr-2"></span>
              <span className="text-sm font-semibold tracking-wide uppercase">Complete Private AI Stack</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              From Data to <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-softnix-dark to-softnix-primary">
                Autonomous AI
              </span>
            </h1>
            
            <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
              <strong>Softnix InsightOCR:</strong> แพลตฟอร์ม Intelligent Document Processing สำหรับองค์กร 
              บน <strong>100% Private AI Stack</strong> ให้คุณควบคุมข้อมูลได้เบ็ดเสร็จ 
              ปลอดภัยสูงสุด และเชื่อมต่อกับระบบธุรกิจไทยได้อย่างไร้รอยต่อ
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-softnix-dark rounded-lg hover:bg-softnix-primary shadow-lg hover:shadow-softnix-primary/30">
                เริ่มต้นใช้งาน
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a href="#solutions" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-softnix-dark transition-all duration-200 bg-white border border-softnix-dark/20 rounded-lg hover:bg-slate-50 hover:border-softnix-dark">
                ดูโซลูชัน
              </a>
            </div>

            <div className="pt-8 flex items-center gap-6 text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-softnix-success" />
                <span>Enterprise Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-softnix-warning" />
                <span>GenAI Powered</span>
              </div>
            </div>
          </div>

          {/* Visual Content (Futuristic OCR Process) */}
          <div className="relative lg:ml-auto w-full max-w-xl perspective-[2000px] group">
            
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-softnix-primary/30 via-softnix-accent/20 to-transparent blur-3xl opacity-60 pointer-events-none group-hover:opacity-80 transition-opacity duration-700"></div>

            {/* 3D Container */}
            <div className="relative transform transition-transform duration-700 md:rotate-y-[-12deg] md:rotate-x-[6deg] md:group-hover:rotate-0 md:group-hover:scale-105 preserve-3d">
                
                {/* Main UI Frame */}
                <div className="relative rounded-xl bg-slate-900/90 backdrop-blur-md p-1 shadow-2xl border border-slate-700/50">
                   
                   {/* Window Header */}
                   <div className="h-8 bg-slate-800/80 border-b border-slate-700 flex items-center px-4 justify-between rounded-t-lg">
                      <div className="flex gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 flex items-center gap-2">
                        <ScanLine size={12} className="text-softnix-primary animate-pulse" />
                        OCR_PIPELINE_V3.RUNNING
                      </div>
                   </div>

                   {/* Content Area - Split View */}
                   <div className="grid grid-cols-2 h-64 sm:h-80 bg-slate-900 rounded-b-lg overflow-hidden">
                      
                      {/* Left: Document View */}
                      <div className="relative border-r border-slate-700 bg-slate-800/50 overflow-hidden group/doc">
                          <img 
                            src="https://images.unsplash.com/photo-1628102491629-778571d893a3?q=80&w=1000&auto=format&fit=crop" 
                            alt="Scanning Document" 
                            className="w-full h-full object-cover opacity-60 mix-blend-overlay grayscale contrast-125"
                          />
                          
                          {/* Animated Scan Line */}
                          <div className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-softnix-primary to-transparent shadow-[0_0_20px_rgba(6,106,207,1)] animate-scan z-10"></div>
                          
                          {/* Overlay Grid */}
                          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

                          {/* Recognized Bounding Boxes */}
                          <div className="absolute top-[20%] left-[10%] w-[40%] h-[8%] border border-softnix-success/70 bg-softnix-success/10 rounded-sm animate-pulse">
                              <div className="absolute -top-4 left-0 text-[8px] bg-softnix-success text-slate-900 px-1 font-bold">INVOICE_ID</div>
                          </div>
                           <div className="absolute top-[35%] left-[10%] w-[30%] h-[6%] border border-softnix-accent/70 bg-softnix-accent/10 rounded-sm animate-pulse delay-75"></div>
                           <div className="absolute bottom-[20%] right-[10%] w-[30%] h-[10%] border border-softnix-warning/70 bg-softnix-warning/10 rounded-sm animate-pulse delay-150">
                               <div className="absolute -top-4 right-0 text-[8px] bg-softnix-warning text-slate-900 px-1 font-bold">TOTAL_AMT</div>
                           </div>
                      </div>

                      {/* Right: Code/JSON Output */}
                      <div className="bg-[#0f172a] p-4 font-mono text-[10px] sm:text-xs overflow-hidden relative">
                          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>
                          
                          <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
                             <span className="text-slate-500">Output.json</span>
                             <span className="text-softnix-success flex items-center gap-1 text-[9px] border border-softnix-success/30 px-2 py-0.5 rounded-full bg-softnix-success/10">
                               <div className="w-1.5 h-1.5 rounded-full bg-softnix-success animate-pulse"></div>
                               CONFIDENCE 98.5%
                             </span>
                          </div>

                          <div className="space-y-2 text-slate-300">
                              <div className="flex">
                                <span className="text-purple-400 mr-2">"doc_type"</span>: 
                                <span className="text-green-400 ml-2">"invoice"</span>,
                              </div>
                              <div className="flex">
                                <span className="text-purple-400 mr-2">"vendor"</span>: 
                                <span className="text-yellow-200 ml-2">"Softnix Tech"</span>,
                              </div>
                              <div className="flex">
                                <span className="text-purple-400 mr-2">"date"</span>: 
                                <span className="text-blue-300 ml-2">"2024-12-05"</span>,
                              </div>
                              <div className="flex flex-col">
                                <span className="text-purple-400">"line_items"</span>: [
                                  <div className="pl-4 text-slate-500">{"{"} "desc": "Server Grade A", "qty": 2 {"}"},</div>
                                  <div className="pl-4 text-slate-500">{"{"} "desc": "Setup Fee", "qty": 1 {"}"}</div>
                                ]
                              </div>
                              
                              <div className="mt-4 p-2 bg-slate-800/50 rounded border border-slate-700/50 animate-pulse-slow">
                                <div className="text-slate-500 text-[9px] uppercase mb-1">Total Amount</div>
                                <div className="text-lg font-bold text-white tracking-wider">฿ 150,000.00</div>
                              </div>
                          </div>
                      </div>
                   </div>
                </div>

                {/* Floating Badge 1 (Processing) */}
                <div className="absolute -right-6 top-10 transform translate-z-20 md:translate-x-10 transition-transform duration-700 delay-100">
                    <div className="bg-white/95 backdrop-blur-md p-3 pr-5 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] border border-slate-100 flex items-center gap-3">
                        <div className="bg-softnix-primary/10 p-2 rounded-lg text-softnix-primary animate-spin-slow">
                            <FileSearch size={20} />
                        </div>
                        <div>
                            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Status</div>
                            <div className="font-bold text-slate-800 text-sm">Extracting...</div>
                        </div>
                    </div>
                </div>

                {/* Floating Badge 2 (Accuracy) */}
                <div className="absolute -left-2 bottom-12 transform translate-z-30 md:-translate-x-5 transition-transform duration-700 delay-200">
                    <div className="bg-white/95 backdrop-blur-md p-3 pr-5 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] border border-slate-100 flex items-center gap-3">
                        <div className="bg-softnix-success/10 p-2 rounded-lg text-softnix-success">
                            <CheckCircle2 size={20} />
                        </div>
                        <div>
                            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Accuracy</div>
                            <div className="font-bold text-slate-800 text-sm">High Precision</div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;