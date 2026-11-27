import CompanyCard from "./CompanyCard";
import { companies } from "../constants";

export default function CompanyCards() {
  return (
    <div className="flex w-full flex-wrap items-stretch justify-center gap-5 pt-10">
      {companies.map((company) => (
        <CompanyCard key={company.id} company={company} />
      ))}
    </div>
  );
}