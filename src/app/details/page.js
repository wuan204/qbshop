'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation' // Thêm router
import Image from 'next/image'

const similarProducts = [
    { id: 1, name: 'Spotify Premium - 1 Tuần', image: '/image/spotify.png', price: 29888 },
    { id: 2, name: 'Canva Pro - 1 Tuần', image: '/image/canva.png', price: 29888 },
    { id: 3, name: 'Chat GPT Plus - 1 Tháng', image: '/image/chatplus.jpg', price: 29888 },
    { id: 4, name: 'Netflix - 1 Tuần', image: '/image/netflix.jpg', price: 29888 },
]

export default function ProductDetail() {
    const router = useRouter() // Dùng router để điều hướng
    const [quantity, setQuantity] = useState(1)
    const [currentIndex, setCurrentIndex] = useState(0)

    const [showDialog, setShowDialog] = useState(false)
    const [reviews, setReviews] = useState([
        { name: 'Nguyễn Văn A', stars: 5, content: 'Dịch vụ rất tốt, tài khoản dùng mượt, không bị out. Sẽ ủng hộ tiếp.' },
        { name: 'Trần Thị B', stars: 4, content: 'Dùng ổn định, chất lượng hình ảnh tốt. Nếu có combo 1 tháng thì càng tốt.' }
    ])
    const [form, setForm] = useState({ name: '', stars: 5, content: '' })

    const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + similarProducts.length) % similarProducts.length)
    const handleNext = () => setCurrentIndex((prev) => (prev + 1) % similarProducts.length)

    const handleSubmit = (e) => {
        e.preventDefault()
        setReviews([...reviews, form])
        setForm({ name: '', stars: 5, content: '' })
        setShowDialog(false)
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white p-6 flex flex-col items-center">

            {/* Sản phẩm chính */}
            <div className="bg-white text-gray-800 p-6 rounded-xl max-w-5xl w-4/5 flex gap-6 shadow-lg">
                <div className="w-1/2">
                    <img src="/image/netflix.jpg" alt="Netflix" className="rounded-xl w-full h-64 object-cover" />
                    <input
                        type="text"
                        value="https://qbshop.net/netflix-premium-1-tuan"
                        readOnly
                        className="mt-4 px-3 py-2 w-full border border-purple-400 text-sm rounded-md bg-white text-black"
                    />
                </div>

                <div className="w-1/2 flex flex-col justify-between">
                    <div>
                        <h1 className="text-2xl font-bold mb-2">Netflix Premium (1 Tuần) - Siêu Nét, Siêu Tiện Lợi</h1>
                        <p className="text-purple-600 text-xl font-bold mb-2">29.888 đ</p>
                        <p><strong>Thể loại:</strong> <span className="text-orange-500">Netflix</span></p>
                        <p><strong>Tags:</strong> Giải trí, Xem Phim, Dùng chung</p>
                        <p><strong>Còn lại:</strong> <span className="text-green-600">14</span></p>
                        <p><strong>Đã bán:</strong> 4283</p>
                    </div>

                    <div className="flex items-center gap-4 mt-4">
                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-1 bg-gray-300 text-black rounded">-</button>
                        <div className="w-12 h-10 border border-gray-400 rounded bg-white flex items-center justify-center">
                            <span className="text-black font-medium">{quantity}</span>
                        </div>
                        <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-1 bg-gray-300 text-black rounded">+</button>

                        {/* Nút mua ngay -> chuyển trang */}
                        <button
                            onClick={() => router.push('/cart')}
                            className="ml-auto bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700"
                        >
                            MUA NGAY 🛒
                        </button>
                    </div>
                </div>
            </div>

            {/* Sản phẩm tương tự */}
            <div className="bg-gray-800 mt-10 p-6 rounded-xl max-w-5xl w-4/5">
                <h2 className="text-xl font-bold mb-4">Sản phẩm tương tự</h2>
                <div className="flex items-center justify-between">
                    <button onClick={handlePrev} className="px-4 py-2 bg-purple-700 rounded hover:bg-purple-800">←</button>
                    <div className="flex-1 mx-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {similarProducts.slice(currentIndex, currentIndex + 3).map((item) => (
                            <div key={item.id} className="bg-white text-black rounded-lg p-3 shadow-md">
                                <img src={item.image} alt={item.name} className="w-full h-32 object-cover rounded" />
                                <p className="font-semibold mt-2">{item.name}</p>
                                <p className="text-purple-600">{item.price.toLocaleString()} đ</p>
                            </div>
                        ))}
                    </div>
                    <button onClick={handleNext} className="px-4 py-2 bg-purple-700 rounded hover:bg-purple-800">→</button>
                </div>
            </div>

            {/* Giới thiệu sản phẩm */}
            <div className="bg-white text-gray-800 p-6 rounded-xl mt-10 max-w-5xl w-4/5 shadow-md">
                <h2 className="text-2xl font-bold mb-4">Giới thiệu sản phẩm</h2>
                <p className="text-gray-700 leading-relaxed">
                    Netflix Premium (1 Tuần) là gói xem phim chất lượng cao cho phép bạn trải nghiệm trọn vẹn các bộ phim bom tấn,
                    series hấp dẫn và các chương trình truyền hình nổi tiếng với độ phân giải siêu nét.
                </p>
                <ul className="list-disc pl-5 mt-4 text-gray-700">
                    <li>Xem phim chất lượng Full HD không quảng cáo</li>
                    <li>Truy cập trên TV, điện thoại, máy tính bảng</li>
                    <li>Đăng nhập nhanh chóng và đơn giản</li>
                    <li>Hỗ trợ 24/7 nếu có vấn đề</li>
                </ul>
            </div>

            {/* Đánh giá sản phẩm */}
            <div className="bg-white text-gray-800 p-6 rounded-xl mt-8 max-w-5xl w-4/5 shadow-md">
                <h2 className="text-2xl font-bold mb-4">Đánh giá sản phẩm</h2>
                <button onClick={() => setShowDialog(true)} className="mb-4 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">
                    Viết đánh giá ✍️
                </button>
                <div className="space-y-4">
                    {reviews.map((r, i) => (
                        <div key={i} className="border-b pb-3">
                            <p className="font-semibold text-purple-600">{r.name}</p>
                            <p className="text-yellow-500">{'⭐'.repeat(r.stars)}</p>
                            <p className="text-gray-700 mt-1">{r.content}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Dialog đánh giá */}
            {showDialog && (
                <div className="fixed inset-0 backdrop-blur-sm bg-white/10 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md text-black relative">
                        <button onClick={() => setShowDialog(false)} className="absolute top-2 right-3 text-2xl text-gray-500">×</button>
                        <h3 className="text-xl font-bold mb-4">Viết đánh giá</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block font-semibold">Tên</label>
                                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    required className="w-full border px-3 py-2 rounded" />
                            </div>
                            <div>
                                <label className="block font-semibold">Số sao</label>
                                <select value={form.stars} onChange={(e) => setForm({ ...form, stars: parseInt(e.target.value) })}
                                    className="w-full border px-3 py-2 rounded">
                                    {[5, 4, 3, 2, 1].map((s) => (
                                        <option key={s} value={s}>{s} ⭐</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block font-semibold">Nội dung</label>
                                <textarea rows={4} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
                                    required className="w-full border px-3 py-2 rounded" />
                            </div>
                            <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700">Gửi đánh giá</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
