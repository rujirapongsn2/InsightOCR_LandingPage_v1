import React from 'react';
import { Settings, UploadCloud, Cpu, FileCheck, Share2 } from 'lucide-react';

const Process: React.FC = () => {
  const steps = [
    { icon: Settings, title: "1. กำหนด Schema", desc: "ตั้งค่า Fields และกฎ Validation" },
    { icon: UploadCloud, title: "2. อัปโหลด", desc: "รองรับไฟล์ PDF และรูปภาพ" },
    { icon: Cpu, title: "3. ประมวลผล AI", desc: "สกัดข้อมูลด้วย OCR + LLM" },
    { icon: FileCheck, title: "4. ตรวจสอบ", desc: "Human-in-the-loop verify" },
    { icon: Share2, title: "5. เชื่อมต่อระบบ", desc: "ส่งออกผ่าน Webhook/API" },
  ];

  return (
    <section id="process" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <span className="text-softnix-success font-bold tracking-wider uppercase text-xs mb-2 block">Simple Workflow</span>
            <h2 className="text-3xl font-bold text-slate-900">การทำงานของ InsightOCR</h2>
        </div>

        <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0"></div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
                {steps.map((step, idx) => (
                    <div key={idx} className="flex flex-col items-center text-center group">
                        <div className="w-16 h-16 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center text-slate-400 mb-4 group-hover:border-softnix-primary group-hover:text-softnix-primary transition-all duration-300 shadow-sm group-hover:shadow-md">
                            <step.icon size={28} />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1 text-lg">{step.title}</h3>
                        <p className="text-sm text-slate-500">{step.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Process;