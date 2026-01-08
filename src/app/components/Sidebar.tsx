"use client";

import { FC, ReactNode } from "react";
import Link from "next/link";
import { Button } from "react-bootstrap";
import {
  FileEarmarkText,
  Gear,
  BarChart,
  PcDisplay,
  Pen,
  Search,
  Book,
} from "react-bootstrap-icons";

interface MenuItem {
  name: string;
  icon: ReactNode;
}

interface SidebarProps {
  open: boolean;
}

const menuItems: MenuItem[] = [
  { name: "Bệnh Án", icon: <FileEarmarkText /> },
  { name: "Chức Năng Hỗ Trợ Bệnh Án", icon: <Gear /> },
  { name: "Báo Cáo", icon: <BarChart /> },
  { name: "Hồ Sơ Bệnh Án Điện Tử", icon: <PcDisplay /> },
  { name: "Chữ Ký Số", icon: <Pen /> },
  { name: "Tra Cứu BHXH", icon: <Search /> },
  { name: "Hướng Dẫn Sử Dụng", icon: <Book /> },

];

const Sidebar: FC<SidebarProps> = ({ open }) => {
  return (
    <div
      className="bg-white border-end overflow-hidden"
      style={{
        width: open ? 260 : 0,
        transition: "width 0.3s",
      }}
    >
      <div className="p-3">
        <div className="d-flex align-items-center gap-2 mb-4">
          <div
            className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold"
            style={{ width: 40, height: 40 }}
          >
            H
          </div>
          <span className="fw-semibold">Hệ thống</span>
        </div>

        {menuItems.map((item, index) => (
          <Button
            key={index}
            variant="light"
            className="w-100 text-start mb-1 d-flex align-items-center gap-2"
          >
            {item.icon}
            {item.name}
          </Button>
        ))}
        <Link className="d-flex justify-content-center my-3" href={"/y-lenh"}>
            <button type="button" className="btn btn-primary">
              Trang y lệnh thuốc
            </button>
          </Link>
      </div>
    </div>
  );
};

export default Sidebar;
