// src/app/register/layout.tsx
import { ReactNode } from 'react'

export default function RegisterLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>
                {children} {/* Không có Header / Footer */}
            </body>
        </html>
    )
}
