// File: /api/auth/login.ts
// (นี่คือโค้ดฝั่ง Backend ที่จะรันบน Vercel)

import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  // รับข้อมูล email และ password จาก body ของ request
  const { email, password } = request.body;

  // --- ส่วนของการจัดการข้อมูลผู้ใช้ (จะอธิบายในข้อ 2) ---
  // ในขั้นตอนนี้ เราจะจำลองการทำงานก่อน
  // TODO: เชื่อมต่อฐานข้อมูลจริง และตรวจสอบข้อมูลผู้ใช้

  if (email === 'teacher@vocational.ac.th' && password === '1234') {
    // ถ้าข้อมูลถูกต้อง
    response.status(200).json({
      success: true,
      message: 'เข้าสู่ระบบสำเร็จ',
      // ในระบบจริง จะมีการสร้าง Token กลับไปให้ Client
      // token: "your_generated_jwt_token"
    });
  } else {
    // ถ้าข้อมูลไม่ถูกต้อง
    response.status(401).json({
      success: false,
      message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
    });
  }
}