import React from "react";

const SummaryCard = () => {
  // Placeholder - will be enhanced after fetching real data
  return (
    <section className="card summary-card">
      <h2>Summary</h2>
      <div className="summary-metrics">
        <div className="metric">
          <p>Total Spent</p>
          <p>$0.00</p>
        </div>
        <div className="metric">
          <p>Number of Expenses</p>
          <p>0</p>
        </div>
      </div>
    </section>
  );
};

export default SummaryCard;