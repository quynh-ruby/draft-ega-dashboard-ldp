import React from 'react';
import { TrendUpIcon } from './icons/TrendUpIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import { GiftIcon } from './icons/GiftIcon';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-dark-navy text-white overflow-hidden">
       <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -top-20 -left-40 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl animate-float opacity-50"></div>
        <div className="absolute -bottom-20 -right-40 w-96 h-96 bg-brand-light-blue/10 rounded-full blur-3xl animate-float animation-delay-3000 opacity-50"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-48 z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center bg-blue-900/50 rounded-full p-1 pr-3 mb-6 border border-blue-500/30">
              <span className="bg-white/10 rounded-full p-1.5 mr-2">
                <TrendUpIcon className="w-4 h-4" />
              </span>
              <span className="text-sm font-medium">Tiết kiệm 60+ giờ mỗi tháng</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">
              Giải Phóng 60+ Giờ Mỗi Tháng: <span className="text-brand-light-blue">Chấm Dứt Báo Cáo Excel Rối Rắm</span>
            </h1>

            <p className="mt-6 text-lg text-gray-300">
              Với EGA Dashboard – Tự Động Cảnh Báo Lỗ Lãi Tức Thì! Không còn mất hàng giờ đồng hồ mỗi sáng để trả lời câu hỏi của sếp.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#offer"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-dark-navy bg-brand-light-blue hover:bg-opacity-90 transition shadow-lg shadow-brand-light-blue/40 hover:shadow-xl hover:shadow-brand-light-blue/30"
              >
                Đặt Lịch Tư Vấn 1-1 <ArrowRightIcon className="ml-2 w-5 h-5" />
              </a>
              <a
                href="#downsell"
                className="inline-flex items-center justify-center px-6 py-3 border border-white/20 text-base font-medium rounded-md text-white bg-white/10 hover:bg-white/20 transition"
              >
                <GiftIcon className="w-5 h-5 mr-2" />
                Nhận Quà Tặng Miễn Phí
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 text-center">
              <div>
                <p className="text-3xl font-bold">10,000+</p>
                <p className="text-sm text-gray-400 mt-1">Doanh nghiệp tin dùng</p>
              </div>
              <div>
                <p className="text-3xl font-bold">50+</p>
                <p className="text-sm text-gray-400 mt-1">Nền tảng kết nối</p>
              </div>
              <div>
                <p className="text-3xl font-bold">120h</p>
                <p className="text-sm text-gray-400 mt-1">Tiết kiệm mỗi tháng</p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="relative hidden md:block">
            <div className="bg-gradient-to-br from-blue-900/50 to-dark-navy p-2 rounded-xl shadow-2xl shadow-black/50">
              <img 
                src="https://i.imgur.com/8i2Dnbj.png"
                alt="EGA Dashboard" 
                className="rounded-lg"
              />
            </div>
            <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-sm text-gray-800 rounded-lg shadow-xl p-4 w-64 animate-pulse-slow border border-white/20">
                <p className="text-sm text-gray-500">ROAS Trung bình</p>
                <div className="flex items-center mt-1">
                    <p className="text-3xl font-bold mr-4">328%</p>
                    <div className="flex items-center bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-1.5"></div>
                        INCREASE BUDGET
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Curved bottom */}
      <div className="absolute bottom-0 left-0 w-full" style={{lineHeight: 0}}>
        <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M1440,100H0V0c0,0,240,90,720,90s720-90,720-90V100z" fill="#0A192F"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;