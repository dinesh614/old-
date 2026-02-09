import { Card } from "primereact/card";
import DailyBarChart from "../../components/common/charts/DailyBarChart";
import { dailyDashboard } from "./mockData";

const DailyDashboard = () => {
  const { capital, previousClosing, metrics } = dailyDashboard;

  return (
    <Card title="Daily Dashboard" className="mt-3">
      <div className="grid">

        {/* LEFT SIDE – Numbers */}
        <div className="col-12 md:col-4">
          <div className="text-sm line-height-3">
            <div><b>Capital:</b> ₹{capital}</div>
            <div><b>Previous Closing Bal:</b> ₹{previousClosing}</div>
            <hr />

            <div>Opening Balance (Current Day): ₹{metrics.openingBalance}</div>
            <div>Today Buy: ₹{metrics.todayBuy}</div>
            <div>Today Sell: ₹{metrics.todaySell}</div>
            <div>Today Profit: ₹{metrics.todayProfit}</div>
            <div>Today Loss: ₹{metrics.todayLoss}</div>
          </div>
        </div>

        {/* RIGHT SIDE – Chart */}
        <div className="col-12 md:col-8">
          <DailyBarChart data={metrics} />
        </div>

      </div>
    </Card>
  );
};

export default DailyDashboard;
