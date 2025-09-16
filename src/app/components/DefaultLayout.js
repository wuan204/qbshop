// src/app/components/DefaultLayout.js hoặc .tsx
'use client'
import Header from './header'
import Footer from './footer'
import { usePathname } from 'next/navigation'

export default function DefaultLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col  bg-gray-900">
      {/* Header chung */}
      <Header />

      {/* Nội dung từng trang */}
      <main className="flex-1">{children}</main>

      {/* Footer chung (tuỳ chọn) */}
      <Footer />
    </div>
  );
}