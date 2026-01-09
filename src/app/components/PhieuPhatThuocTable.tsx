import React from "react";
import { Table } from "react-bootstrap";
import { ThuocItem } from "../types/medication";

interface Props {
  title: string;
  data: ThuocItem[];
}

const formatDateVN = (dateStr?: string) => {
  if (!dateStr) return "—";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("vi-VN");
};

const PhieuPhatThuocTable: React.FC<Props> = ({ title, data }) => (
  <div className="mb-4">
    <div className="section-header">{title}</div>
    <div className="table-responsive">
      <Table className="custom-table" size="sm">
        <thead>
          <tr>
            <th style={{ width: "40px" }}>STT</th>
            <th>Thuốc</th>
            <th>Hàm lượng</th>
            <th>ĐVT</th>
            <th>Lô SX</th>
            <th>Hạn dùng</th>
            <th>Số lượng</th>
            <th>Đường dùng</th>
            <th>Cách dùng</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {data.length === 0 ? (
            <tr>
              <td colSpan={9} className="text-center text-muted">
                Chưa có thuốc trong y lệnh
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr key={index}>
                <td className="text-center">{index + 1}</td>
                <td>{item.tenThuoc}</td>
                <td>{item.hamLuong}</td>
                <td className="text-center">{item.donViTinh}</td>
                <td>{item.lo}</td>
                <td>{formatDateVN(item.hanDung)}</td>
                <td className="text-end">{item.soLuong}</td>
                <td className="text-center">{item.duongDung}</td>
                <td>{item.cachDung}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  </div>
);

export default PhieuPhatThuocTable;
