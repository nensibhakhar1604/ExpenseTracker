import React, { useState, useEffect } from "react";
import { IoMdAdd } from "react-icons/io";
import { createPortal } from "react-dom";
import { toast } from "react-toastify";

import Form from "./Form";
import Alldata from "./Alldata";
import ExpenseChart from "./ExpenseChart";

function Modal() {
  const [isOpen, setIsOpen] = useState(false);
  const [apidata, setApiData] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [search, setSearch] = useState("");

  const fetchData = async () => {
    const res = await fetch(
      "https://6a1413c96c7db8aac053c719.mockapi.io/expense/Expenses"
    );
    const data = await res.json();
    setApiData(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredData = apidata.filter(
    (item) =>
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.note.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Expense Tracker</h1>

      {/* 🔍 SEARCH + ADD */}
      <div className="top-bar">
        <input
          type="search"
          placeholder="Search expense..."
          className="search-box"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="add-button" onClick={() => setIsOpen(true)}>
          <IoMdAdd size={22} />
          Add Expense
        </button>
      </div>

      {/* 📋 ALL EXPENSES (FIRST) */}
      <div className="card">
        <Alldata
          apidata={filteredData}
          onEdit={(item) => {
            setSelectedRecord(item);
            setIsOpen(true);
          }}
          onDelete={async (id) => {
            await fetch(
              `https://6a1413c96c7db8aac053c719.mockapi.io/expense/Expenses/${id}`,
              { method: "DELETE" }
            );
            toast.success("Deleted successfully");
            fetchData();
          }}
        />
      </div>

      {/* 📊 CHART (BOTTOM) */}
      <div className="card">
        <ExpenseChart apidata={filteredData} />
      </div>

      {/* 🪟 MODAL FORM */}
      {isOpen &&
        createPortal(
          <div className="modal-overlay">
            <div className="modal-box">
              <Form
                fetchData={fetchData}
                closeModel={() => {
                  setIsOpen(false);
                  setSelectedRecord(null);
                }}
                editData={selectedRecord}
              />
            </div>
          </div>,
          document.getElementById("model")
        )}
    </div>
  );
}

export default Modal;
