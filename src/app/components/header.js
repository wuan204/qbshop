"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User } from "lucide-react"; // icon person

export default function Header() {
    const [user, setUser] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        setUser(null);
        setMenuOpen(false);
        router.push("/login");
    };

    return (
        <header className="bg-gray-800 text-white px-6 py-4 flex items-center justify-between">
            <Link href="/home">
                <div className="flex items-center gap-2 cursor-pointer">
                    <img src="/image/logo.png" alt="Logo" className="w-15 h-10 object-contain" />
                    <span className="text-xl font-bold text-green-400">QBShop</span>
                </div>
            </Link>

            <div className="flex items-center gap-4 relative mr-24">
                <input
                    type="text"
                    placeholder="Tìm kiếm..."
                    className="px-4 py-2 rounded bg-gray-700 text-white focus:outline-none"
                />

                {user ? (
                    <div className="relative">
                        {/* Icon user */}
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="flex items-center focus:outline-none"
                        >
                            <User className="w-7 h-7 text-white" />

                        </button>

                        {/* Dropdown menu */}
                        {menuOpen && (
                            <div className="absolute right-0 mt-2 bg-white text-gray-800 rounded-lg shadow-lg w-48 z-50">
                                <div className="p-3 border-b">
                                    <p className="text-sm font-semibold">Hello, {user.name || user.email}</p>
                                </div>
                                <ul className="text-sm">
                                    <li
                                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer font-semibold"
                                        onClick={() => {
                                            setMenuOpen(false);
                                            router.push("/reset-password");
                                        }}
                                    >
                                        Đổi mật khẩu
                                    </li>
                                    <li
                                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer font-semibold"
                                        onClick={() => {
                                            setMenuOpen(false);
                                            router.push("/profile");
                                        }}
                                    >
                                        Chỉnh sửa thông tin
                                    </li>
                                    <li
                                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-600 font-semibold"
                                        onClick={handleLogout}
                                    >
                                        Đăng xuất
                                    </li>
                                </ul>
                            </div>
                        )}
                    </div>
                ) : (
                    <Link href="/login">
                        <button className="bg-violet-700 px-4 py-2 rounded text-white hover:bg-violet-800 transition">
                            Đăng nhập
                        </button>
                    </Link>
                )}
            </div>
        </header>
    );
}
