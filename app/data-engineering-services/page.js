import DataEngineering from "../appComponents/data-engineering/DataEngineering";
import PageLogo from "../appComponents/common/PageLogo";

export const metadata = {
  title: "Data Engineering | MINDIII",
  description:
    "Explore MINDIII's Data Engineering services. We specialize in data integration, ETL processes, and building robust data pipelines to empower your business with actionable insights. | MINDIII",
};

export default function page() {
  return (
    <div className="relative">
      <PageLogo />
      <DataEngineering />
    </div>
  );
}
