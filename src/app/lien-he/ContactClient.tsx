"use client";

import Link from "next/link";
import { MapPin, ChevronRight, Search, Map, Clock, Phone, MessageCircle, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { submitContactRegistration } from "@/actions/contact";

const CENTERS = [
  {
    id: 1,
    key: "MATHPLUS XÃ ĐÀN",
    province: "Hà Nội",
    district: "Đống Đa",
    name: "MATHPLUS XÃ ĐÀN (CƠ SỞ 1)",
    address: "101B Xã Đàn 2, Phường Nam Đồng, Quận Đống Đa, Hà Nội",
    hotline: "0832.645.999",
    phone: "0977.961.189",
    zalo: "0832645999",
    hours: "08:00 – 21:00 (Thứ 2 – Chủ nhật)",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=101B+X%C3%A3+%C4%90%C3%A0n+2,+%C4%90%E1%BB%91ng+%C4%90a,+H%C3%A0+N%E1%BB%99i",
    embedUrl:
      "https://maps.google.com/maps?q=101B%20X%C3%A3%20%C4%90%C3%A0n%202,%20%C4%90%E1%BB%91ng%20%C4%90a,%20H%C3%A0%20N%E1%BB%99i&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  {
    id: 2,
    key: "MATHPLUS HỒ ĐẮC DI",
    province: "Hà Nội",
    district: "Đống Đa",
    name: "MATHPLUS HỒ ĐẮC DI (CƠ SỞ 2)",
    address: "65 Hồ Đắc Di, Phường Nam Đồng, Quận Đống Đa, Hà Nội",
    hotline: "0977.961.189",
    phone: "0832.645.999",
    zalo: "0977961189",
    hours: "08:00 – 21:00 (Thứ 2 – Chủ nhật)",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=65+H%E1%BB%93+%C4%90%E1%BA%AFc+Di,+%C4%90%E1%BB%91ng+%C4%90a,+H%C3%A0+N%E1%BB%99i",
    embedUrl:
      "https://maps.google.com/maps?q=65%20H%E1%BB%93%20%C4%90%E1%BA%AFc%20Di,%20%C4%90%E1%BB%91ng%20%C4%90a,%20H%C3%A0%20N%E1%BB%99i&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
];

export default function ContactClient() {
  const [province, setProvince] = useState("");
  const [district, setDistrict] = useState("");
  const [selectedCenter, setSelectedCenter] = useState("");

  const [studentName, setStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const filteredCenters = CENTERS.filter((c) => {
    if (province && c.province !== province) return false;
    if (district && c.district !== district) return false;
    if (selectedCenter && c.key !== selectedCenter) return false;
    return true;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);
    try {
      const res = await submitContactRegistration({
        studentName,
        phone,
        email,
        need,
        note,
      });
      if (res.success) {
        setFeedback({ type: "success", text: res.message });
        setStudentName("");
        setPhone("");
        setEmail("");
        setNeed("");
        setNote("");
      } else {
        setFeedback({ type: "error", text: res.message });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Có lỗi kết nối. Anh/chị vui lòng gọi hotline 0832.645.999 để được tư vấn ngay.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* Banner Section */}
      <section className="relative w-full h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#2e5311] to-[#64B428]"></div>
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Liên hệ &amp; Bản đồ trung tâm</h1>
          <div className="flex items-center justify-center gap-2 text-sm md:text-base opacity-90">
            <Link href="/" className="hover:text-[#FFB800] transition-colors">
              Trang chủ
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span>Liên hệ</span>
            <ChevronRight className="w-4 h-4" />
            <span>Danh sách cơ sở MathPlus</span>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-12 md:mt-20">
        {/* Contact Info & Form Section */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 bg-white p-8 md:p-12 rounded-2xl shadow-sm mb-20 border border-gray-100">
          {/* Left Column: Info */}
          <div>
            <h2 className="text-3xl font-bold text-[#2e5311] mb-8 relative inline-block">
              Hệ thống đào tạo Toán MathPlus Academy
              <span className="absolute bottom-0 left-0 w-1/2 h-1 bg-[#FFB800] -mb-2 rounded-full"></span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-10">
              <div>
                <p className="text-gray-500 mb-2 font-medium">Hotline cơ sở 1 (Xã Đàn)</p>
                <a
                  href="tel:0832645999"
                  className="text-xl font-bold text-[#2e5311] hover:text-[#64B428] transition-colors"
                >
                  0832.645.999
                </a>
              </div>

              <div>
                <p className="text-gray-500 mb-2 font-medium">Hotline Thầy Dũng (Hồ Đắc Di)</p>
                <a
                  href="tel:0977961189"
                  className="text-xl font-bold text-[#2e5311] hover:text-[#64B428] transition-colors"
                >
                  0977.961.189
                </a>
              </div>

              <div>
                <p className="text-gray-500 mb-2 font-medium">Email</p>
                <a
                  href="mailto:cskh@mathplus.vn"
                  className="text-lg font-bold text-[#2e5311] hover:text-[#64B428] transition-colors break-all"
                >
                  cskh@mathplus.vn
                </a>
              </div>

              <div>
                <p className="text-gray-500 mb-2 font-medium">Giờ làm việc</p>
                <p className="text-base font-semibold text-gray-800">08:00 – 21:00</p>
                <p className="text-sm text-gray-500">Thứ 2 đến Chủ nhật</p>
              </div>
            </div>

            <div className="mt-8 p-5 rounded-xl bg-[#f4faef] border border-[#64B428]/20">
              <p className="text-sm font-bold text-[#2e5311] mb-3">Kết nối nhanh qua Zalo / Facebook</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://zalo.me/0832645999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0068FF] hover:bg-[#0054cc] text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Zalo 0832.645.999
                </a>
                <a
                  href="https://zalo.me/0977961189"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0068FF] hover:bg-[#0054cc] text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Zalo Thầy Dũng
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61578811139148&locale=vi_VN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1877F2] hover:bg-[#1465d0] text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  Fanpage MathPlus
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 relative overflow-hidden">
            <h2 className="text-2xl font-bold text-[#2e5311] mb-6 text-center">Đăng ký tư vấn &amp; kiểm tra đầu vào</h2>
            <form className="space-y-4 relative z-10" onSubmit={handleSubmit}>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Họ tên phụ huynh / học sinh *"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#64B428]/50 focus:border-[#64B428] transition-all bg-white"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Số điện thoại *"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#64B428]/50 focus:border-[#64B428] transition-all bg-white"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email (không bắt buộc)"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#64B428]/50 focus:border-[#64B428] transition-all bg-white"
              />
              <select
                value={need}
                onChange={(e) => setNeed(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#64B428]/50 focus:border-[#64B428] transition-all bg-white text-gray-600"
              >
                <option value="">Chọn nhu cầu hỗ trợ...</option>
                <option value="Toán Tiểu học (Lớp 1-5)">Toán Tiểu học (Lớp 1–5)</option>
                <option value="Toán THCS & Luyện thi vào 10">Toán THCS &amp; Luyện thi vào 10</option>
                <option value="Toán THPT & Luyện thi Đại học">Toán THPT &amp; Luyện thi Đại học</option>
                <option value="Học phí & Lịch học">Học phí &amp; Lịch học</option>
                <option value="Khác">Khác</option>
              </select>
              <textarea
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Nội dung chi tiết (Lớp của con, cơ sở Xã Đàn hay Hồ Đắc Di...)"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#64B428]/50 focus:border-[#64B428] transition-all bg-white resize-none"
              ></textarea>

              {feedback && (
                <div
                  className={`p-3.5 rounded-lg text-sm flex items-start gap-2 ${
                    feedback.type === "success"
                      ? "bg-green-50 text-green-800 border border-green-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {feedback.type === "success" && <CheckCircle2 className="w-5 h-5 shrink-0 text-green-600" />}
                  <span>{feedback.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#2e5311] hover:bg-[#64B428] disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition-colors shadow-md shadow-[#2e5311]/20 cursor-pointer"
              >
                {submitting ? "Đang gửi..." : "Gửi đăng ký tư vấn"}
              </button>
            </form>
          </div>
        </div>

        {/* Center Search Section */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2e5311] mb-4">
              Hệ thống cơ sở &amp; Bản đồ Google Maps
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-4">
              Quý phụ huynh và học sinh có thể xem chỉ đường trực tiếp đến 2 cơ sở của MathPlus Academy tại khu vực Đống Đa, Hà Nội.
            </p>
            <div className="w-24 h-1 bg-[#FFB800] mx-auto rounded-full"></div>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 max-w-4xl mx-auto mb-12">
            <select
              className="flex-1 w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#64B428] transition-all text-gray-700"
              value={province}
              onChange={(e) => setProvince(e.target.value)}
            >
              <option value="">Tất cả Tỉnh/Thành phố</option>
              <option value="Hà Nội">Hà Nội</option>
            </select>

            <select
              className="flex-1 w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#64B428] transition-all text-gray-700"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
            >
              <option value="">Tất cả Quận/Huyện</option>
              <option value="Đống Đa">Đống Đa</option>
            </select>

            <select
              className="flex-1 w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#64B428] transition-all text-gray-700"
              value={selectedCenter}
              onChange={(e) => setSelectedCenter(e.target.value)}
            >
              <option value="">Tất cả cơ sở</option>
              <option value="MATHPLUS XÃ ĐÀN">MATHPLUS XÃ ĐÀN (Cơ sở 1)</option>
              <option value="MATHPLUS HỒ ĐẮC DI">MATHPLUS HỒ ĐẮC DI (Cơ sở 2)</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setProvince("");
                setDistrict("");
                setSelectedCenter("");
              }}
              className="w-full md:w-auto px-6 py-3 bg-[#FFB800] hover:bg-[#e5a600] text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
              <span>Hiện tất cả</span>
            </button>
          </div>

          {/* Center Cards + Live Google Maps Embeds */}
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredCenters.map((center) => (
              <div
                key={center.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Live Google Map Iframe */}
                <div className="w-full h-64 bg-gray-100 border-b border-gray-100">
                  <iframe
                    src={center.embedUrl}
                    title={`Bản đồ ${center.name}`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#2e5311] mb-4">{center.name}</h3>
                    <div className="space-y-3 text-gray-600 text-sm md:text-base">
                      <p className="flex items-start gap-2.5">
                        <MapPin className="w-5 h-5 text-[#FFB800] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-gray-800">Địa chỉ: </strong>
                          {center.address}
                        </span>
                      </p>
                      <p className="flex items-start gap-2.5">
                        <Phone className="w-5 h-5 text-[#64B428] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-gray-800">Hotline: </strong>
                          <a
                            href={`tel:${center.hotline.replace(/\./g, "")}`}
                            className="text-[#64B428] hover:underline font-semibold"
                          >
                            {center.hotline}
                          </a>
                          {" / "}
                          <a
                            href={`tel:${center.phone.replace(/\./g, "")}`}
                            className="text-[#64B428] hover:underline font-semibold"
                          >
                            {center.phone}
                          </a>
                        </span>
                      </p>
                      <p className="flex items-start gap-2.5">
                        <Clock className="w-5 h-5 text-[#2e5311] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-gray-800">Giờ mở cửa: </strong>
                          {center.hours}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap items-center gap-3">
                    <a
                      href={center.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2e5311] hover:bg-[#64B428] text-white transition-colors text-sm font-semibold"
                    >
                      <Map className="w-4 h-4" />
                      Chỉ đường trên Google Maps
                    </a>
                    <a
                      href={`https://zalo.me/${center.zalo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0068FF]/10 hover:bg-[#0068FF] text-[#0068FF] hover:text-white transition-colors text-sm font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Nhắn Zalo cơ sở này
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
