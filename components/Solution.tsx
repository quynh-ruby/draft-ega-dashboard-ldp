import React from 'react';

const Solution: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-dark-navy">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Đây là cách EGA Dashboard giải quyết vấn đề của bạn</h2>
          <p className="mt-4 text-lg text-gray-300">Trực quan hóa dữ liệu tinh gọn, tự động cảnh báo, hợp nhất báo cáo từ 50+ platforms.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="flex-shrink-0 h-12 w-12 rounded-full bg-brand-primary/10 flex items-center justify-center border border-brand-primary/30">
                <svg className="h-6 w-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-bold text-white">Tốc độ ra quyết định</h3>
                <p className="mt-1 text-gray-300">Trong <span className="text-brand-secondary font-semibold">5 giây</span>, biết ngay QC có lời không. ROAS 330%? <span className="text-green-400">SCALE NGAY</span>. ROAS 67%? <span className="text-red-500">TẮT NGAY</span>.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 h-12 w-12 rounded-full bg-brand-primary/10 flex items-center justify-center border border-brand-primary/30">
                 <svg className="h-6 w-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-bold text-white">Giảm chi phí vận hành</h3>
                <p className="mt-1 text-gray-300">Tiết kiệm <span className="text-brand-secondary font-semibold">~120 giờ/tháng</span> chi phí nhân sự và loại bỏ sai sót do làm báo cáo thủ công.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 h-12 w-12 rounded-full bg-brand-primary/10 flex items-center justify-center border border-brand-primary/30">
                <svg className="h-6 w-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V3m0 18v-3" /></svg>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-bold text-white">Hành động tiếp theo rõ ràng</h3>
                <p className="mt-1 text-gray-300">Dashboard "chỉ ra" hành động cần làm: Tăng giá trị đơn hàng do <span className="text-yellow-500">CAC > AOV</span>, hoặc chạy retention do <span className="text-yellow-500">khách hàng trung thành giảm 12%</span>.</p>
              </div>
            </div>
          </div>
          <div className="bg-dark-card p-2 rounded-lg border border-dark-border shadow-xl shadow-black/20">
              <img src="https://i.imgur.com/7b7F5cE.png" alt="EGA Dashboard before and after" className="rounded-md"/>
              <p className="text-center text-xs text-gray-400 pt-2">Từ rối rắm đến thống nhất</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;