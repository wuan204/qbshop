
'use client';

import { useRouter } from 'next/navigation';

import { useEffect, useState } from 'react'

export default function MomoPayment({
    accountNumber = '0899320427',
    accountName = 'TRAN VAN A',
    transferContent = 'B5D19',
    amount = 29888,
    qrImage = '/image/qr-momo.png',
    contactEmail = 'anhquan12113@gmail.com'
}) {
    const [copied, setCopied] = useState('')
    const [timeLeft, setTimeLeft] = useState(10 * 60)

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(prev => (prev > 0 ? prev - 1 : 0))
        }, 1000)
        return () => clearInterval(interval)
    }, [])

    const formatTime = (sec) => {
        const m = Math.floor(sec / 60).toString().padStart(2, '0')
        const s = (sec % 60).toString().padStart(2, '0')
        return `${m} : ${s}`
    }

    const handleCopy = (text, type) => {
        navigator.clipboard.writeText(text)
        setCopied(type)
        setTimeout(() => setCopied(''), 2000)
    }

    return (
        <div className="min-h-screen bg-gray-900 text-gray-800 flex flex-col items-center justify-center p-6">
            <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-5xl flex flex-col md:flex-row gap-6 relative">
                {/* Thời gian đếm ngược */}
                <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 bg-indigo-900 text-white px-4 py-1 rounded-t">
                    Thanh toán hết hạn sau: <span className="font-mono">{formatTime(timeLeft)}</span>
                </div>

                {/* QR + hướng dẫn */}
                <div className="w-full md:w-2/3 space-y-4">
                    <h2 className="text-xl font-semibold text-pink-700">Thanh toán qua Momo</h2>
                    <img src={qrImage} alt="QR Momo" className="w-60 h-60 rounded border mx-auto" />
                    <ol className="text-sm text-gray-600 list-decimal pl-5 space-y-1">
                        <li>Mở ứng dụng Momo</li>
                        <li>Chọn biểu tượng 📷 để quét mã</li>
                        <li>Xác nhận thanh toán</li>
                    </ol>
                    <p className="text-center text-pink-600 font-medium mt-4">⏳ Đang chờ bạn thanh toán...</p>
                </div>

                {/* Thông tin thanh toán */}
                <div className="w-full md:w-1/3 bg-gray-50 p-4 rounded-lg border space-y-4">
                    <h3 className="text-lg font-bold">Sản phẩm</h3>
                    <div className="flex items-center gap-3">
                        <img src="/image/netflix.jpg" alt="Netflix" className="w-16 h-12 rounded object-cover" />
                        <div>
                            <p className="font-medium text-sm">Netflix Premium (1 Tuần)</p>
                            <p className="text-blue-600 text-xs"># Số lượng: 1</p>
                        </div>
                    </div>

                    <p className="font-bold text-green-600 text-xl">Thành tiền: {amount.toLocaleString()} đ</p>

                    <div className="space-y-3">
                        {/* Số tài khoản */}
                        <div className="flex justify-between items-center border p-2 rounded bg-white">
                            <div>
                                <p className="text-xs text-gray-500">Số tài khoản Momo</p>
                                <p className="font-semibold">{accountNumber}</p>
                            </div>
                            <button
                                onClick={() => handleCopy(accountNumber, 'stk')}
                                className="text-purple-600 hover:underline"
                            >
                                {copied === 'stk' ? '✔️' : '📋'}
                            </button>
                        </div>

                        {/* Số tiền */}
                        <div className="flex justify-between items-center border p-2 rounded bg-white">
                            <div>
                                <p className="text-xs text-gray-500">Số tiền</p>
                                <p className="font-semibold text-green-600">{amount.toLocaleString()} đ</p>
                            </div>
                            <button
                                onClick={() => handleCopy(String(amount), 'amount')}
                                className="text-purple-600 hover:underline"
                            >
                                {copied === 'amount' ? '✔️' : '📋'}
                            </button>
                        </div>

                        {/* Nội dung chuyển khoản */}
                        <div className="flex justify-between items-center border p-2 rounded bg-white">
                            <div>
                                <p className="text-xs text-gray-500">Nội dung chuyển khoản</p>
                                <p className="font-semibold text-orange-600">{transferContent}</p>
                            </div>
                            <button
                                onClick={() => handleCopy(transferContent, 'content')}
                                className="text-purple-600 hover:underline"
                            >
                                {copied === 'content' ? '✔️' : '📋'}
                            </button>
                        </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                        <button className="bg-gray-200 px-3 py-2 rounded hover:bg-gray-300 text-sm"><a href="/cart">← Quay lại giỏ hàng</a></button>
                        <button className="bg-cyan-500 text-white px-3 py-2 rounded hover:bg-cyan-600 text-sm">💬 Liên hệ</button>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <p className="text-sm text-white text-center mt-6 max-w-xl">
                Sau 5 phút không nhận được tài khoản, hãy{' '}
                <a href="#" className="underline text-blue-400">liên hệ tại đây</a> hoặc qua email{' '}
                <a href={`mailto:${contactEmail}`} className="text-green-400 font-medium">{contactEmail}</a>.<br />
                Nhớ kiểm tra thư mục <strong>Spam/Thư Rác</strong> nếu không thấy email.
            </p>
        </div>
    )
}
