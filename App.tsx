import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Comparison from './components/Comparison';
import UseCases from './components/UseCases';
import Process from './components/Process';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-softnix-primary/20 selection:text-softnix-dark">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Process />
        <Comparison />
        <UseCases />
        <section className="py-24 bg-softnix-dark relative overflow-hidden">
             {/* CTA Section */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">พร้อมสร้างความมั่นคงให้ AI ของคุณหรือยัง?</h2>
                <p className="text-xl text-blue-200 mb-10">
                    เข้าร่วมกับองค์กรชั้นนำในไทยที่เลือกควบคุมข้อมูลด้วย Softnix InsightOCR 
                    ไร้กังวลเรื่องข้อมูลรั่วไหล ต้นทุนคงที่ และเห็นผลลัพธ์จริง
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a href="mailto:enterprise@softnix.co.th" className="px-8 py-4 bg-softnix-success hover:bg-emerald-600 text-white font-bold rounded-lg transition-all shadow-lg hover:shadow-softnix-success/50 text-lg">
                        ขอใบเสนอราคา
                    </a>
                    <a href="#comparison" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 font-bold rounded-lg transition-all text-lg">
                        ดูตัวเลข ROI
                    </a>
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;