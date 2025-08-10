import { Button } from "@/components/ui/button";
import { Building2, UserRound } from "lucide-react";
import React from "react";

type UserSelecionType = "jobSeeker" | "company";

interface UserSelctionProps {
  onSelect: (type: UserSelecionType) => void;
}

const UserTypeForm = ({onSelect}: UserSelctionProps) => {
  return (
    <div className="space-y-8 pt-5">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Welcome! Let's get started</h2>
        <p className="text-muted-foreground">
          Choose how you would like to use Job Fulton
        </p>
      </div>

      <div className="grid gap-4">
        <Button
          variant={"outline"}
          className="w-full h-auto p-6 items-center gap-4 border-2 transition-all duration-200 hover:bg-primary/5 hover:border-primary"
          onClick={() => onSelect("company")}
        >
          <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Building2 className="size-6 text-primary" />
          </div>
          <div className="text-left">
            <h3 className="text-lg font-semibold">Company / Organisation</h3>
            <p>Post jobs and find exceptional talents</p>
          </div>
        </Button>
        <Button
          variant={"outline"}
          className="w-full h-auto p-6 items-center gap-4 border-2 transition-all duration-200 hover:bg-primary/5 hover:border-primary"
          onClick={() => onSelect("jobSeeker")}
        >
          <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
            <UserRound className="size-6 text-primary" />
          </div>
          <div className="text-left">
            <h3 className="text-lg font-semibold">Job Seeker</h3>
            <p>Find your dream job and apply for it</p>
          </div>
        </Button>
      </div>
    </div>
  );
};

export default UserTypeForm;
