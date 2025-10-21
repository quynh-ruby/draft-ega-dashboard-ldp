import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-navy py-12 px-4 sm:px-6 lg:px-8 border-t border-dark-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 text-gray-400">
            <div className="md:col-span-1">
                <h3 className="text-lg font-semibold text-white">EGA Dashboard</h3>
                <p className="mt-2 text-sm">Một sản phẩm của Công Ty Cổ Phần Công Nghệ EGANY</p>
                <p className="mt-1 text-sm">MST: 0313000791</p>
            </div>
            <div className="md:col-span-1">
                 <h3 className="text-lg font-semibold text-white">Liên hệ</h3>
                 <p className="mt-2 text-sm">Email: <a href="mailto:support@egany.com" className="hover:text-white">support@egany.com</a></p>
                 <p className="mt-1 text-sm">Facebook: <a href="https://fb.com/egany.tech" target="_blank" rel="noopener noreferrer" className="hover:text-white">fb.com/egany.tech</a></p>
            </div>
            <div className="md:col-span-1">
                 <h3 className="text-lg font-semibold text-white">Địa chỉ</h3>
                 <p className="mt-2 text-sm">77/6 Hồ Thị Kỷ, P.1, Q.10, TP. Hồ Chí Minh</p>
            </div>
        </div>
        <div className="mt-8 pt-8 border-t border-dark-border text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} EGANY.com. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;