import React from 'react';

const Customers: React.FC = () => {
    return (
        <section className="py-24 sm:py-32 bg-dark-navy">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Khách Hàng & Những Con Số
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
                        Hàng ngàn doanh nghiệp đã tin tưởng sử dụng các sản phẩm và dịch vụ liên quan eCommerce mà EGANY cung cấp trong suốt nhiều năm qua.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="bg-dark-card border border-dark-border rounded-lg p-8">
                        <p className="text-5xl font-bold text-brand-primary">11</p>
                        <p className="mt-2 text-gray-400">Năm phát triển</p>
                    </div>
                    <div className="bg-dark-card border border-dark-border rounded-lg p-8">
                        <p className="text-5xl font-bold text-brand-primary">10.500+</p>
                        <p className="mt-2 text-gray-400">Khách hàng tin dùng</p>
                    </div>
                    <div className="bg-dark-card border border-dark-border rounded-lg p-8">
                        <p className="text-5xl font-bold text-brand-primary">100+</p>
                        <p className="mt-2 text-gray-400">Giải pháp khác nhau</p>
                    </div>
                </div>

                <div className="mt-16">
                    <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-wider mb-8">
                        Được tin dùng bởi
                    </p>
                    <div className="bg-dark-card/50 p-8 rounded-lg border border-dark-border">
                         <img src="https://i.imgur.com/y3oV3aG.png" alt="Customer logos" className="w-full h-auto" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Customers;