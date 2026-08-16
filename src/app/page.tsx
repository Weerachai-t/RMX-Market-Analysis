import Link from "next/link";
import {
  Building2,
  Factory,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
} from "lucide-react";

const plants = [
  {
    id: 1,
    name: "ReadyMix ราชบุรี",
    province: "ราชบุรี",
    capacity: "120,000 ลบ.ม./ปี",
    rating: 4.8,
  },
  {
    id: 2,
    name: "ReadyMix เพชรบุรี",
    province: "เพชรบุรี",
    capacity: "95,000 ลบ.ม./ปี",
    rating: 4.7,
  },
  {
    id: 3,
    name: "Concrete Plant กาญจนบุรี",
    province: "กาญจนบุรี",
    capacity: "80,000 ลบ.ม./ปี",
    rating: 4.6,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Building2 className="text-orange-600" />
            <span className="font-bold text-xl text-slate-900">
              ReadyMix Directory
            </span>
          </Link>

          {/* Navigation Menu */}
          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <Link href="/" className="hover:text-orange-600 transition-colors">
              หน้าแรก
            </Link>
            <Link href="/plants" className="hover:text-orange-600 transition-colors">
              โรงงาน
            </Link>
            <Link href="/map" className="hover:text-orange-600 transition-colors">
              แผนที่โรงงาน
            </Link>
            <Link href="/request-quote" className="hover:text-orange-600 transition-colors">
              ขอใบเสนอราคา
            </Link>
            <Link href="/contact" className="hover:text-orange-600 transition-colors">
              ติดต่อเรา
            </Link>
          </nav>

          {/* Login Button */}
          <Link
            href="/login"
            className="text-sm font-medium text-orange-600 border border-orange-600 px-4 py-2 rounded-xl hover:bg-orange-50 transition-colors"
          >
            เข้าสู่ระบบ
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-950 to-slate-900 text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            ค้นหาโรงงานคอนกรีตผสมเสร็จมาตรฐาน
          </h1>

           {/*<p className="text-lg md:text-xl text-slate-300 mb-10">
            
          </p>*/}

          <div className="bg-white rounded-2xl p-4 flex flex-col md:flex-row gap-3 max-w-4xl mx-auto shadow-xl">
            <div className="flex-1 flex items-center border border-slate-200 rounded-xl px-4 bg-slate-50">
              <Search className="text-slate-400 mr-2" />
              <input
                type="text"
                placeholder="ค้นหาชื่อโรงงาน จังหวัด หรืออำเภอ"
                className="w-full p-3 bg-transparent text-slate-900 outline-none placeholder:text-slate-400"
              />
            </div>

            <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors">
              ค้นหาโรงงาน
            </button>
          </div>
        </div>
      </section>

      {/* KPI */}
      <section className="max-w-6xl mx-auto px-6 -mt-8 relative z-10 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCard
            title="โรงงานที่ขึ้นทะเบียน"
            value="257"
            icon={<Factory size={28} />}
          />
          <StatCard
            title="Verified Plant"
            value="198"
            icon={<ShieldCheck size={28} />}
          />
          <StatCard
            title="จังหวัดที่ให้บริการ"
            value="77"
            icon={<MapPin size={28} />}
          />
          <StatCard
            title="RFQ ต่อเดือน"
            value="1,245"
            icon={<Phone size={28} />}
          />
        </div>
      </section>

      {/* Plant List */}
      <section className="max-w-6xl mx-auto px-6 py-16 w-full">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
            โรงงานแนะนำ
          </h2>

          <Link
            href="/plants"
            className="text-orange-600 hover:text-orange-700 font-medium text-sm flex items-center gap-1"
          >
            ดูทั้งหมด →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plants.map((plant) => (
            <div
              key={plant.id}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="h-48 bg-slate-200 flex items-center justify-center text-slate-400 font-medium">
                Plant Image
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck size={18} className="text-green-600" />
                  <span className="text-green-600 text-sm font-medium">
                    Verified Plant
                  </span>
                </div>

                <h3 className="font-bold text-lg text-slate-900">
                  {plant.name}
                </h3>

                <p className="text-slate-500 mt-2 text-sm">
                  📍 {plant.province}
                </p>

                <p className="text-slate-500 text-sm">
                  🚚 กำลังผลิต: {plant.capacity}
                </p>

                <div className="mt-2 text-sm font-medium text-slate-700">
                  ⭐ {plant.rating} / 5.0
                </div>

                <div className="flex gap-2 mt-5">
                  <button className="flex-1 border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl py-2 text-sm font-medium transition-colors">
                    รายละเอียด
                  </button>

                  <button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white rounded-xl py-2 text-sm font-medium transition-colors">
                    ขอใบเสนอราคา (RFQ)
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <h3 className="font-bold text-xl">
            ReadyMix Directory Marketplace
          </h3>

          <p className="text-slate-400 mt-3 text-sm">
            แพลตฟอร์มค้นหาโรงงานคอนกรีตผสมเสร็จมาตรฐานทั่วประเทศ เชื่อมโยงผู้ซื้อและผู้ผลิตอย่างมั่นใจ
          </p>

          <div className="border-t border-slate-800 mt-8 pt-6 text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2026 ReadyMix Directory Marketplace. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-slate-400">นโยบายความเป็นส่วนตัว</Link>
              <Link href="/terms" className="hover:text-slate-400">ข้อกำหนดการใช้งาน</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex justify-between items-center">
      <div>
        <p className="text-slate-500 text-sm">{title}</p>
        <h3 className="text-2xl md:text-3xl font-bold mt-1 text-slate-900">
          {value}
        </h3>
      </div>
      <div className="text-orange-600 bg-orange-50 p-3 rounded-xl">
        {icon}
      </div>
    </div>
  );
}