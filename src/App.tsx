import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Sparkles, 
  Ticket, 
  Wallet, 
  Clock9, 
  RefreshCcwDot, 
  TrendingDown, 
  UserPlus, 
  Bot, 
  Megaphone, 
  Network, 
  History as HistoryIcon, 
  Activity, 
  Building2, 
  Plane, 
  Hotel, 
  PlaneTakeoff, 
  ChevronDown, 
  Mail, 
  Phone, 
  Zap, 
  CheckCircle2,
  XCircle,
  Menu,
  X
} from 'lucide-react';

// Common Animation variants
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

function DemoModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-on-surface/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white rounded-[2rem] overflow-hidden max-w-4xl w-full flex flex-col md:flex-row shadow-2xl relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Left Panel */}
          <div className="bg-[#12197a] p-8 md:p-12 text-white flex-1 flex flex-col gap-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full -z-10"></div>
            
            <div className="space-y-2">
              <h2 className="font-h1 text-4xl italic tracking-tighter">ĐỪNG BỎ LỠ!</h2>
              <div className="h-1 w-24 bg-white/20 rounded-full"></div>
            </div>

            <ul className="space-y-4 text-sm md:text-base">
              {[
                { text: "Hỗ trợ 24/7, hướng dẫn TẬN-TÌNH đến khi bạn thành thạo sử dụng công cụ" },
                { text: "Huấn luyện tư duy chiến lược với đội ngũ chuyên gia >10 năm kinh nghiệm" },
                { text: "Bảo trì và cập nhật phần mềm trọn đời miễn phí" }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-3 items-start">
                  <div className="w-6 h-6 rounded-full border border-white/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4cc9f0]" />
                  </div>
                  <p className="opacity-90">{item.text.split(/(TẬN-TÌNH|tư duy chiến lược)/).map(part => 
                    (part === 'TẬN-TÌNH' || part === 'tư duy chiến lược') ? <span key={part} className="text-[#4cc9f0] font-bold">{part}</span> : part
                  )}</p>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=600" 
                alt="Scenic travel" 
                className="w-full h-40 object-cover"
              />
            </div>

            <div className="bg-primary/30 border border-white/20 px-6 py-3 rounded-xl inline-flex items-center self-start gap-2">
              <span className="font-bold text-sm">+600.000 Khách hàng đã phục vụ</span>
            </div>

            <div className="flex gap-4 opacity-50 grayscale pt-4">
              <span className="text-xs font-bold tracking-widest border border-white/40 px-3 py-1 rounded">AGENCY</span>
              <span className="text-xs font-bold tracking-widest border border-white/40 px-3 py-1 rounded">ACAC ACADEMY</span>
              <span className="text-xs font-bold tracking-widest border border-white/40 px-3 py-1 rounded">ASANA</span>
            </div>
          </div>

          {/* Right Panel */}
          <div className="bg-white p-8 md:p-12 flex-1 flex flex-col items-center justify-center text-center relative">
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-surface-container-low rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-on-surface-variant" />
            </button>

            <p className="font-label text-[#b8860b] font-bold text-sm mb-2 tracking-widest uppercase">Hỗ trợ & tư vấn nhanh chóng</p>
            <h3 className="font-h1 text-3xl md:text-4xl text-on-surface mb-10">LIÊN HỆ NGAY</h3>

            <div className="w-full space-y-4">
              <a 
                href="https://t.me/nhatminhmkt" 
                target="_blank" 
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-2xl flex items-center gap-4 hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Megaphone className="w-6 h-6 rotate-[-15deg]" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold opacity-80">Hỗ trợ Telegram</p>
                  <p className="font-bold text-lg md:text-xl">@nhatminhmkt</p>
                </div>
              </a>

              <a 
                href="tel:0354074000" 
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-2xl flex items-center gap-4 hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold opacity-80">Hỗ trợ Zalo</p>
                  <p className="font-bold text-lg md:text-xl">0354.074.000</p>
                </div>
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-surface-bright text-on-surface font-body selection:bg-primary/20">
      <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-outline-variant/10 shadow-[0_10px_30px_rgba(10,102,255,0.04)]">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 cursor-pointer">
            <Compass className="text-primary w-8 h-8" />
            <span className="font-h2 text-2xl md:text-3xl font-extrabold tracking-tight text-primary">MKT Software</span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            <a href="#" className="text-primary font-bold border-b-2 border-primary py-1">Trang chủ</a>
            <a href="#features" className="text-on-surface-variant font-medium hover:text-primary transition-all">Tính năng</a>
            <a href="#pricing" className="text-on-surface-variant font-medium hover:text-primary transition-all">Bảng giá</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="hidden sm:block bg-secondary-container text-white px-6 py-2.5 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-secondary-container/20"
            >
              Đăng ký Demo
            </button>
            <button 
              className="lg:hidden p-2 text-on-surface"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        
        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-outline-variant/10 px-6 py-4 flex flex-col gap-4"
            >
              <a href="#" className="text-primary font-bold">Trang chủ</a>
              <a href="#features" className="text-on-surface-variant font-medium">Tính năng</a>
              <a href="#pricing" className="text-on-surface-variant font-medium">Bảng giá</a>
              <button 
                onClick={() => { setIsModalOpen(true); setIsMenuOpen(false); }}
                className="bg-secondary-container text-white px-6 py-3 rounded-xl font-bold w-full"
              >
                Đăng ký Demo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-gradient-to-b from-primary/20 via-primary/5 to-transparent blur-[120px] rounded-full -z-10 opacity-70"></div>
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.span 
            {...fadeIn}
            className="inline-block px-4 py-1.5 bg-primary-container/20 text-primary rounded-full font-label text-sm mb-6 border border-primary/30 uppercase tracking-widest backdrop-blur-sm"
          >
            Travel Automation 4.0
          </motion.span>
          <motion.h1 
            {...fadeIn}
            transition={{ delay: 0.1 }}
            className="font-h1 text-4xl md:text-6xl mb-6 text-on-surface max-w-4xl"
          >
            Tăng Booking Du Lịch Từ Zalo Với <span className="text-primary">Hệ Thống Marketing Tự Động</span>
          </motion.h1>
          <motion.p 
            {...fadeIn}
            transition={{ delay: 0.2 }}
            className="font-body text-lg md:text-xl text-on-surface-variant mb-10 max-w-2xl"
          >
            Giúp công ty du lịch, travel agency, tour nội địa/quốc tế thu hút khách hàng từ Zalo, chăm sóc tự động 24/7 và tăng tỉ lệ chốt tour.
          </motion.p>
          
          <motion.div 
            {...fadeIn}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-16"
          >
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-secondary-container text-white px-8 py-4 rounded-2xl font-h3 text-xl flex items-center justify-center gap-2 glowing-accent hover:scale-[1.02] transition-transform shadow-xl"
            >
              Đăng ký Demo
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-white border border-outline-variant/30 text-primary px-8 py-4 rounded-2xl font-h3 text-xl flex items-center justify-center gap-2 glass-card hover:bg-surface-bright transition-colors"
            >
              Dùng thử miễn phí
            </button>
          </motion.div>

          {/* Dashboard Visual */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative w-full max-w-5xl mx-auto"
          >
            <div className="rounded-3xl border border-primary/10 shadow-2xl overflow-hidden bg-surface-container-low p-2">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6btnccDsXTp8iLZnIh4IC_RqiTaledhX787JYG6NFJHX1puMeihSLVo3Ulps5E6bqiXiDtkWHw7gvxaFplHe0T6PnhcxbDBD5IFcWZHP2LtpV_Q3RIIVaQz5AZQ0ldWl3ngQETOxg5k9pvpBvZ7YUVffuAvnzmEEvQK-zzpznNiPSTg1rOcMktJM9SZ26vq63ysv4cSf9emZnxXXNfaqVr7kaa3FCu4jPQDZH8tsrQAATbgsK7mo6gfbNVayl7c9ZRm8Uyam74fE" 
                alt="Dashboard" 
                className="w-full rounded-2xl shadow-inner"
              />
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-10 -right-6 hidden md:block glass-card p-4 rounded-2xl border-l-4 border-primary shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Sparkles className="text-primary w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-label text-sm text-on-surface-variant">Automation Rate</p>
                  <p className="font-h3 text-xl text-primary">94.2%</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-6 hidden md:block glass-card p-4 rounded-2xl border-l-4 border-secondary-container shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary-container/10 rounded-full flex items-center justify-center">
                  <Ticket className="text-secondary-container w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-label text-sm text-on-surface-variant">New Bookings</p>
                  <p className="font-h3 text-xl text-secondary-container">+128 Tours</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-20 px-6 mesh-gradient-primary">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-h2 text-3xl md:text-4xl mb-12"
          >
            Bạn đang gặp tình trạng này?
          </motion.h2>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: <Wallet />, title: "Chạy quảng cáo tốn kém", desc: "Chi phí tìm kiếm khách hàng mới ngày càng cao nhưng không thu hồi được ROI." },
              { icon: <Clock9 />, title: "Sale chăm sóc không kịp", desc: "Khách hàng inbox lúc nửa đêm hoặc quá tải khiến nhân viên bỏ lỡ cơ hội vàng." },
              { icon: <RefreshCcwDot />, title: "Thiếu hệ thống Remarketing", desc: "Không có quy trình chăm sóc lại khách cũ, lãng phí tệp dữ liệu tiềm năng khổng lồ." },
              { icon: <TrendingDown />, title: "Tỉ lệ chốt tour thấp", desc: "Quy trình báo giá và tư vấn thủ công chậm chạp làm khách hàng mất kiên nhẫn." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                className="bg-white p-8 rounded-3xl border border-outline-variant/10 shadow-sm text-left hover:shadow-xl hover:-translate-y-1 transition-all group"
              >
                <div className="text-secondary-container mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="font-h3 text-xl mb-3">{item.title}</h3>
                <p className="text-on-surface-variant">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="features" className="py-20 px-6 bg-white relative">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-h2 text-3xl md:text-4xl mb-4">Giải pháp Zalo Marketing Automation</h2>
            <p className="text-lg text-on-surface-variant">Hệ sinh thái toàn diện được thiết kế riêng cho ngành du lịch lữ hành.</p>
          </div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { icon: <UserPlus />, title: "Thu thập khách hàng", desc: "Tự động quét và phân loại data khách hàng từ các nhóm du lịch, hội nhóm cộng đồng." },
              { icon: <Bot />, title: "Chatbot AI 24/7", desc: "Tư vấn lịch trình, gửi bảng giá tour tự động ngay khi khách hàng nhắn tin." },
              { icon: <Megaphone />, title: "Broadcast hàng loạt", desc: "Gửi thông báo khuyến mãi, voucher tour giờ chót đến hàng ngàn khách hàng chỉ với 1 click." },
              { icon: <Network />, title: "Kịch bản tự động", desc: "Chuỗi tin nhắn chăm sóc trước, trong và sau chuyến đi để tạo lòng trung thành." },
              { icon: <HistoryIcon />, title: "Remarketing thông minh", desc: "Tự động nhắc lịch, chúc mừng sinh nhật, gửi ưu đãi đặc biệt cho khách hàng cũ." },
              { icon: <Activity />, title: "Báo cáo & Đo lường", desc: "Thống kê chi tiết hiệu quả chiến dịch, tỉ lệ chuyển đổi booking theo thời gian thực." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                className="glass-card p-8 rounded-3xl border-l-4 border-primary transition-all hover:scale-[1.02] hover:bg-gradient-to-br hover:from-primary/5 hover:to-transparent"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 glowing-primary text-primary">
                  {item.icon}
                </div>
                <h3 className="font-h3 text-xl mb-4">{item.title}</h3>
                <p className="text-on-surface-variant">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-6 bg-surface-container-lowest relative overflow-hidden">
        <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-secondary-container/5 blur-[100px] rounded-full"></div>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-h2 text-3xl md:text-4xl text-center mb-16">Quy trình Zalo Marketing hoàn chỉnh</h2>
          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 timeline-line -translate-x-1/2 rounded-full opacity-30 shadow-sm"></div>
            <div className="space-y-12">
              {[
                { step: 1, title: "Thu thập Leads", desc: "Khách hàng để lại thông tin quan tâm qua Zalo QR hoặc Form.", color: "primary" },
                { step: 2, title: "Báo giá tự động", desc: "Hệ thống gửi ngay bảng giá tour và hình ảnh thực tế sau 3 giây.", color: "primary" },
                { step: 3, title: "Chatbot phân loại", desc: "Phân loại khách hàng theo nhu cầu: Tour lẻ, Tour đoàn, Cruise...", color: "primary" },
                { step: 4, title: "Chốt Booking", desc: "Sale nhận thông báo và vào chốt đơn với đầy đủ lịch sử tư vấn.", color: "secondary" }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className={`relative flex flex-col md:flex-row items-center md:justify-between group`}
                >
                  <div className={`flex items-center w-full md:w-[45%] ${idx % 2 !== 0 ? 'md:order-3' : 'mb-4 md:mb-0'}`}>
                    <div className={`glass-card p-6 rounded-3xl w-full hover:border-${item.color === 'primary' ? 'primary' : 'secondary-container'} transition-all hover:bg-${item.color === 'primary' ? 'primary' : 'secondary-container'}/5 border-l-4 border-${item.color === 'primary' ? 'primary' : 'secondary-container'}`}>
                      <h4 className={`font-h3 text-xl text-${item.color === 'primary' ? 'primary' : 'secondary-container'} mb-2`}>{item.step}. {item.title}</h4>
                      <p className="text-on-surface-variant">{item.desc}</p>
                    </div>
                  </div>
                  <div className={`absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-${item.color === 'primary' ? 'primary' : 'secondary-container'} flex items-center justify-center z-10 shadow-lg border-4 border-white`}>
                    <span className="text-white font-bold">{item.step}</span>
                  </div>
                  <div className="hidden md:block w-[45%]"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary via-on-primary-fixed-variant to-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.1)_0%,_transparent_70%)]"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="font-h2 text-3xl md:text-4xl mb-16 text-white text-center">Kết quả doanh nghiệp nhận được</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { val: "30-50%", label: "Tăng tỉ lệ Booking" },
              { val: "65%", label: "Giảm chi phí Marketing" },
              { val: "100%", label: "Khách được chăm sóc" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-[2rem] bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all"
              >
                <p className="text-5xl md:text-6xl font-h1 text-[#ffdbc8] mb-2 drop-shadow-[0_0_15px_rgba(255,219,200,0.5)]">{item.val}</p>
                <p className="text-lg text-white/90 uppercase tracking-widest font-label">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 px-6 mesh-gradient-primary">
        <div className="max-w-5xl mx-auto overflow-hidden rounded-[2.5rem] border border-outline-variant/20 shadow-2xl bg-white/30 backdrop-blur-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-gradient-to-r from-surface-container-high to-surface-container text-on-surface">
                  <th className="p-6 font-h3 text-xl border-r border-outline-variant/10">Tính năng</th>
                  <th className="p-6 font-h3 text-xl text-error border-r border-outline-variant/10">Làm thủ công</th>
                  <th className="p-6 font-h3 text-xl text-primary">Automation</th>
                </tr>
              </thead>
              <tbody className="text-lg bg-white/40">
                {[
                  { feature: "Tốc độ phản hồi", manual: "5-15 phút (hoặc lâu hơn)", auto: "Dưới 3 giây (24/7)", icon: <Zap className="w-4 h-4 inline mr-2" /> },
                  { feature: "Năng suất Sale", manual: "Chăm tối đa 30 khách/ngày", auto: "Không giới hạn khách hàng" },
                  { feature: "Độ chính xác", manual: "Dễ nhầm lẫn lịch trình/giá", auto: "Tuyệt đối theo kịch bản" },
                  { feature: "Remarketing", manual: "Hay bị bỏ quên, lãng phí", auto: "Nhắc lịch tự động hàng ngày" }
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-outline-variant/10 hover:bg-primary/5 transition-colors">
                    <td className="p-6 font-bold border-r border-outline-variant/10">{row.feature}</td>
                    <td className="p-6 border-r border-outline-variant/10 text-on-surface-variant flex items-center gap-2">
                       <XCircle className="w-5 h-5 text-error" /> {row.manual}
                    </td>
                    <td className="p-6 font-bold text-primary">
                       <div className="flex items-center gap-2">
                         <CheckCircle2 className="w-5 h-5 text-primary" />
                         {row.icon}{row.auto}
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 px-6 bg-surface-bright relative">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-h2 text-3xl md:text-4xl mb-12">Phù hợp với mọi mô hình du lịch</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { icon: <Building2 />, label: "Công ty Tour" },
              { icon: <Plane />, label: "Travel Agency" },
              { icon: <Hotel />, label: "Resorts/Hotels" },
              { icon: <PlaneTakeoff />, label: "Visa & Vé máy bay" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="flex flex-col items-center gap-4 bg-white p-8 rounded-3xl shadow-sm w-44 hover:shadow-xl hover:bg-gradient-to-t hover:from-primary/5 hover:to-transparent transition-all group"
              >
                <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <span className="font-bold">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-h2 text-3xl md:text-4xl text-center mb-12">Câu hỏi thường gặp</h2>
          <div className="space-y-4">
            {[
              { q: "Dùng phần mềm có bị khóa tài khoản Zalo không?", a: "MKT Software tuân thủ các chính sách của Zalo, sử dụng API chính thống và cơ chế gửi tin giãn cách an toàn cho tài khoản." },
              { q: "Hệ thống có hỗ trợ cài đặt kịch bản không?", a: "Có, đội ngũ chuyên gia của chúng tôi sẽ hỗ trợ bạn xây dựng bộ kịch bản tư vấn tour tối ưu nhất cho doanh nghiệp của bạn." }
            ].map((faq, idx) => (
              <div key={idx} className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10 hover:border-primary/30 transition-colors">
                <button 
                  className="flex justify-between items-center w-full font-h3 text-xl text-left"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`text-primary transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.p 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 text-on-surface-variant overflow-hidden"
                    >
                      {faq.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#003fa5] via-primary to-secondary-container -z-10"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary-container/20 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary-container/30 blur-[150px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="font-h1 text-3xl md:text-5xl mb-8 text-white drop-shadow-lg"
          >
            Đừng để khách hàng rơi vào tay đối thủ chỉ vì chăm sóc quá chậm
          </motion.h2>
          <p className="text-xl mb-12 text-white/90 font-medium">Tham gia cùng +500 doanh nghiệp lữ hành hàng đầu đã tự động hóa quy trình bán hàng trên Zalo.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-white text-primary px-10 py-5 rounded-2xl font-h3 text-xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] hover:scale-105 transition-transform active:scale-95"
            >
              Bắt đầu Demo miễn phí
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-primary/20 backdrop-blur-md border border-white/40 text-white px-10 py-5 rounded-2xl font-h3 text-xl hover:bg-white/10 transition-all"
            >
              Liên hệ tư vấn (Hotline)
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-16 bg-white border-t border-outline-variant/10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 px-6 md:px-12 max-w-7xl mx-auto">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Compass className="text-primary w-6 h-6" />
              <span className="font-h3 text-xl font-bold text-primary">MKT Software</span>
            </div>
            <p className="text-on-surface-variant">Nền tảng Marketing Automation hàng đầu cho ngành du lịch Việt Nam.</p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-on-surface">Sản phẩm</h4>
            <ul className="space-y-3 text-on-surface-variant">
              <li><a href="#" className="hover:text-primary transition-colors">MKT Zalo Auto</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">MKT CRM</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">MKT Care</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-on-surface">Hỗ trợ</h4>
            <ul className="space-y-3 text-on-surface-variant">
              <li><a href="#" className="hover:text-primary transition-colors">Hướng dẫn sử dụng</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Tài liệu API</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Chính sách bảo mật</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-on-surface">Kết nối</h4>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all cursor-pointer">
                <Mail className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all cursor-pointer">
                <Phone className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-outline-variant/10 text-center text-on-surface-variant text-sm">
          © 2024 MKT Software. Nền tảng Marketing Automation hàng đầu cho ngành du lịch.
        </div>
      </footer>
    </div>
  );
}

