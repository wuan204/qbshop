// components/UserMenu.js
"use client";

import { useEffect, useState } from "react";
import { User } from "lucide-react";
import { useRouter } from "next/navigation";

export default function UserMenu() {
    const [user, setUser] = useState(null);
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
        router.push("/login");
    };

    return (
        <div className="relative">
            {/* Icon user */}
            <div className="cursor-pointer group">
                <User className="w-7 h-7" />

                {/* Dropdown menu */}
                <div className="absolute right-0 mt-2 hidden group-hover:block bg-white shadow-lg rounded-xl w-48">
                    <div className="p-3 border-b">
                        {user ? (
                            <p className="text-sm text-gray-700">Hello, {user.name}</p>
                        ) : (
                            <p
                                className="text-sm text-blue-600 cursor-pointer"
                                onClick={() => router.push("/login")}
                            >
                                Đăng nhập
                            </p>
                        )}
                    </div>

                    {user && (
                        <ul className="text-sm text-gray-700">
                            <li
                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                onClick={() => router.push("/reset-password")}
                            >
                                Đổi mật khẩu
                            </li>
                            <li
                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                onClick={() => router.push("/profile")}
                            >
                                Chỉnh sửa thông tin
                            </li>
                            <li
                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-600"
                                onClick={handleLogout}
                            >
                                Đăng xuất
                            </li>
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}
