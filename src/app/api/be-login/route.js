// src/app/api/be-login/route.js
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req) {
    try {
        await connectDB();

        const { email, password } = await req.json();
        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ error: "Email không tồn tại" }, { status: 400 });
        }

        if (user.password !== password) {
            return NextResponse.json({ error: "Sai mật khẩu" }, { status: 400 });
        }

        // trả về user để client lưu
        return NextResponse.json({
            message: "Đăng nhập thành công",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json({ error: "Lỗi server" }, { status: 500 });
    }
}
