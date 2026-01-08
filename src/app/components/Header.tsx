"use client";

import { FC } from "react";
import { Navbar, Container, Button } from "react-bootstrap";
import { List } from "react-bootstrap-icons";

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (value: boolean) => void;
}

const Header: FC<HeaderProps> = (props) => {
  const { sidebarOpen, setSidebarOpen } = props;
  const handleOpenMenu = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Navbar bg="white" className="border-bottom px-3">
      <Container fluid className="d-flex align-items-center">
        <Button variant="light" onClick={handleOpenMenu}>
          <List size={20} />
        </Button>

        <h5 className="ms-3 mb-0 fw-semibold">Hệ thống Quản lý Bệnh viện TD</h5>

        <div className="ms-auto d-flex align-items-center gap-2 small text-muted">
          <span>Xin chào bác sĩ</span>
          <strong className="text-dark">BSCKII. Nguyễn Thị Thu</strong>
          <div
            className="rounded-circle bg-secondary"
            style={{ width: 32, height: 32 }}
          />
        </div>
      </Container>
    </Navbar>
  );
};

export default Header;
