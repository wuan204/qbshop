import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req) {
    try {
        await connectDB();

        const { name, email, password } = await req.json();

        // Check trùng email
        const exist = await User.findOne({ email });
        if (exist) {
            return NextResponse.json({ error: "Email đã tồn tại" }, { status: 400 });
        }

        // Tạo user mới (không hash mật khẩu)
        const newUser = new User({ name, email, password });
        await newUser.save();

        return NextResponse.json({ message: "Đăng ký thành công", user: newUser });
    } catch (error) {
        console.error("Register error:", error);
        return NextResponse.json({ error: "Lỗi server" }, { status: 500 });
    }
}
