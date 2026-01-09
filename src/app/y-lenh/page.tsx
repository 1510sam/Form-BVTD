"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Table,
  Card,
  Badge,
  InputGroup,
  Accordion,
  Nav,
  Tab,
} from "react-bootstrap";
import {
  Search,
  Plus,
  Trash,
  Save,
  Printer,
  FileEarmarkText,
  CheckCircle,
  XCircle,
  Calendar,
} from "react-bootstrap-icons";
//import phieuData from "../data/phieu-phat-thuoc.json";
import PhieuPhatThuocTable from "../components/PhieuPhatThuocTable";

import { PhieuPhatThuoc, ThuocItem } from "../types/medication";

interface MedicationItem {
  id: number;
  stt: number;
  drugName: string;
  activeIngredient: string;
  concentration: string;
  unit: string;
  registrationNumber: string;
  lotNumber: string;
  quantity: number;
  dosage: number;
  route: string;
  instruction: string;
}
type Props = {};

const YLenhPage: React.FC = (props: Props) => {
  const [selectedDate, setSelectedDate] = useState("06/01/2026");
  const [showAllKhoa, setShowAllKhoa] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(
    "BSCKII. Nguyễn Thị Thu"
  );
  const [phieuList, setPhieuList] = useState<PhieuPhatThuoc[]>([]);

  useEffect(() => {
    // 2. Lấy phieuPhatThuocList từ localStorage.getItem và lưu trong rawData
    const rawData = JSON.parse(
      localStorage.getItem("phieuPhatThuocList") || "[]"
    );
    setPhieuList(rawData);
  }, []);

  const [thuoc, setThuoc] = useState<MedicationItem[]>([
    {
      id: 1,
      stt: 1,
      drugName: "Acid tranexamic",
      activeIngredient: "Tranexamic acid",
      concentration: "500mg",
      unit: "Viên",
      registrationNumber: "191127",
      lotNumber: "011124",
      quantity: 1.0,
      dosage: 0.0,
      route: "Uống",
      instruction: "Uống ngày 1 lần, lần 1 Viên",
    },
    {
      id: 2,
      stt: 2,
      drugName: "Augmentin",
      activeIngredient: "Amoxicilin + acid clavulanic",
      concentration: "625mg tablets",
      unit: "Viên",
      registrationNumber: "120426",
      lotNumber: "SW8R",
      quantity: 2.0,
      dosage: 0.0,
      route: "Uống",
      instruction: "Uống ngày 2 lần, lần 1 Viên",
    },
  ]);

  // Lọc doctor
  const groupedByDoctor = phieuList.reduce((acc: any, phieu) => {
    const key = phieu.bacSi?.hoTen || "Không rõ bác sĩ";

    if (!acc[key]) acc[key] = [];

    acc[key].push(phieu);
    return acc;
  }, {});

  const [detailMedications] = useState([
    {
      id: "AUGM01",
      name: "Augmentin",
      activeIngredient: "Amoxicilin + acid clavulanic",
      concentration: "625mg tablets",
      unit: "Viên",
      quantity: 1.0,
      date: "06/01/2026 09:35",
    },
  ]);

  return (
    <>
      <style jsx global>{`
        body {
          background-color: #f0f2f5;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
        }

        .page-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 1.5rem 0;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .main-card {
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          margin-bottom: 1.5rem;
          border: none;
        }

        .section-header {
          background: linear-gradient(to right, #f8f9fa, #e9ecef);
          padding: 0.75rem 1rem;
          border-radius: 8px 8px 0 0;
          font-weight: 600;
          color: #495057;
          border-bottom: 2px solid #dee2e6;
          margin: -1rem -1rem 1rem -1rem;
        }

        .patient-info-box {
          background: #f8f9fa;
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1rem;
          border-left: 4px solid #667eea;
        }

        .info-label {
          font-weight: 600;
          color: #495057;
          margin-right: 0.5rem;
        }

        .info-value {
          color: #212529;
        }

        .custom-table {
          margin-bottom: 0;
        }

        .custom-table thead th {
          background: linear-gradient(to bottom, #f8f9fa, #e9ecef);
          font-weight: 600;
          color: #495057;
          font-size: 0.85rem;
          padding: 0.75rem 0.5rem;
          border: 1px solid #dee2e6;
          white-space: nowrap;
          text-align: center;
          vertical-align: middle;
        }

        .custom-table tbody td {
          padding: 0.5rem;
          vertical-align: middle;
          border: 1px solid #dee2e6;
          font-size: 0.9rem;
        }

        .custom-table tbody tr {
          transition: background-color 0.2s;
        }

        .custom-table tbody tr:hover {
          background-color: #f8f9fa;
        }

        .custom-table tbody tr.selected {
          background-color: #fff3cd;
        }

        .action-icons {
          display: flex;
          gap: 0.25rem;
          justify-content: center;
        }

        .icon-btn {
          width: 28px;
          height: 28px;
          padding: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          transition: all 0.2s;
        }

        .icon-btn:hover {
          transform: translateY(-2px);
        }

        .status-icon {
          width: 20px;
          height: 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .toolbar {
          background: #ffffff;
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
        }

        .prescription-number {
          font-size: 1.1rem;
          font-weight: 600;
          color: #667eea;
        }

        .tab-custom .nav-link {
          color: #495057;
          font-weight: 500;
          border: none;
          border-bottom: 3px solid transparent;
          transition: all 0.3s;
        }

        .tab-custom .nav-link.active {
          color: #667eea;
          border-bottom-color: #667eea;
          background: transparent;
        }

        .tab-custom .nav-link:hover {
          border-bottom-color: #b8c2f0;
        }

        .doctor-select {
          border-left: 4px solid #28a745;
          padding-left: 1rem;
        }

        .expandable-row {
          background: #fefefe;
        }

        .nested-table {
          margin: 0.5rem 0;
          font-size: 0.85rem;
        }

        .nested-table th {
          background: #e9ecef;
          padding: 0.5rem;
          font-weight: 600;
        }

        .nested-table td {
          padding: 0.5rem;
        }

        .highlight-cell {
          background: #fff3cd !important;
        }

        .form-control:focus,
        .form-select:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
        }

        .btn-primary-custom {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          color: white;
          font-weight: 500;
          padding: 0.5rem 1.5rem;
          border-radius: 6px;
          transition: all 0.3s;
        }

        .btn-primary-custom:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }
      `}</style>

      {/* Header */}
      <div className="page-header">
        <Container fluid>
          <Row className="align-items-center">
            <Col>
              <h4 className="mb-0">
                <FileEarmarkText className="me-2" />
                Phát thuốc bệnh nhân
              </h4>
            </Col>
            <Col xs="auto">
              <Badge bg="light" text="dark" className="me-2">
                <Calendar className="me-1" />
                {selectedDate}
              </Badge>
              <Badge bg="success">
                <CheckCircle className="me-1" />
                Hoạt động
              </Badge>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <Row className="align-items-center">
          <Col md={3}>
            <Form.Group>
              <Form.Label className="small fw-semibold mb-1">Ngày:</Form.Label>
              <InputGroup size="sm">
                <Form.Control
                  type="date"
                  value="2026-01-06"
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
                <Button variant="outline-primary" size="sm">
                  <Search />
                </Button>
              </InputGroup>
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Check
              type="checkbox"
              label="Tất cả khoa"
              checked={showAllKhoa}
              onChange={(e) => setShowAllKhoa(e.target.checked)}
              className="mt-4"
            />
          </Col>
          <Col md={7} className="text-end">
            <Link href={"/tao-y-lenh"}>
              <Button variant="success" size="sm" className="me-2">
                <Plus className="me-1" /> Thêm
              </Button>
            </Link>
            <Button variant="primary" size="sm" className="me-2">
              <Save className="me-1" /> Lưu
            </Button>
            <Button variant="info" size="sm" className="me-2">
              <Printer className="me-1" /> In
            </Button>
            <Button variant="danger" size="sm">
              <Trash className="me-1" /> Xóa
            </Button>
          </Col>
        </Row>
      </div>

      {/* Sidebar - Danh sách bác sĩ */}
      <Row>
        <Col md={3}>
          <Card className="main-card">
            <Card.Body>
              <Form.Control
                type="text"
                placeholder="Nhập giá trị cần tìm..."
                size="sm"
                className="mb-3"
              />
              <div className="d-flex justify-content-between align-items-center mb-2">
                <small className="fw-semibold">Số</small>
                <small className="fw-semibold">Bác sĩ</small>
              </div>
              <div className="border rounded">
                <div className="doctor-select p-2 bg-light">
                  <div className="d-flex justify-content-between">
                    <Badge bg="secondary">0</Badge>
                    <span className="small">{selectedDoctor}</span>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Main Content */}
        <Col md={9}>
          <Card className="main-card">
            <Card.Body>
              <Tab.Container defaultActiveKey="prescription">
                <Nav variant="tabs" className="tab-custom mb-3">
                  <Nav.Item>
                    <Nav.Link eventKey="prescription">
                      <FileEarmarkText className="me-1" />
                      Phát thuốc
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="history">Thực hiện y lệnh</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="treatment">Tờ điều trị</Nav.Link>
                  </Nav.Item>
                </Nav>

                <Tab.Content>
                  <Tab.Pane eventKey="prescription">
                    {/* Y lệnh Section */}
                    <div className="mb-4">
                      <Accordion defaultActiveKey="0">
                        <Accordion.Item eventKey="0">
                          <Accordion.Header>
                            <div className="w-100 d-flex justify-content-between align-items-center pe-3">
                              <span className="prescription-number">
                                ▼ Y lệnh: Phiếu lãnh thuốc lần 1
                              </span>
                              <div className="action-icons">
                                <span className="status-icon text-success">
                                  <CheckCircle />
                                </span>
                              </div>
                            </div>
                          </Accordion.Header>
                          <Accordion.Body className="p-0">
                            <div className="table-responsive">
                              <Table className="custom-table" size="sm">
                                <thead>
                                  <tr>
                                    <th style={{ width: "40px" }}>STT</th>
                                    <th style={{ width: "150px" }}>Thuốc</th>
                                    <th style={{ width: "180px" }}>
                                      Hoạt chất
                                    </th>
                                    <th style={{ width: "100px" }}>
                                      Hàm lượng
                                    </th>
                                    <th style={{ width: "60px" }}>ĐVT</th>
                                    <th style={{ width: "100px" }}>Hạn dùng</th>
                                    <th style={{ width: "80px" }}>Lô SX</th>
                                    <th style={{ width: "80px" }}>Số lượng</th>
                                    <th style={{ width: "80px" }}>Đã phát</th>
                                    <th style={{ width: "80px" }}>C...</th>
                                    <th style={{ width: "100px" }}>
                                      Đường dùng
                                    </th>
                                    <th>Cách dùng</th>
                                    <th style={{ width: "80px" }}>
                                      <div className="action-icons">
                                        <CheckCircle className="text-success" />
                                        <XCircle className="text-danger" />
                                      </div>
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {thuoc.map((med, index) => (
                                    <React.Fragment key={med.id}>
                                      <tr
                                        className={
                                          index === 1 ? "selected" : ""
                                        }
                                      >
                                        <td className="text-center">
                                          {med.stt}
                                        </td>
                                        <td
                                          className={
                                            index === 1 ? "highlight-cell" : ""
                                          }
                                        >
                                          {med.drugName}
                                        </td>
                                        <td>{med.activeIngredient}</td>
                                        <td className="text-end">
                                          {med.concentration}
                                        </td>
                                        <td className="text-center">
                                          {med.unit}
                                        </td>
                                        <td className="text-center">
                                          {med.registrationNumber}
                                        </td>
                                        <td className="text-center">
                                          {med.lotNumber}
                                        </td>
                                        <td className="text-end">
                                          {med.quantity.toFixed(3)}
                                        </td>
                                        <td className="text-end">
                                          {med.dosage.toFixed(3)}
                                        </td>
                                        <td>...</td>
                                        <td className="text-center">
                                          {med.route}
                                        </td>
                                        <td>{med.instruction}</td>
                                        <td>
                                          <div className="action-icons">
                                            <CheckCircle className="text-success" />
                                            <CheckCircle className="text-success" />
                                          </div>
                                        </td>
                                      </tr>
                                    </React.Fragment>
                                  ))}
                                </tbody>
                              </Table>
                            </div>
                          </Accordion.Body>
                        </Accordion.Item>
                      </Accordion>
                    </div>

                    {/* Detail Table Section */}
                    <div className="mt-4">
                      <div className="section-header">Chi tiết thuốc</div>
                      <div className="table-responsive">
                        <Table
                          className="custom-table nested-table"
                          size="sm"
                          bordered
                        >
                          <thead>
                            <tr>
                              <th style={{ width: "40px" }}>
                                <div className="action-icons">
                                  <Button
                                    variant="link"
                                    size="sm"
                                    className="p-0 text-secondary"
                                  >
                                    <FileEarmarkText />
                                  </Button>
                                  <Button
                                    variant="link"
                                    size="sm"
                                    className="p-0 text-danger"
                                  >
                                    <Trash />
                                  </Button>
                                  <Button
                                    variant="link"
                                    size="sm"
                                    className="p-0 text-primary"
                                  >
                                    <Printer />
                                  </Button>
                                </div>
                              </th>
                              <th style={{ width: "60px" }}>Ký</th>
                              <th style={{ width: "60px" }}>Hủy</th>
                              <th style={{ width: "60px" }}>In</th>
                              <th style={{ width: "80px" }}>Mã</th>
                              <th style={{ width: "150px" }}>Thuốc</th>
                              <th style={{ width: "180px" }}>Hoạt chất</th>
                              <th style={{ width: "100px" }}>Hàm lượng</th>
                              <th style={{ width: "60px" }}>ĐVT</th>
                              <th style={{ width: "80px" }}>Số lượng</th>
                              <th style={{ width: "100px" }}>Ghi chú</th>
                              <th>Ngày</th>
                              <th style={{ width: "80px" }}>
                                <div className="action-icons">
                                  <CheckCircle className="text-success" />
                                  <CheckCircle className="text-success" />
                                </div>
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {detailMedications.map((med) => (
                              <tr key={med.id}>
                                <td className="text-center">
                                  <Button
                                    variant="link"
                                    size="sm"
                                    className="p-0"
                                  >
                                    ▼
                                  </Button>
                                </td>
                                <td className="text-center">
                                  <CheckCircle className="text-success" />
                                </td>
                                <td className="text-center">—</td>
                                <td className="text-center">—</td>
                                <td>{med.id}</td>
                                <td>{med.name}</td>
                                <td>{med.activeIngredient}</td>
                                <td className="text-end">
                                  {med.concentration}
                                </td>
                                <td className="text-center">{med.unit}</td>
                                <td className="text-end">
                                  {med.quantity.toFixed(3)}
                                </td>
                                <td>—</td>
                                <td>{med.date}</td>
                                <td>
                                  <div className="action-icons">
                                    <CheckCircle className="text-success" />
                                    <CheckCircle className="text-success" />
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </div>
                    </div>
                  </Tab.Pane>

                  <Tab.Pane eventKey="history">
                    <div className="mb-3 patient-info-box">
                      <div>
                        <span className="info-label">Ngày:</span>
                        <span className="info-value">{selectedDate}</span>
                      </div>
                      <div>
                        <span className="info-label">Bác sĩ:</span>
                        <span className="info-value">{selectedDoctor}</span>
                      </div>
                    </div>

                    {Object.entries(groupedByDoctor).map(
                      ([doctorName, phieuGroup]: any, groupIndex) => {
                        // Gom toàn bộ thuốc của các y lệnh của bác sĩ này
                        const allThuoc: ThuocItem[] = phieuGroup.flatMap(
                          (phieu: any) =>
                            phieu.dsThuoc.map((item: any) => ({
                              tenThuoc: item.drugName,
                              hamLuong: item.concentration,
                              donViTinh: item.unit,
                              lo: item.lot,
                              hanDung: item.expiry,
                              soLuong: item.quantity,
                              duongDung: item.route,
                              cachDung: item.instruction,
                            }))
                        );

                        return (
                          <PhieuPhatThuocTable
                            key={groupIndex}
                            // title={`Phiếu phát thuốc – BS. ${doctorName}`}
                            data={allThuoc}
                          />
                        );
                      }
                    )}
                  </Tab.Pane>

                  <Tab.Pane eventKey="treatment">
                    <div className="text-center text-muted py-5">
                      <FileEarmarkText size={48} className="mb-3 opacity-50" />
                      <p>Chưa có dữ liệu tờ điều trị</p>
                    </div>
                  </Tab.Pane>
                </Tab.Content>
              </Tab.Container>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default YLenhPage;
