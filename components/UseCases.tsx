import React, { useState } from 'react';

const useCases = [
  {
    id: 'marketing',
    title: 'Tổng Quát Chi Phí Marketing',
    description: 'Trong 5 giây, biết ngay chiến dịch nào đang có lời, kênh nào hiệu quả, và chi phí cho một khách hàng mới là bao nhiêu.',
    insights: [
      'Quảng cáo có lời (ROAS > 1)',
      'CAC > AOV → Cần tăng giá trị đơn hàng',
      'CPO thấp → Remarketing đang tốt',
    ],
    image: 'https://i.imgur.com/g88iY8K.png',
  },
  {
    id: 'off-platform',
    title: 'Tối Ưu Quảng Cáo Ngoại Sàn',
    description: 'Facebook không biết bạn bán được gì trên Shopee. EGA Dashboard kết nối dữ liệu, giúp bạn biết chính xác Post Facebook nào tạo ra ROAS cao nhất trên sàn.',
    insights: [
      'Post DP498 (ROAS 330%) → SCALE NGAY',
      'Post DP513 (ROAS 149%) → Duy trì',
      'Post DP501 (ROAS 67%) → TẮT NGAY - Đang lỗ nặng',
    ],
    image: 'https://i.imgur.com/L7E1y2o.png',
  },
  {
    id: 'customer',
    title: 'Phân Tích Khách Hàng & Sản Phẩm',
    description: 'Tự động phân nhóm khách hàng theo RFM (Recency, Frequency, Monetary) để có chiến lược chăm sóc phù hợp và nhận cảnh báo khi có rủi ro.',
    insights: [
      '4 nhóm khách hàng: Trung thành, Tiềm năng, Bình thường, Nguy cơ',
      'Cảnh báo: Nhóm Trung Thành giảm -12%',
      'Hành động: Cần khẩn cấp chạy retention giữ chân khách hàng',
    ],
    image: 'https://i.imgur.com/o3V5o2d.png',
  },
];

const UseCases: React.FC = () => {
  const [activeTab, setActiveTab] = useState(useCases[0].id);

  const activeCase = useCases.find(c => c.id === activeTab)!;

  return (
    <section className="bg-dark-navy py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Dashboard Không Chỉ Báo Cáo Quá Khứ
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
            Nó chỉ ra <span className="text-brand-secondary font-semibold">hành động tiếp theo</span> bạn cần làm để tăng trưởng lợi nhuận.
          </p>
        </div>

        <div className="flex justify-center mb-8 border-b border-dark-border">
          {useCases.map((useCase) => (
            <button
              key={useCase.id}
              onClick={() => setActiveTab(useCase.id)}
              className={`px-4 sm:px-6 py-3 text-sm sm:text-base font-medium transition-colors duration-200 ease-in-out
                ${activeTab === useCase.id 
                  ? 'border-b-2 border-brand-primary text-brand-primary' 
                  : 'text-gray-400 hover:text-white'
                }`
              }
            >
              {useCase.title}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-start">
          <div className="md:col-span-3 p-2 bg-gradient-to-br from-blue-900/50 to-dark-navy rounded-xl shadow-2xl shadow-black/50">
            <img src={activeCase.image} alt={activeCase.title} className="rounded-lg" />
          </div>
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-white">{activeCase.title}</h3>
            <p className="mt-2 text-gray-300">{activeCase.description}</p>
            <ul className="mt-6 space-y-3">
              {activeCase.insights.map((insight, index) => (
                <li key={index} className="flex items-start">
                  <svg className="flex-shrink-0 h-6 w-6 text-brand-secondary mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span className="ml-3 text-gray-300">{insight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;