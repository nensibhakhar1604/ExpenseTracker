import React from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaEdit } from "react-icons/fa";

function Alldata({ apidata, onEdit, onDelete }) {
  const totalAmount = apidata.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  return (
    <div className="table-container">
      <h2 className="section-title">All Expenses</h2>

      <table className="modern-table">
        <thead>
          <tr>
            <th>id</th>
            <th>Category</th>
            <th>Note</th>
            <th>Date</th>
            <th>Amount (₹)</th>
            <th className="action-col">Actions</th>
          </tr>
        </thead>

        <tbody>
          {apidata.length === 0 ? (
            <tr>
              <td colSpan="6" className="no-data">
                No expenses found
              </td>
            </tr>
          ) : (
            apidata.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td className="capitalize">{item.category}</td>
                <td className="note-cell">{item.note}</td>
                <td>{item.date}</td>
                <td className="amount-cell">₹ {item.amount}</td>

                <td className="action-col">
                  <button
                    className="icon-btn edit"
                    onClick={() => onEdit(item)}
                    title="Edit"
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="icon-btn delete"
                    onClick={() => onDelete(item.id)}
                    title="Delete"
                  >
                    <RiDeleteBin6Line />
                  </button>
                </td>
              </tr>
            ))
          )}

          {apidata.length > 0 && (
            <tr className="total-row">
              <td colSpan="4">Total</td>
              <td className="amount-cell">₹ {totalAmount}</td>
              <td></td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Alldata;
