"use client";
import Image from "next/image";
import Logo from "@/public/logo.png"; // Adjust the path as necessary
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { User } from "next-auth";
import UserTypeForm from "./UserTypeForm";
import CompanyForm from "./CompanyForm";
import JobSeekerForm from "./JobSeekerForm";

type UserSelecionType = "jobSeeker" | "company" | null;

const OnBoardingForm = () => {
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState<UserSelecionType>(null);

  const handleUserTypeSelection = (type: UserSelecionType) => {
    setUserType(type);
    setStep(2);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <UserTypeForm onSelect={handleUserTypeSelection}/>;
      case 2:
        return userType === "jobSeeker" ? (
          <JobSeekerForm/>
        ) : (
          <CompanyForm />
        );
        default:
            return null
    }
  };

  return (
    <>
      <div className="flex items-center gap-4 mb-10">
        <Image
          alt="Logo"
          src={Logo}
          className="size-12"
          width={50}
          height={50}
        />
        <h1 className="text-4xl font-bold">
          Job <span className="text-primary">Fulton</span>
        </h1>
      </div>

      <Card className="max-w-lg w-full ">
        <CardContent>
            {renderStep()}
        </CardContent>
      </Card>
    </>
  );
};

export default OnBoardingForm;
