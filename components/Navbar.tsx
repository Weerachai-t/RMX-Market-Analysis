import Link from "next/link";
import { Building2 } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center group-hover:bg-orange-700 transition-colors shadow-sm">
              <Building2 className="w-5 h-5 text-white" />
            </div>

            <div>
              <p className="font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                ReadyMix Directory
              </p>

              <p className="text-xs text-slate-500">
                Factory Marketplace
              </p>
            </div>
          </Link>

          {/* Menu */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link href="/" className="hover:text-orange-600 transition-colors">
              หน้าแรก
            </Link>

            <Link href="/plants" className="hover:text-orange-600 transition-colors">
              ค้นหาโรงงาน
            </Link>

            <Link href="/map" className="hover:text-orange-600 transition-colors">
              แผนที่โรงงาน
            </Link>

            <Link href="/request-quote" className="hover:text-orange-600 transition-colors">
              ขอใบเสนอราคา
            </Link>

            <Link href="/verified-plants" className="hover:text-orange-600 transition-colors">
              โรงงานมาตรฐาน
            </Link>

            <Link href="/about" className="hover:text-orange-600 transition-colors">
              เกี่ยวกับเรา
            </Link>

            <Link href="/contact" className="hover:text-orange-600 transition-colors">
              ติดต่อเรา
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            <Link
              href="/register"
              className="hidden md:inline-flex text-sm font-medium text-slate-700 hover:text-orange-600 px-3 py-2 transition-colors"
            >
              สมัครสมาชิก
            </Link>

            <Link
              href="/login"
              className="text-sm font-medium bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-xl transition-colors shadow-sm"
            >
              เข้าสู่ระบบ
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}