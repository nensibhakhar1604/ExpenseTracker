import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { IoMdClose } from "react-icons/io";

function Form({ fetchData, closeModel, editData }) {
  const [form, setForm] = useState({
    category: "food",
    note: "",
    date: new Date(),
    amount: "",
  });

  useEffect(() => {
    if (editData) {
      setForm({
        category: editData.category || "food",
        note: editData.note || "",
        date: new Date(editData.date),
        amount: editData.amount || "",
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (date) => {
    setForm((prev) => ({ ...prev, date }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.amount) {
      toast.error("Please enter amount");
      return;
    }

    try {
      if (editData) {
        await fetch(
          `https://6a1413c96c7db8aac053c719.mockapi.io/expense/Expenses/${editData.id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
          }
        );
        toast.success("Expense updated successfully");
      } else {
        await fetch(
          "https://6a1413c96c7db8aac053c719.mockapi.io/expense/Expenses",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
          }
        );
        toast.success("Expense added successfully");
      }

      fetchData();
      closeModel();
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
    }
  };

  return (
    <div className="form-card">
      <button className="close-btn" onClick={closeModel}>
        <IoMdClose />
      </button>

      <h2 className="form-title">
        {editData ? "Edit Expense" : "Add Expense"}
      </h2>

      <form onSubmit={handleSubmit}>
        {/* Category */}
        <label>Category</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option value="food">Food</option>
          <option value="transportation">Transportation</option>
          <option value="utilities">Utilities</option>
          <option value="healthcare">HealthCare</option>
          <option value="entertainment">Entertainment</option>
          <option value="clothing">Clothing</option>
        </select>

        {/* Note */}
        <label>Note</label>
        <textarea
          name="note"
          placeholder="Add note..."
          value={form.note}
          onChange={handleChange}
        />

        {/* Date */}
        <label>Date</label>
        <DatePicker
          selected={form.date}
          onChange={handleDateChange}
          dateFormat="dd/MM/yyyy"
          className="date-input"
        />

        {/* Amount */}
        <label>Amount</label>
        <input
          type="number"
          name="amount"
          placeholder="₹ Amount"
          value={form.amount}
          onChange={handleChange}
        />

        <button type="submit" className="save-btn">
          {editData ? "Update Expense" : "Save Expense"}
        </button>
      </form>
    </div>
  );
}

export default Form;
