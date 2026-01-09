"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Table,
  Card,
  InputGroup,
} from "react-bootstrap";
import { Plus, Trash, Save, Calendar } from "react-bootstrap-icons";

interface YLenhItem {
  id: number;
  drugName: string;
  concentration: string;
  unit: string;
  lot: string;
  expiry: string;
  quantity: number;
  route: string;
  instruction: string;
}

const YLenhCreateForm = () => {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState("06/01/2026");
  const [items, setItems] = useState<YLenhItem[]>([
    {
      id: 1,
      drugName: "",
      concentration: "",
      unit: "Viên",
      lot: "",
      expiry: "",
      quantity: 0,
      route: "Uống",
      instruction: "",
    },
  ]);

  const handleSave = () => {
    const newPhieu = {
      id: Date.now(),
      ngay: selectedDate,
      bacSi: "BSCKII. Nguyễn Thị Thu",
      khoa: "Nội tổng hợp",
      dsThuoc: items,
    };

    const oldData = JSON.parse(
      localStorage.getItem("phieuPhatThuocList") || "[]"
    );

    // 1. Xử lý thêm y lệnh mới vào localStorage và lưu vào trong phieuPhatThuocList

    localStorage.setItem(
      "phieuPhatThuocList",
      JSON.stringify([...oldData, newPhieu])
    );

    alert("Lưu phiếu phát thuốc thành công");

    router.push("/y-lenh");
  };

  // Xử lý tác vụ thêm hàng mới trog table
  const addRow = () => {
    setItems([
      ...items,
      {
        id: Date.now(),
        drugName: "",
        concentration: "",
        unit: "Viên",
        lot: "",
        expiry: "",
        quantity: 0,
        route: "Uống",
        instruction: "",
      },
    ]);
  };

  const updateItem = (id: number, key: keyof YLenhItem, value: any) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [key]: value } : item))
    );
  };

  const removeRow = (id: number) => {
    setItems(items.filter((i) => i.id !== id));
  };

  return (
    <Container fluid className="p-4 bg-light">
      <Card className="shadow-sm border-0">
        <Card.Header className="bg-primary text-white fw-semibold">
          PHIẾU PHÁT THUỐC - NHẬP Y LỆNH
        </Card.Header>

        <Card.Body>
          {/* Thông tin chung */}
          <Row className="mb-3">
            <Col md={3}>
              <Form.Label>Ngày</Form.Label>
              <InputGroup>
                <Form.Control type="date" />
                <InputGroup.Text>
                  <Calendar />
                </InputGroup.Text>
              </InputGroup>
            </Col>

            <Col md={3}>
              <Form.Label>Bác sĩ</Form.Label>
              <Form.Control value="BSCKII. Nguyễn Thị Thu" disabled />
            </Col>

            <Col md={3}>
              <Form.Label>Khoa</Form.Label>
              <Form.Select>
                <option>Nội tổng hợp</option>
                <option>Ngoại</option>
                <option>Da liễu</option>
                <option>Răng hàm mặt</option>
                <option>Thần kinh</option>
                <option>Hô hấp</option>
                <option>Tim mạch</option>
                <option>Sản phụ</option>
                <option>Mắt</option>
                <option>Ung bướu</option>
              </Form.Select>
            </Col>
          </Row>

          {/* Bảng nhập thuốc */}
          <Table bordered size="sm" className="align-middle text-sm">
            <thead className="table-secondary text-center">
              <tr>
                <th>STT</th>
                <th>Thuốc</th>
                <th>Hàm lượng</th>
                <th>ĐVT</th>
                <th>Lô</th>
                <th>Hạn dùng</th>
                <th>Số lượng</th>
                <th>Đường dùng</th>
                <th>Cách dùng</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {items.map((item, index) => (
                <tr key={item.id}>
                  <td className="text-center">{index + 1}</td>

                  <td>
                    <Form.Control
                      size="sm"
                      placeholder="Tên thuốc"
                      value={item.drugName}
                      onChange={(e) =>
                        updateItem(item.id, "drugName", e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <Form.Control
                      size="sm"
                      placeholder="500mg"
                      value={item.concentration}
                      onChange={(e) =>
                        updateItem(item.id, "concentration", e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <Form.Select
                      size="sm"
                      value={item.unit}
                      onChange={(e) => {
                        const value = e.target.value;
                        setItems((prev) =>
                          prev.map((i) =>
                            i.id === item.id ? { ...i, unit: value } : i
                          )
                        );
                      }}
                    >
                      <option>Viên</option>
                      <option>Ống</option>
                    </Form.Select>
                  </td>

                  <td>
                    <Form.Control
                      size="sm"
                      placeholder="Lô SX"
                      value={item.lot}
                      onChange={(e) =>
                        updateItem(item.id, "lot", e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <Form.Control
                      size="sm"
                      type="date"
                      value={item.expiry}
                      onChange={(e) =>
                        updateItem(item.id, "expiry", e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <Form.Control
                      size="sm"
                      min="0"
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(item.id, "quantity", +e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <Form.Select size="sm">
                      <option>Uống</option>
                      <option>Tiêm</option>
                    </Form.Select>
                  </td>

                  <td>
                    <Form.Control
                      size="sm"
                      placeholder="Uống ngày 2 lần"
                      value={item.instruction}
                      onChange={(e) =>
                        updateItem(item.id, "instruction", e.target.value)
                      }
                    />
                  </td>

                  <td className="text-center">
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => removeRow(item.id)}
                    >
                      <Trash />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <Button variant="outline-primary" size="sm" onClick={addRow}>
            <Plus /> Thêm thuốc
          </Button>
        </Card.Body>

        <Card.Footer className="text-end">
          <Button variant="primary" onClick={handleSave}>
            <Save className="me-1" /> Lưu phiếu phát thuốc
          </Button>
        </Card.Footer>
      </Card>
    </Container>
  );
};

export default YLenhCreateForm;
