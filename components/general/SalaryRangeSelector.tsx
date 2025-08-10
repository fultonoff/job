'use client'
import React, { useState } from "react";
import { Slider } from "../ui/slider";
import { Control, useController } from "react-hook-form";
import { formatCurrency } from "@/app/utils/formatCurrency";

interface iAppProps{
    control: Control<any>
    minSalary: number
    maxSalary: number
    step: number
    cuirrency: string
}

const SalaryRangeSelector = ({ control, minSalary, maxSalary, step, cuirrency }: iAppProps) => {
    const {field: fromField} = useController({
        name: "salaryFrom",
        control,
    })
    const {field: toField} = useController({
        name: "salaryTo",
        control,
    })

    const [range, setRange]= useState<[number, number]>([
        fromField.value || minSalary,
        toField.value || maxSalary / 2
        
    ])

    function handleChange(value: number[]) {

        const newRage: [number, number] = [value[0], value[1]];
        setRange(newRage);
        fromField.onChange(newRage[0]);
        toField.onChange(newRage[1]);
      }
  return <div className="w-full space-y-4">
    <Slider onValueChange={handleChange} min={minSalary} max={maxSalary} step={step} value={range}/>
    <div className="flex justify-between">
        <span>{formatCurrency(range[0], 'USD')}</span>
        <span>{formatCurrency(range[1], 'USD')}</span>

    </div>
  </div>;
};

export default SalaryRangeSelector;
