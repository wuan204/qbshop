// src/app/page.tsx (trang chủ)

import BannerCarousel from '../components/BannerCarousel';
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="px-8 py-6 bg-gray-900 text-white">
      <div className="flex gap-6">
        {/* Sidebar trái */}
        <aside className="w-1/6 bg-white rounded-lg p-4 text-gray-700">
          <h2 className="font-bold text-lg mb-2">Thể</h2>
          <ul className="space-y-2 text-sm">
            <li><a>📺 Xem Phim</a></li>
            <li><a>👥 Dùng chung</a></li>
            <li><a>🎵 Nghe nhạc</a></li>
            <li><a>📚 Học tập</a></li>
            <li><a>🎨 Thiết kế</a></li>
          </ul>
        </aside>
        {/* Nội dung chính */}
        <section className="flex-1">
          {/* Banner chính thay bằng carousel */}
          <BannerCarousel />

          {/* Danh sách sản phẩm nổi bật */}
          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="bg-white text-gray-800 rounded-lg overflow-hidden shadow">
              <img src="/image/canva.png" alt="Canva Pro" className="w-full h-40 object-cover" />
              <p className="p-2 text-sm font-semibold text-center">Canva Pro - 1 Tuần</p>
            </div>
            <div className="bg-white text-gray-800 rounded-lg overflow-hidden shadow">
              <img src="/image/spotify.png" alt="Spotify Premium" className="w-full h-40 object-cover" />
              <p className="p-2 text-sm font-semibold text-center">Spotify Premium - 1 Tuần</p>
            </div>
            <div className="bg-white text-gray-800 rounded-lg overflow-hidden shadow">
              <img src="/image/chatplus.jpg" alt="Chat GPT Plus" className="w-full h-40 object-cover" />
              <p className="p-2 text-sm font-semibold text-center">Chat GPT Plus - 1 Tháng</p>
            </div>
            <div className="bg-white text-gray-800 rounded-lg overflow-hidden shadow">
              <img src="/image/netflix.jpg" alt="Netflix" className="w-full h-40 object-cover" />
              <p className="p-2 text-sm font-semibold text-center">Netflix - 1 Tuần</p>
            </div>
          </div>
        </section>

        {/* Sidebar phải */}
        <aside className="w-1/6 bg-white rounded-lg p-4 text-gray-700">
          <h2 className="font-bold text-lg mb-2">Thể loại</h2>
          <ul className="text-sm space-y-2">
            <li className="text-violet-700 font-bold">⚡ FLASHSALES</li>
            <li>
              <Link href="/product/film" className="hover:underline text-black">
                📺 Xem Phim
              </Link>
            </li>
            <li>
              <Link href="/product/canva" className="hover:underline text-black">
                🎨 Canva
              </Link>
            </li>
            <li>
              <Link href="/product/spotify" className="hover:underline text-black">
                🎶 Spotify
              </Link>
            </li>
          </ul>
        </aside>
      </div>
    </main>
  );
}


