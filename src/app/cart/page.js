'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CartPage() {
    const [quantity, setQuantity] = useState(1)
    const price = 29888
    const total = quantity * price
    const router = useRouter()

    const transferContent = 'B5D19' // mã cố định hoặc có thể random sau này

    const handleMomoClick = () => {
        const params = new URLSearchParams({
            amount: total.toString(),
            content: transferContent,
            quantity: quantity.toString()
        })
        router.push(`/momo?${params.toString()}`)
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
            <div className="bg-white text-gray-900 rounded-xl shadow-lg p-6 w-4/5 flex flex-col gap-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                    🛒 Giỏ hàng <span className="text-blue-500">(1)</span>
                </h2>

                {/* Tổng layout: chia 2 phần */}
                <div className="flex flex-col md:flex-row gap-6">
                    {/* Thông tin sản phẩm: 2/3 */}
                    <div className="w-full md:w-2/3 flex flex-col gap-6">
                        <div className="flex flex-col md:flex-row gap-4 items-start justify-between border p-4 rounded-xl">
                            <div className="flex gap-4 items-center w-full ">
                                <img src="/image/netflix.jpg" alt="Netflix" className="w-32 h-16 object-cover rounded-md" />
                                <div>
                                    <h3 className="font-semibold text-lg">Netflix Premium (1 Tuần) - Siêu Nét, Siêu Tiện Lợi</h3>
                                    <p className="text-purple-600 text-xl font-bold mt-1">{price.toLocaleString()} ₫</p>
                                    <p className="text-green-600 text-sm mt-1">Còn lại: 13</p>
                                    <div className="flex items-center mt-2 gap-2">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="px-3 py-1 bg-gray-200 text-black rounded"
                                        >−</button>
                                        <div className="px-4 py-1 border border-purple-400 rounded text-center text-black bg-white min-w-[40px]">
                                            {quantity}
                                        </div>
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="px-3 py-1 bg-purple-100 text-purple-600 border border-purple-400 rounded"
                                        >+</button>
                                    </div>
                                </div>
                            </div>

                            <div className="ml-auto md:ml-0">
                                <button className="text-red-500 hover:text-red-600">🗑</button>
                            </div>
                        </div>
                    </div>

                    {/* Thanh toán: 1/3 */}
                    <div className="w-full md:w-1/3 border border-cyan-400 rounded-xl p-6 bg-white text-gray-800 shadow-sm">
                        <h4 className="text-lg font-semibold mb-4">Bạn có voucher?</h4>
                        <div className="flex gap-2 mb-4">
                            <input
                                type="text"
                                placeholder="Voucher"
                                className="flex-1 border border-gray-300 rounded px-3 py-2"
                            />
                            <button className="bg-cyan-400 hover:bg-cyan-500 text-white px-4 py-2 rounded">Áp dụng</button>
                        </div>

                        <p className="mb-2">Tổng tiền: <span className="font-semibold">{total.toLocaleString()} ₫</span></p>
                        <p className="text-xl font-bold text-green-600 mb-4">Thành tiền: {total.toLocaleString()} ₫</p>

                        <div className="flex flex-col gap-2">
                            <button className="border border-cyan-400 text-cyan-600 px-4 py-2 rounded hover:bg-cyan-50">
                                💰 Mua bằng số dư <span className="text-sm text-gray-500">(hiện có 0 ₫)</span>
                            </button>
                            <button
                                onClick={handleMomoClick}
                                className="border border-pink-400 text-pink-600 px-4 py-2 rounded hover:bg-pink-50"
                            >
                                <span className="font-semibold">Mua nhanh với Momo</span>
                            </button>
                            <button className="border border-green-400 text-green-600 px-4 py-2 rounded hover:bg-green-50">
                                🏦 Mua ngay với Banking
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
