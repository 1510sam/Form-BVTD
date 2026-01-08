"use client";
import Header from "./components/Header";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Table from "./components/Table";


export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  return (
    <div className="d-flex vh-100">
      <Sidebar open={sidebarOpen} />

      <div className="flex-fill d-flex flex-column">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        {/* content */}
        <div className="p-4">
          <Table />

        </div>
      </div>
    </div>
  );
}
