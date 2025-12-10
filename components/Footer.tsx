import React from 'react';
import { Mail, Globe, Calendar } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-softnix-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex-shrink-0">
                  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <defs>
                      <linearGradient id="footer_grad1" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FBBF24" />
                        <stop offset="100%" stopColor="#F97316" />
                      </linearGradient>
                      <linearGradient id="footer_grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#10B981" />
                      </linearGradient>
                    </defs>
                    <path d="M20 50 C 20 25 45 10 80 15 C 65 20 45 35 40 50 Z" fill="url(#footer_grad1)" />
                    <path d="M20 55 C 20 85 45 100 80 90 C 65 85 45 70 40 55 Z" fill="url(#footer_grad2)" />
                  </svg>
              </div>
              <div className="flex flex-col justify-center -space-y-1">
                <span className="text-2xl font-bold tracking-tight leading-none text-white">
                  Softnix
                </span>
                <div className="flex items-baseline leading-none">
                  <span className="text-sm font-bold tracking-wide text-white">
                    Insight
                  </span>
                  <span className="text-sm font-bold tracking-wide text-[#F97316]">
                    OCR
                  </span>
                </div>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              Complete Private AI Stack for Enterprise Thailand. 
              เราช่วยองค์กรไทยใช้พลังของ AI ได้อย่างเต็มประสิทธิภาพ 
              โดยไม่ต้องกังวลเรื่องความเป็นส่วนตัว ความปลอดภัย หรือการควบคุมข้อมูล
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Platform</h4>
            <ul className="space-y-3 text-blue-200 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Data Foundation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Infrastructure</a></li>
              <li><a href="#" className="hover:text-white transition-colors">InsightOCR Agents</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security & Governance</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4 text-blue-200 text-sm">
              <li className="flex items-center gap-3">
                <Mail size={16} />
                <a href="mailto:enterprise@softnix.co.th" className="hover:text-white">enterprise@softnix.co.th</a>
              </li>
              <li className="flex items-center gap-3">
                <Globe size={16} />
                <a href="https://www.softnix.co.th" target="_blank" rel="noreferrer" className="hover:text-white">www.softnix.co.th</a>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">พร้อมยกระดับองค์กร?</h4>
            <a 
              href="#" 
              className="block w-full text-center bg-softnix-primary hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-lg transition-all mb-4 flex items-center justify-center gap-2"
            >
              <Calendar size={18} />
              นัดหมาย Demo
            </a>
            <p className="text-xs text-blue-300 text-center">
              พิสูจน์ระบบด้วยเอกสารจริงของคุณ
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-blue-900 text-center text-blue-400 text-xs">
          <p>&copy; {new Date().getFullYear()} Softnix Technology Co., Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;