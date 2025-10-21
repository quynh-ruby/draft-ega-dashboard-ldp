import React from 'react';

const Downsell: React.FC = () => {
  return (
    <section id="downsell" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-dark-navy">
      <div className="max-w-3xl mx-auto text-center border-2 border-dashed border-dark-border rounded-lg p-8 bg-dark-card/50">
        <h2 className="text-2xl font-bold text-white">Chưa sẵn sàng cho Tư vấn 1-1?</h2>
        <p className="mt-2 text-2xl font-bold text-amber-500">Đừng rời đi tay không!</p>
        <p className="mt-4 text-gray-300">
          Nếu bạn chưa muốn đầu tư ngay bây giờ, chúng tôi vẫn muốn tặng bạn một món quà giá trị để bắt đầu hành trình tự động hóa.
          Nhận ngay bộ quà tặng để tự trang bị kiến thức nền tảng (Do-It-Yourself).
        </p>
        <div className="mt-6 text-left max-w-md mx-auto space-y-2">
            <p className="text-gray-300"><span className="font-bold text-brand-secondary">✓</span> Khóa S01: Tư duy & kinh nghiệm triển khai Automation <strong className="text-white">(Trị giá 2.9tr)</strong></p>
            <p className="text-gray-300"><span className="font-bold text-brand-secondary">✓</span> Voucher giảm 30% khóa bất kỳ trên Cường Hoá AI</p>
        </div>
        <div className="mt-8">
          <a
            href="https://example.com/free-gift-registration" // This should link to a separate registration page
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-transparent border-2 border-brand-secondary text-brand-secondary font-bold py-3 px-6 rounded-lg hover:bg-brand-secondary hover:text-white transition-colors"
          >
            BẤM ĐÂY ĐỂ NHẬN QUÀ TẶNG MIỄN PHÍ TRỊ GIÁ 2.9TR
          </a>
        </div>
      </div>
    </section>
  );
};

export default Downsell;