"use client";
import React from "react";
import { Button } from "../ui/button";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";

interface SubmitButtonProps {
  text: string;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | null
    | undefined;
    width?:string;
    icon?:React.ReactNode;
}

const SubmitButton = ({ text, variant, width, icon }: SubmitButtonProps) => {
  const { pending } = useFormStatus();

  return (
    <Button variant={variant} type="submit" className={width} disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="animate-spin size-4" />
          <span>Submitting...</span>
        </>
      ) : (
        <>
        {icon && <div>{icon}</div>}
        <span>{text}</span>
        </>
      )}
    </Button>
  );
};

export default SubmitButton;
