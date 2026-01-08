import React, { useState } from "react";
import { Button, Pagination } from "react-bootstrap";
import { Eye } from "react-bootstrap-icons";

type Props = {};

const Table = (props: Props) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [medications] = useState([
    {
      id: 1,
      status: "Chưa làm",
      instances: 0,
      date: "12/12/2025",
      doctor: "BSCKII. Nguyễn Thị Thu",
      type: "Từ trực",
    },
    {
      id: 2,
      status: "Chưa làm",
      instances: 0,
      date: "29/12/2025",
      doctor: "BSCKII. Nguyễn Thị Thu",
      type: "Thường quy",
    },
    {
      id: 3,
      status: "Chưa làm",
      instances: 0,
      date: "29/12/2025",
      doctor: "BSCKII. Nguyễn Thị Thu",
      type: "Từ trực",
    },
    {
      id: 4,
      status: "Chưa làm",
      instances: 1,
      date: "09/12/2025",
      doctor: "BSCKII. Nguyễn Thị Thu",
      type: "Từ trực",
    },
    {
      id: 5,
      status: "Chưa làm",
      instances: 0,
      date: "15/12/2025",
      doctor: "BSCKII. Nguyễn Thị Thu",
      type: "Thường quy",
    },
    {
      id: 6,
      status: "Chưa làm",
      instances: 2,
      date: "20/12/2025",
      doctor: "BSCKII. Nguyễn Thị Thu",
      type: "Thường quy",
    },
    {
      id: 7,
      status: "Chưa làm",
      instances: 0,
      date: "06/01/2026",
      doctor: "BSCKII. Nguyễn Thị Thu",
      type: "Thường quy",
    },
    {
      id: 8,
      status: "Chưa làm",
      instances: 0,
      date: "05/01/2026",
      doctor: "BSCKII. Nguyễn Thị Thu",
      type: "Từ trực",
    },
  ]);

  const filteredData = medications.filter(
    (item) =>
      item.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.date.includes(searchTerm) ||
      item.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="overflow-x-auto table-responsive table-hover">
        <table className="table w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">
                Trạng thái
              </th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">
                Số phiếu
              </th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">
                Ngày y lệnh
              </th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">
                Bác sĩ
              </th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">
                Loại
              </th>
              <th className="px-4 py-3 text-center font-semibold text-gray-600">
                Thao tác
              </th>
            </tr>
          </thead>

          <tbody>
            {currentData.map((item) => (
              <tr
                key={item.id}
                className="border-b last:border-none hover:bg-gray-50 transition"
              >
                <td className="px-4 py-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-info text-gray-700 text-xs font-medium">
                    {item.status}
                  </span>
                </td>

                <td className="px-4 py-3 text-primary">{item.instances}</td>

                <td className="px-4 py-3 text-gray-700">{item.date}</td>

                <td className="px-4 py-3 text-gray-800 font-medium">
                  {item.doctor}
                </td>

                <td className="px-4 py-3">
                  <span className="px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-xs">
                    {item.type}
                  </span>
                </td>

                <td className="px-4 py-3 text-center">
                  <Button
                    variant="success"
                    className="d-inline-flex align-items-center justify-content-center rounded-circle p-0 shadow-sm"
                    style={{ width: "36px", height: "36px" }}
                    title="Xem chi tiết"
                  >
                    <Eye size={16} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination className="d-flex justify-content-center">
          <Pagination.First />
          <Pagination.Prev />
          <Pagination.Item>{1}</Pagination.Item>
          <Pagination.Ellipsis />

          <Pagination.Item>{10}</Pagination.Item>
          <Pagination.Item>{11}</Pagination.Item>
          <Pagination.Item active>{12}</Pagination.Item>
          <Pagination.Item>{13}</Pagination.Item>
          <Pagination.Item disabled>{14}</Pagination.Item>

          <Pagination.Ellipsis />
          <Pagination.Item>{20}</Pagination.Item>
          <Pagination.Next />
          <Pagination.Last />
        </Pagination>
      </div>
    </div>
  );
};

export default Table;
