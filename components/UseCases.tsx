import React, { useState } from 'react';
import { Landmark, Factory, Building2, Stethoscope, ChevronRight } from 'lucide-react';
import { UseCase } from '../types';

const UseCases: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const cases: UseCase[] = [
    {
      industry: "Banking & Finance",
      icon: Landmark,
      description: "ทำเรื่องสินเชื่อและ KYC ให้เป็นอัตโนมัติอย่างปลอดภัย โดยข้อมูลไม่รั่วไหลออกจาก Vault ขององค์กร",
      items: ["Loan Application Processing", "KYC Document Verification", "Invoice & PO Matching", "Regulatory Compliance (BOT/SEC)"]
    },
    {
      industry: "Manufacturing",
      icon: Factory,
      description: "ลดความซับซ้อนของเอกสาร Supply Chain และใบรับรองคุณภาพสินค้าด้วย AI",
      items: ["Purchase Order Processing", "Delivery Note Management", "Quality Certificate (COA/COC)", "Vendor Portal Integration"]
    },
    {
      industry: "Government",
      icon: Building2,
      description: "Digital Transformation สำหรับภาครัฐ ที่เน้นเรื่อง Data Sovereignty และความปลอดภัยสูงสุด",
      items: ["Citizen Request Processing", "Paperless Office Initiatives", "Archival Digitization", "ระบบข้อมูลเชื่อมโยงระหว่างหน่วยงาน"]
    },
    {
      industry: "Healthcare",
      icon: Stethoscope,
      description: "แปลงเวชระเบียนผู้ป่วยเป็นดิจิทัล ภายใต้มาตรฐานความปลอดภัยข้อมูลทางการแพทย์",
      items: ["Prescription Processing", "Patient Record Digitization", "Insurance Claim Automation", "เชื่อมต่อ Hospital Information System (HIS)"]
    }
  ];

  return (
    <section id="use-cases" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Industry Solutions</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            AI Model ที่ได้รับการเทรนมาเฉพาะทาง เข้าใจคำศัพท์เฉพาะและประเภทเอกสารของอุตสาหกรรมคุณ
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Tabs */}
          <div className="lg:w-1/3 space-y-2">
            {cases.map((useCase, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`w-full flex items-center p-4 rounded-xl transition-all duration-200 text-left ${
                  activeTab === index 
                    ? 'bg-softnix-dark text-white shadow-lg shadow-softnix-dark/20' 
                    : 'bg-white text-slate-600 hover:bg-white/80'
                }`}
              >
                <div className={`p-2 rounded-lg mr-4 ${activeTab === index ? 'bg-white/10' : 'bg-slate-100 text-slate-500'}`}>
                  <useCase.icon size={20} />
                </div>
                <span className="font-semibold">{useCase.industry}</span>
                {activeTab === index && <ChevronRight className="ml-auto" size={16} />}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xl h-full flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-softnix-primary/10 rounded-xl text-softnix-primary">
                    {React.createElement(cases[activeTab].icon, { size: 32 })}
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{cases[activeTab].industry}</h3>
              </div>
              
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                {cases[activeTab].description}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {cases[activeTab].items.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <div className="mt-1 min-w-[16px]">
                        <div className="w-2 h-2 rounded-full bg-softnix-success" />
                    </div>
                    <span className="text-slate-700 font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;