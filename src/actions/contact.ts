"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function submitContactRegistration(data: {
  studentName: string;
  phone: string;
  email?: string;
  need?: string;
  note?: string;
}) {
  try {
    const cleanName = data.studentName?.trim();
    const cleanPhone = data.phone?.trim();

    if (!cleanName || !cleanPhone) {
      return {
        success: false,
        message: "Vui lòng nhập đầy đủ họ tên và số điện thoại.",
      };
    }

    const extraInfo = [data.need, data.email, data.note]
      .filter((v) => v && v.trim().length > 0)
      .join(" | ");

    const displayName = extraInfo ? `${cleanName} (${extraInfo.slice(0, 180)})` : cleanName;

    await prisma.registration.create({
      data: {
        studentName: displayName,
        phone: cleanPhone,
        status: "PENDING",
      },
    });

    revalidatePath("/admin");
    return {
      success: true,
      message: "Đã gửi thông tin thành công! MathPlus Academy sẽ liên hệ tư vấn sớm nhất.",
    };
  } catch (error) {
    console.error("Failed to submit contact registration:", error);
    return {
      success: false,
      message: "Có lỗi khi gửi thông tin. Anh/chị vui lòng gọi hotline 0832.645.999 để được hỗ trợ ngay.",
    };
  }
}
