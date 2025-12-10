import React from 'react';
import { Lock, Database, Bot, FileText, CheckCircle, Activity } from 'lucide-react';
import { FeatureItem } from '../types';

const Features: React.FC = () => {
  const features: FeatureItem[] = [
    {
      title: "Data Platform",
      description: "รากฐานข้อมูลแข็งแกร่งด้วย Lakehouse Architecture ข้อมูลสะอาดคือหัวใจของ AI ที่ดี",
      icon: Database,
      color: "text-softnix-dark" // #1E3A8A
    },
    {
      title: "AI Infrastructure",
      description: "โครงสร้างพื้นฐาน GenAI และ LLMOps ที่ปลอดภัย ตรวจสอบได้ทุกขั้นตอน",
      icon: Activity,
      color: "text-softnix-primary" // #066ACF
    },
    {
      title: "AI-Ready Agents",
      description: "โซลูชัน AI สำเร็จรูป พร้อมใช้งานทันทีสำหรับฟังก์ชันธุรกิจต่างๆ (HR, Docs, CS)",
      icon: Bot,
      color: "text-softnix-accent" // #8B5CF6
    },
    {
      title: "Private & Secure",
      description: "ควบคุมข้อมูล 100% ข้อมูลสำคัญ Sensitive Data จะไม่รั่วไหลออกนอกองค์กร",
      icon: Lock,
      color: "text-softnix-warning" // #FF914D
    },
    {
      title: "Workflow Automation",
      description: "ขับเคลื่อนด้วย DFlow engine ให้ AI ช่วยตัดสินใจและจัดการ Business Logic โดยอัตโนมัติ",
      icon: FileText,
      color: "text-softnix-success" // #10B981
    },
    {
      title: "Domain Specific",
      description: "Custom Fine-tuned LLM ที่เข้าใจบริบทอุตสาหกรรม ภาษา กฎหมาย และวัฒนธรรมไทย",
      icon: CheckCircle,
      color: "text-softnix-danger" // #EF4444
    }
  ];

  return (
    <section id="platform" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-softnix-primary font-bold tracking-wide uppercase text-sm mb-3">
            Why Softnix?
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Complete Private AI Infrastructure
          </h3>
          <p className="text-lg text-slate-600">
            เราแก้ปัญหา "Black Box" ของ Cloud AI ด้วย Softnix InsightOCR แพลตฟอร์มที่โปร่งใส 
            ปลอดภัย และตรวจสอบได้ ตั้งแต่ชั้นข้อมูล (Data) ไปจนถึงระดับ Autonomous Agent
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-softnix-primary/30 hover:shadow-xl hover:shadow-softnix-primary/5 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6 ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon size={28} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;