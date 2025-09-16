import './globals.css'
import { ReactNode } from 'react'
import DefaultLayout from './components/DefaultLayout'


export const metadata = {
  title: 'QBShop',
  description: 'Website bán hàng thời trang',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body className="font-sans">
        <DefaultLayout>
          {children}
        </DefaultLayout>
      </body>
    </html>
  )
}
