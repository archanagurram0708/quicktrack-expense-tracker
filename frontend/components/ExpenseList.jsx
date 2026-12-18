import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/expenses";

const ExpenseList = ({ onEditComplete }) => {
  const [expenses, setExpenses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchExpenses = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Failed to fetch expenses");
      const data = await response.json();
      setExpenses(data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  useEffect(() => {
    if (editingExpense) {
      setEditingExpense((prev) => {
        const newEditing = { ...prev, ...editingExpense };
        setEditingExpense(newEditing);
        return newEditing;
      });
    }
  }, [editingExpense]);

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    onEditComplete();
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (response.ok) {
        setExpenses((prev) => prev.filter((exp) => exp._id !== id));
      } else {
        throw new Error("Failed to delete expense");
      }
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  const handleSearch = () => {
    const filtered = expenses.filter((exp) => {
      const matchesSearch = exp.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory
        ? exp.category === selectedCategory
        : true;
      return matchesSearch && matchesCategory;
    });
    setExpenses(filtered);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    handleSearch();
  };

  const handleSearchInput = (e) => {
    setSearchTerm(e.target.value);
    handleSearch();
  };

  const handleCategoryFilter = (e) => {
    setSelectedCategory(e.target.value);
    handleSearch();
  };

  const renderExpenseItem = (expense) => {
    const key = expense._id;
    return (
      <div key={key} className="expense-item">
        <div className="expense-details">
          <h3>{expense.title}</h3>
          <p>
            <strong>Amount:</strong> ${expense.amount.toFixed(2)}
            <br />
            <strong>Category:</strong> {expense.category}
            <br />
            <strong>Date:</strong> {new Date(expense.date).toLocaleDateString()}
          </p>
        </div>
        <div className="expense-actions">
          <button onClick={() => handleEdit(expense)} className="btn btn-edit">
            Edit
          </button>
          <button onClick={() => handleDelete(expense._id)} className="btn btn-delete">
            Delete
          </button>
        </div>
      </div>
    );
  };

  if (loading) return <div className="card">Loading...</div>;
  if (expenses.length === 0) return (
    <div className="card">
      <p>No expenses to display.</p>
      <p>
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={handleSearchInput}
          className="search-input"
        />
      </p>
      <p>
        <select className="category-filter" onChange={handleCategoryChange}>
          <option value="">All Categories</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Bills">Bills</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>
        </select>
      </p>
    </div>
  );

  return (
    <div className="card expense-list">
      <h2>Expenses</h2>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={handleSearchInput}
          className="search-input"
        />
        <select className="category-filter" onChange={handleCategoryChange}>
          <option value="">All Categories</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Bills">Bills</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>
        </select>
      </div>
      {expenses.length > 0 ? (
        expenses
          .filter((exp) => {
            const matchesSearch = exp.title.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory
              ? exp.category === selectedCategory
              : true;
            return matchesSearch && matchesCategory;
          })
          .map(renderExpenseItem)
        )
      ) : (
        <p>No expenses found.</p>
      )}
    </div>
  );
};

export default ExpenseList;