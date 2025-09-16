export async function GET() {
    return Response.json({
        mongo: process.env.MONGO_URI || "❌ Chưa đọc được",
        nodeEnv: process.env.NODE_ENV,
    });
}