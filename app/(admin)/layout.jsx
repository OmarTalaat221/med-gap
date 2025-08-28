import { Suspense } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen  ">
      <Suspense fallback={<div>Loading....</div>}>
        <Sidebar />
      </Suspense>
      <div className="flex-1 flex flex-col">
        <Suspense fallback={<div>Loading....</div>}>
          <Topbar />
        </Suspense>
        <main className="flex-1 ml-64 p-8  overflow-auto min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
          {children}
        </main>
      </div>
    </div>
  );
}
