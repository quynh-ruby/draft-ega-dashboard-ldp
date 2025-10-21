import React from 'react';

const About: React.FC = () => {
  return (
    <section className="bg-dark-navy py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-brand-primary/10 rounded-full blur-3xl"></div>
            <img 
              src="https://i.imgur.com/pP4X7yA.png" 
              alt="Võ Quốc Cường" 
              className="relative rounded-full w-80 h-80 object-cover border-4 border-dark-border shadow-2xl"
            />
          </div>
          <div>
            <h2 className="text-base font-semibold text-brand-primary tracking-wide uppercase">Giới thiệu</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Võ Quốc Cường
            </p>
            <p className="mt-2 text-xl font-medium text-gray-300">Founder, CEO @ EGANY</p>
            <p className="mt-4 text-lg text-gray-400">
              Với <strong className="text-white">15+ năm kinh nghiệm</strong> làm nghề phát triển phần mềm (ERP, Mobile App, Website & Automation), anh Cường và đội ngũ EGANY đã đồng hành cùng hàng ngàn doanh nghiệp trong hành trình chuyển đổi số và tối ưu vận hành.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;