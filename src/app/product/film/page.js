// src/app/product/page.js
'use client'

import Link from 'next/link'

export default function ProductPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-6 text-center text-green-400">Gói Spotify Premium</h1>

            {/*xem phim */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                <div className="relative bg-gray-800 rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition">
                    <div className="relative">
                        <img
                            src="https://i.imgur.com/OYVpe2W.png"
                            alt="Spotify"
                            className="w-full h-48 object-cover group-hover:scale-105 transition"
                        />
                        <span className="absolute top-2 left-2 bg-orange-500 text-xs px-2 py-1 rounded-full font-bold">
                            Giảm 25%
                        </span>
                    </div>
                    <div className="p-4">
                        <h2 className="text-lg font-semibold text-green-400 mb-1">Netflix 1 tuần </h2>
                        <p className="text-sm text-gray-300 mb-3">Xem phim chất lượng chạm đến tận cùng cảm xúc</p>
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-purple-400 font-bold text-lg">399.888 đ</div>
                            <div className="line-through text-sm text-gray-500">531.000 đ</div>
                        </div>
                        <p className="text-sm text-blue-300 mb-3">Đã bán: 119</p>

                        {/* 👇 Nút chuyển trang chi tiết */}
                        <Link href="/details">
                            <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl transition font-semibold">
                                MUA NGAY
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
            {/*canvacanva*/}

        </div>
    );
}
