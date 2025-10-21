import React from 'react';
import { CheckIcon } from './icons/CheckIcon';

const Offer: React.FC = () => {

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Chức năng thanh toán đang được phát triển. Cảm ơn bạn đã quan tâm!");
  };

  return (
    <section id="offer" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-dark-navy overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-brand-secondary/10 rounded-full blur-3xl"></div>
      </div>
      <div className="relative max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Đề Xuất "Ngu Ngốc Mới Nói Không"</h2>
          <p className="mt-4 text-lg text-gray-300">Đây không phải là một chi phí, mà là một khoản đầu tư có cam kết với giá trị nhận lại gấp nhiều lần.</p>
          <ul className="mt-8 space-y-4">
            <li className="flex items-start">
              <CheckIcon className="flex-shrink-0 h-6 w-6 text-brand-secondary mt-1" />
              <span className="ml-3 text-gray-300"><strong className="text-white">Gói Tư vấn 1-1 chuyên sâu 45 phút</strong> về lộ trình triển khai EGA Dashboard.</span>
            </li>
            <li className="flex items-start">
              <CheckIcon className="flex-shrink-0 h-6 w-6 text-brand-secondary mt-1" />
              <span className="ml-3 text-gray-300"><strong className="text-white">Tư vấn bởi Founder/CEO EGANY</strong> - Võ Quốc Cường (15+ năm kinh nghiệm).</span>
            </li>
            <li className="flex items-start">
              <CheckIcon className="flex-shrink-0 h-6 w-6 text-brand-secondary mt-1" />
              <span className="ml-3 text-gray-300"><strong className="text-green-400">Bonus 1 (Rollover):</strong> <strong className="text-white">Hoàn trả 100% phí cam kết 900k</strong> dưới dạng voucher giảm giá khi ký hợp đồng triển khai.</span>
            </li>
            <li className="flex items-start">
              <CheckIcon className="flex-shrink-0 h-6 w-6 text-brand-secondary mt-1" />
              <span className="ml-3 text-gray-300"><strong className="text-green-400">Bonus 2 (Khẩn cấp):</strong> <strong className="text-white">Giảm thêm 10,000,000đ</strong> phí triển khai nếu chốt hợp đồng trong <strong className="text-white">48 giờ</strong> sau buổi meeting.</span>
            </li>
          </ul>
        </div>
        <div className="order-1 md:order-2 bg-dark-card/80 backdrop-blur-sm border border-brand-primary rounded-xl p-8 shadow-2xl shadow-brand-primary/20">
          <form onSubmit={handlePayment}>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-300">Giá trị thực: <s className="text-red-500">2,900,000đ</s></h3>
              <p className="text-5xl font-extrabold text-white my-2">900,000<span className="text-3xl text-gray-400">đ</span></p>
              <p className="text-brand-secondary font-semibold">Phí Cam Kết (Hoàn Lại 100%)</p>
            </div>
            <div className="mt-8 space-y-4">
              <div>
                <label htmlFor="name" className="sr-only">Họ và tên</label>
                <input type="text" name="name" id="name" required className="w-full bg-dark-navy border border-dark-border rounded-md px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-brand-primary" placeholder="Họ và tên"/>
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input type="email" name="email" id="email" required className="w-full bg-dark-navy border border-dark-border rounded-md px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-brand-primary" placeholder="Email"/>
              </div>
              <div>
                <label htmlFor="phone" className="sr-only">Số điện thoại</label>
                <input type="tel" name="phone" id="phone" required className="w-full bg-dark-navy border border-dark-border rounded-md px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-brand-primary" placeholder="Số điện thoại"/>
              </div>
            </div>
            <div className="mt-8 text-center bg-dark-navy/50 border border-dark-border p-4 rounded-md">
                <p className="font-bold text-brand-secondary">TÔI CAM KẾT VỚI KẾ HOẠCH PHÁT TRIỂN.</p>
                <p className="text-sm text-gray-400 mt-1">
                    Đăng ký Gói Tư vấn 1-1 (45 phút) với phí cam kết <strong>900,000đ</strong>.
                    Số tiền này sẽ được chuyển thành voucher giảm giá 100%.
                </p>
            </div>
            <button type="submit" className="mt-6 w-full bg-brand-primary text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-opacity-90 transition-transform hover:scale-105 shadow-lg shadow-brand-primary/40">
              Thanh toán 900,000đ Ngay
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Offer;