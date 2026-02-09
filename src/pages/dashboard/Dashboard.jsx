import SummaryBar from "./SummaryBar";
import AssetCard from "./AssetCard";
import MonthlyProfitLoss from "./MonthlyProfitLoss";
import DailyDashboard from "./DailyDashboard";

import DonutChart from "../../components/common/charts/DonutChart";
import { Card } from "primereact/card";

import {
  commodityData,
  stockData,
  mutualFundData,
  debtFundData,
  overallData,
} from "./mockData";

const Dashboard = () => {
  return (
    <div className="p-3">

      {/* Top summary */}
      <SummaryBar />

      {/* Asset allocation row */}
      <div className="grid">
        <div className="col-12 md:col-3">
          <AssetCard title="Commodity" {...commodityData} />
        </div>

        <div className="col-12 md:col-3">
          <AssetCard title="Stocks" {...stockData} />
        </div>

        <div className="col-12 md:col-3">
          <AssetCard title="Mutual Fund" {...mutualFundData} />
        </div>

        <div className="col-12 md:col-3">
          <AssetCard title="Debt Fund" {...debtFundData} />
        </div>
      </div>

      {/* Overall allocation + Monthly P/L */}
      <div className="grid mt-3">
        <div className="col-12 md:col-6">
          <Card title="Overall Allocation" style={{ minHeight: "420px" }}>
            <div style={{ height: "320px" }}>
              <DonutChart {...overallData} />
            </div>
          </Card>
        </div>

        <div className="col-12 md:col-6">
          <Card title="Month Wise Profit / Loss" style={{ minHeight: "420px" }}>
            <MonthlyProfitLoss />
          </Card>
        </div>
      </div>

      {/* Daily dashboard (table + horizontal bars) */}
      <DailyDashboard />

    </div>
  );
};

export default Dashboard;
