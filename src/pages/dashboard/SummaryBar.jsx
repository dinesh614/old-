import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { summaryData } from "./mockData";

const SummaryBar = () => (
  <Card className="mb-3">
  <div className="grid align-items-center">
    <div className="col-6 text-green-600 font-bold text-lg">
      Remaining: ₹60000
    </div>
    <div className="col-4 text-red-500 font-bold text-lg">
      Used: ₹40000
    </div>
    <div className="col-2 text-right">
      <Button label="Add Fund" />
    </div>
  </div>
</Card>

);

export default SummaryBar;
