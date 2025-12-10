import React from 'react';
import { Check, X } from 'lucide-react';
import { ComparisonPoint } from '../types';

const Comparison: React.FC = () => {
  const points: ComparisonPoint[] = [
    { feature: "Data Privacy", cloud: "ข้อมูลต้องส่งออกไปภายนอก", softnix: "ประมวลผลภายในองค์กร 100%" },
    { feature: "Compliance (PDPA/ISO)", cloud: "ตรวจสอบ (Audit) ได้ยาก", softnix: "ควบคุมได้สมบูรณ์ พร้อม Audit Trail" },
    { feature: "Cost Structure", cloud: "คาดการณ์ยาก (จ่ายราย Request)", softnix: "คาดการณ์ได้ (Fixed Cost)" },
    { feature: "Integration", cloud: "จำกัดแค่ API", softnix: "ยืดหยุ่น (Webhook + API + Custom)" },
    { feature: "Latency", cloud: "ขึ้นกับความเร็วอินเทอร์เน็ต", softnix: "รวดเร็วในวง LAN (Real-time)" },
    { feature: "Vendor Lock-in", cloud: "สูง", softnix: "ไม่มี (Open Architecture)" },
  ];

  return (
    <section id="comparison" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-softnix-primary rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 -left-24 w-72 h-72 bg-softnix-accent rounded-full blur-3xl"></div>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Cloud AI vs. Private AI</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            ทำไมองค์กรชั้นนำในไทยถึงเลือก Softnix InsightOCR มากกว่า Public Cloud ทั่วไป
          </p>
        </div>

        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl backdrop-blur-sm">
          <div className="grid grid-cols-12 bg-slate-800/80 p-6 border-b border-slate-700 text-sm font-bold tracking-wider uppercase">
            <div className="col-span-4 text-slate-400">Feature</div>
            <div className="col-span-4 text-center text-red-400">Public Cloud AI</div>
            <div className="col-span-4 text-center text-softnix-success">Softnix InsightOCR</div>
          </div>
          
          <div className="divide-y divide-slate-700/50">
            {points.map((point, idx) => (
              <div key={idx} className="grid grid-cols-12 p-6 items-center hover:bg-white/5 transition-colors">
                <div className="col-span-4 font-medium text-slate-200">{point.feature}</div>
                
                <div className="col-span-4 flex items-center justify-start md:justify-center gap-3 text-slate-400">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                    <X size={14} />
                  </div>
                  <span className="text-sm">{point.cloud}</span>
                </div>
                
                <div className="col-span-4 flex items-center justify-start md:justify-center gap-3 text-white">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                    <Check size={14} />
                  </div>
                  <span className="text-sm font-semibold">{point.softnix}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;