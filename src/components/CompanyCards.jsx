import LimogesCompanyCard from "./companyCards/LimogesCompanyCard";
import BiotonixCompanyCard from "./companyCards/BiotonixCompanyCard";
import CurrentCompanyCard from "./companyCards/CurrentCompanyCard";
import LookingForCompanyCard from "./companyCards/LookingForCompanyCard";
import WebProCoderCompanyCard from "./companyCards/WebProCoderCompanyCard";
import LIASCompanyCard from "./companyCards/LIASCompanyCard";

export default function CompanyCards() {
  return (
    <div className="pt-10 flex flex-wrap gap-5 justify-start lg:justify-center w-full">

      <BiotonixCompanyCard />
      <LimogesCompanyCard />
      <WebProCoderCompanyCard />
      <LIASCompanyCard />
      
      {/*
      <hr className="w-1/2 border-t-4 border-accent rounded-xl"/>
      <CurrentCompanyCard companyName={"LIAS (ISAE-ENSMA)"}/>
      <LookingForCompanyCards weekLenght={"10"} startingDate={"13 April 2026"} endingDate={"June 2026"}/>*/}
    </div>
  );
}
