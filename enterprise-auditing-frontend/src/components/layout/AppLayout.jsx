import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-[#08090c] text-slate-100">

      <Sidebar />

      <div className="ml-64 min-h-screen">

        <Topbar />

        <main className="px-8 py-8">
          <Outlet />
        </main>

      </div>

    </div>
  );
}