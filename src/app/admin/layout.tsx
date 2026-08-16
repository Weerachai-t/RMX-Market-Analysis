import Link from "next/link";
import {
  LayoutDashboard,
  Factory,
  Users,
  Shield,
  KeyRound,
  Building2,
  ClipboardList,
  Activity,
  Database,
  ScrollText,
  Bell,
  UserCircle2,
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const menus = [
    {
      title: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Sales Volume",
      href: "/admin/sales-volume",
      icon: Factory,
    },
    {
      title: "Users",
      href: "/admin/users",
      icon: Users,
    },
    {
      title: "Roles",
      href: "/admin/roles",
      icon: Shield,
    },
    {
      title: "Permissions",
      href: "/admin/permissions",
      icon: KeyRound,
    },
    {
      title: "User Groups",
      href: "/admin/user-groups",
      icon: Building2,
    },
    {
      title: "Plant Assignment",
      href: "/admin/plant-assignment",
      icon: Factory,
    },
    {
      title: "Audit Log",
      href: "/admin/audit-log",
      icon: ClipboardList,
    },
    {
      title: "Activity Tracking",
      href: "/admin/activity-log",
      icon: Activity,
    },
    {
      title: "API Tracking",
      href: "/admin/api-log",
      icon: Database,
    },
    {
      title: "Data Access Log",
      href: "/admin/data-access-log",
      icon: ScrollText,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-white flex flex-col">
        <div className="h-20 flex items-center px-6 border-b border-slate-700">
          <div>
            <h1 className="text-xl font-bold">
              Market Analysis
            </h1>

            <p className="text-xs text-slate-400">
              Admin Portal
            </p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          {menus.map((menu) => {
            const Icon = menu.icon;

            return (
              {menu.href}
                <Icon size={20} />

                <span>{menu.title}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-700 p-4">
          <div className="text-sm text-slate-400">
            Version 1.0.0
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="h-20 bg-white border-b flex items-center justify-between px-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Administration
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative">
              <Bell size={22} />

              <span
                className="
                absolute
                -top-1
                -right-1
                h-2
                w-2
                bg-red-500
                rounded-full
              "
              />
            </button>

            <div className="flex items-center gap-3">
              <UserCircle2
                size={36}
                className="text-slate-600"
              />

              <div>
                <p className="font-medium">
                  Weerachai Areerak
                </p>

                <p className="text-xs text-slate-500">
                  Administrator
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}