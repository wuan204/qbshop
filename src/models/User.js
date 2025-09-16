import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        phone: { type: String }, // thêm phone, không bắt buộc
        password: { type: String, required: true },
    },
    { timestamps: true }
);

// Tránh lỗi "OverwriteModelError" khi gọi lại model nhiều lần
const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;
