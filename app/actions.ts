"use server";

import z from "zod";
import { requireUser } from "./utils/requireUser";
import {companySchema, jobSeekerSchema } from "./utils/zodSchema";
import { prisma } from "./utils/db";
import { redirect } from "next/navigation";
import arcjet, { shield, detectBot } from "./utils/arcjet";
import { request } from "@arcjet/next";

const aj = arcjet
.withRule(
  shield({
    mode: "LIVE",
  })
).withRule(
  detectBot({
    mode: "LIVE",
    allow: [],
  })
)
  
export async function createCompany(data: z.infer<typeof companySchema>) {
  const session = await requireUser();

  const req = await request()

  const decision = await aj.protect(req)

  if(decision.isDenied()) {
    throw new Error("Request denied");
  }



  

  const validateData = companySchema.parse(data);

  await prisma.user.update({
    where: {
      id: session.id,
    },
    data: {
      onBoardingCompleted: true,
      userType: "COMPANY",
      Company: {
        create: {
          ...validateData,
        },
      },
    },
  });

  return redirect("/");
}


export async function createJobSeeker(data: z.infer<typeof jobSeekerSchema>) {
  const session = await requireUser();

  const req = await request()

  const decision = await aj.protect(req)

  if(decision.isDenied()) {
    throw new Error("Request denied");
  }


  
  const validateData = jobSeekerSchema.parse(data);

  await prisma.user.update({
    where: {
      id: session.id,
    },
    data: {
      onBoardingCompleted: true,
      userType: "JOB_SEEKER",
      JobSeeker: {
        create: {
          ...validateData,
        },
      },
    },
    include: {
      Company: true,
    },
});

return redirect("/");
}