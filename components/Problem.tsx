import React from 'react';
import { ClockIcon } from './icons/ClockIcon';
import { FireIcon } from './icons/FireIcon';
import { BrainIcon } from './icons/BrainIcon';


const Problem: React.FC = () => {
  return (
    <section className="bg-dark-navy py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                Nếu bạn thấy những điều này quen thuộc...<br/>
                <span className="text-red-500">...bạn đang mất tiền mà không hề hay biết.</span>
            </h2>
             <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">
                Quyết định chậm trễ một ngày trong ngành này không chỉ là mất một ngày, mà là mất đi lợi thế cạnh tranh và hàng chục triệu đồng.
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {/* Pain Point 1: Wasted Time & Cost */}
            <div className="bg-dark-card border border-dark-border rounded-lg p-8">
                <div className="flex items-center justify-center h-12 w-12 rounded-full border border-yellow-500 mb-6">
                    <ClockIcon className="w-6 h-6 text-yellow-500" />
                </div>
                <h3 className="text-xl font-bold text-white">Lãng phí thời gian & nhân sự</h3>
                <p className="mt-2 text-gray-400">
                    Nhân sự tốn <strong className="text-white">2-4 giờ/ngày (~120 giờ/tháng)</strong> chỉ để xuất file, tổng hợp báo cáo thủ công từ Facebook, Google, Sàn TMĐT...
                </p>
            </div>

            {/* Pain Point 2: Opportunity Cost */}
            <div className="bg-dark-card border border-dark-border rounded-lg p-8">
                <div className="flex items-center justify-center h-12 w-12 rounded-full border border-red-500 mb-6">
                    <FireIcon className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-white">"Đốt tiền" cho chiến dịch lỗ</h3>
                <p className="mt-2 text-gray-400">
                    Phát hiện chiến dịch lỗ <strong className="text-white">sau cả tuần</strong>, làm "burn" <strong className="text-red-400">30-50 triệu</strong>, hoặc tệ hơn là bỏ lỡ cơ hội scale kịp thời sản phẩm viral.
                </p>
            </div>

            {/* Pain Point 3: Consequences */}
            <div className="bg-dark-card border border-dark-border rounded-lg p-8">
                <div className="flex items-center justify-center h-12 w-12 rounded-full border border-blue-400 mb-6">
                    <BrainIcon className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Quyết định theo... cảm tính</h3>
                <p className="mt-2 text-gray-400">
                    Hậu quả là sếp phải ra quyết định dựa trên cảm tính. Vấn đề là: "Khi tìm ra insight thì <strong className="text-white">đã quá muộn!</strong>"
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;