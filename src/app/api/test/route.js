import { connectDB } from "../../../lib/mongodb"; // đường dẫn từ route.js → lib/mongodb.js

export async function GET(req) {
    try {
        await connectDB();
        return new Response("✅ Kết nối MongoDB Atlas thành công", { status: 200 });
    } catch (err) {
        console.error("❌ Lỗi kết nối:", err);
        return new Response("❌ Lỗi kết nối MongoDB Atlas", { status: 500 });
    }
}
