import { Card } from "primereact/card";
import DonutChart from "../../components/common/charts/DonutChart";

const AssetCard = ({ title, labels, values }) => {
  return (
    <Card
      title={title}
      className="h-full"
      style={{ minHeight: "360px" }}
    >
      <DonutChart labels={labels} values={values} />
    </Card>
  );
};

export default AssetCard;
