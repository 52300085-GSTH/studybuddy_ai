import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-8">
      <main className="max-w-4xl w-full text-center space-y-12">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-full text-sm font-bold border border-emerald-100 dark:border-emerald-900/50">
            <Sparkles size={16} /> AI-Powered Study Assistant
          </div>
          <h1 className="text-7xl font-black tracking-tight text-zinc-900 dark:text-white leading-[1.1]">
            Học thông minh hơn với <br />
            <span className="text-emerald-500">StudyBuddy AI</span>
          </h1>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Hệ thống đối soát tri thức giúp bạn tìm ra những lỗ hổng trong bài giảng so với đề cương chính thức. Đừng để kỳ thi làm bạn bất ngờ.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link
            href="/dashboard"
            className="px-10 py-5 bg-zinc-900 dark:bg-emerald-600 text-white rounded-full font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-emerald-500/20"
          >
            Bắt đầu ngay
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white font-bold transition-colors"
          >
            Tìm hiểu thêm &rarr;
          </a>
        </div>

        <div className="pt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="w-12 h-12 bg-rose-500/10 text-rose-500 rounded-2xl flex items-center justify-center font-bold">1</div>
            <h3 className="font-bold text-lg">Tìm lỗ hổng</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">AI so sánh Syllabus và Slide để tìm ra những kiến thức bạn còn thiếu.</p>
          </div>
          <div className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-2xl flex items-center justify-center font-bold">2</div>
            <h3 className="font-bold text-lg">Lộ trình 7 ngày</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">Tạo kế hoạch học tập chi tiết để lấp đầy khoảng trống kiến thức.</p>
          </div>
          <div className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center font-bold">3</div>
            <h3 className="font-bold text-lg">Bảo mật & Tốc độ</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">Xử lý dữ liệu trực tiếp trên trình duyệt, không cần tải file lên server.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
