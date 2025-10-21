import React from 'react';

const steps = [
  {
    name: '1. Kết nối',
    title: 'Hợp nhất dữ liệu từ 50+ nền tảng',
    description: 'Kết nối dễ dàng với Shopee, Tiktok, Meta, Google, Haravan, Sapo, và nhiều hơn nữa. Tất cả dữ liệu của bạn được tổng hợp về một nơi duy nhất.',
    image: 'https://i.imgur.com/gK9Z2l2.png',
    alt: 'Kết nối các nền tảng',
  },
  {
    name: '2. Chọn template',
    title: 'Sử dụng Dashboard mẫu có sẵn',
    description: 'Không cần phải xây dựng từ đầu. Chọn từ 10+ dashboard template đã được dựng sẵn, tối ưu cho các nhu cầu phân tích khác nhau.',
    image: 'https://i.imgur.com/kS5J1wM.png',
    alt: 'Chọn template dashboard',
  },
  {
    name: '3. Nhận báo cáo',
    title: 'Báo cáo tự động mỗi sáng',
    description: 'Dashboard và các chỉ số quan trọng được tự động gửi vào email hoặc nhóm chat Telegram/Zalo của bạn mỗi ngày. Nắm bắt tình hình ngay cả khi không mở máy tính.',
    image: 'https://i.imgur.com/XqJ9w8H.png',
    alt: 'Nhận báo cáo tự động',
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section className="bg-dark-navy py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-brand-primary tracking-wide uppercase">3 Bước Đơn Giản</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Làm Chủ Dữ Liệu Chỉ Trong Vài Phút
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Từ dữ liệu rời rạc đến insight hành động - quy trình tự động hóa của chúng tôi giúp bạn tiết kiệm thời gian và ra quyết định chính xác.
          </p>
        </div>

        <div className="mt-20 space-y-24">
          {steps.map((step, index) => (
            <div key={step.name} className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <div className={`order-2 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                <h3 className="text-2xl font-bold text-brand-light-blue">{step.name}</h3>
                <h4 className="mt-2 text-3xl font-bold text-white">{step.title}</h4>
                <p className="mt-4 text-gray-300">{step.description}</p>
              </div>
              <div className={`order-1 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                <div className="p-2 bg-gradient-to-br from-blue-900/50 to-dark-navy rounded-xl shadow-2xl shadow-black/50">
                  <img src={step.image} alt={step.alt} className="rounded-lg w-full h-auto" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;