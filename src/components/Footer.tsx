"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Footer({ logoUrl = "/images/logo.jpg" }: { logoUrl?: string }) {
  return (
    <>
      {/* Call to action */}
      <section className="py-20 bg-gradient-to-r from-[#2e5311] to-[#1b310a] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#64B428] blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Bạn đã sẵn sàng bứt phá điểm số?</h2>
          <p className="text-xl text-[#e0eed5] mb-10 max-w-2xl mx-auto">Tham gia cùng 50,000+ học sinh khác đã thành công với phương pháp học chủ động tại Trung tâm giáo dục MathPlus Academy</p>
          <Link
            href="/dang-ki-hoc"
            className="bg-[#64B428] hover:bg-[#509020] text-white px-10 py-5 rounded-full font-bold text-xl shadow-[0_0_20px_rgba(100,180,40,0.5)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(100,180,40,0.7)] inline-flex items-center mx-auto"
          >
            Đăng ký kiểm tra năng lực miễn phí <ArrowRight className="ml-2" />
          </Link>
        </div>
      </section>

      <footer className="bg-[#2e5311] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Image
              src={logoUrl}
              alt="Trung tâm giáo dục MathPlus Academy Logo Footer"
              width={177}
              height={58}
              className="mb-6 rounded-full w-16 h-16 object-cover"
            />
            <p className="text-sm text-gray-300 leading-relaxed">
              Trung tâm giáo dục MathPlus Academy (Lớp Toán Thầy Dũng) là hệ thống trung tâm bồi dưỡng và luyện thi Toán chất lượng cao tại Đống Đa, Hà Nội, mang đến phương pháp học tập chủ động, giúp học sinh yêu thích và giỏi môn Toán.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Khóa học</h3>
            <ul className="space-y-3">
              <li><Link href="/khoa-hoc" className="text-gray-300 hover:text-white transition-colors">Toán tiểu học</Link></li>
              <li><Link href="/khoa-hoc" className="text-gray-300 hover:text-white transition-colors">Toán THCS</Link></li>
              <li><Link href="/khoa-hoc" className="text-gray-300 hover:text-white transition-colors">Toán THPT</Link></li>
              <li><Link href="/khoa-hoc" className="text-gray-300 hover:text-white transition-colors">Luyện thi vào 10 &amp; Đại học</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Liên kết</h3>
            <ul className="space-y-3">
              <li><Link href="/gioi-thieu" className="text-gray-300 hover:text-white transition-colors">Về chúng tôi</Link></li>
              <li><Link href="/doi-ngu-giao-vien" className="text-gray-300 hover:text-white transition-colors">Đội ngũ giáo viên</Link></li>
              <li><Link href="/tai-lieu" className="text-gray-300 hover:text-white transition-colors">Tài liệu học tập</Link></li>
              <li><Link href="/trac-nghiem" className="text-gray-300 hover:text-white transition-colors">Trắc nghiệm Toán</Link></li>
              <li><Link href="/lien-he" className="text-gray-300 hover:text-white transition-colors">Liên hệ &amp; Bản đồ</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Thông tin liên hệ</h3>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li><span className="font-bold text-white">Cơ sở 1:</span> 101B Xã Đàn 2, Đống Đa, Hà Nội</li>
              <li><span className="font-bold text-white">Cơ sở 2:</span> 65 Hồ Đắc Di, Đống Đa, Hà Nội</li>
              <li>
                <span className="font-bold text-white">Hotline:</span>{" "}
                <a href="tel:0832645999" className="hover:text-white transition-colors">0832.645.999</a>
                {" - "}
                <a href="tel:0977961189" className="hover:text-white transition-colors">0977.961.189</a>
              </li>
              <li>
                <span className="font-bold text-white">Email:</span>{" "}
                <a href="mailto:cskh@mathplus.vn" className="hover:text-white transition-colors">cskh@mathplus.vn</a>
              </li>
              <li><span className="font-bold text-white">Giờ mở cửa:</span> 08:00 – 21:00 (Thứ 2 – Chủ nhật)</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} Trung tâm giáo dục MathPlus Academy. All rights reserved.
        </div>
      </div>
    </footer>
    </>
  );
}
