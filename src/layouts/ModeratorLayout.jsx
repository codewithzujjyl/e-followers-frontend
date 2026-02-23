import { Outlet } from "react-router-dom";
import ModeratorSidebar from "../components/moderator/ModeratorSidebar";
import Navbar from "../components/common/Navbar";

export default function ModeratorLayout() {
  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <ModeratorSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}