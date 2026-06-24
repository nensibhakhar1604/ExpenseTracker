import Chart from "react-apexcharts";

function ExpenseChart({ apidata }) {
  const categoryTotals = apidata.reduce((acc, cur) => {
    acc[cur.category] = (acc[cur.category] || 0) + Number(cur.amount);
    return acc;
  }, {});

  return (
    <Chart
      type="bar"
      height={300}
      series={[{ name: "Expense", data: Object.values(categoryTotals) }]}
      options={{
        xaxis: { categories: Object.keys(categoryTotals) },
        theme: { mode: "dark" },
      }}
    />
  );
}

export default ExpenseChart;
