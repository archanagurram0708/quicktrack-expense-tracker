import React from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryCard from "./components/SummaryCard";

const App = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>QuickTrack</h1>
        <p>Track your expenses easily</p>
      </header>
      <main className="container">
        <SummaryCard />
        <ExpenseForm />
        <ExpenseList />
      </main>
    </div>
  );
};

export default App;
