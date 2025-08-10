import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import Google from "../GoogleIcon";
import { auth, signIn } from "@/app/utils/auth";
import SubmitButton from "../general/SubmitButton";
import { GitHub } from "../GithubIcon";
import { redirect } from "next/navigation";

const LoginForm = async() => {

    const session  = await auth()

    if(session?.user){
       return redirect('/')
    }
  return (
    <div className="flex flex-col gap-6 ">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
            Log in With your Google or Github account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex flex-col gap-4">
            <form
              action={async () => {
                "use server";
                await signIn("github", { redirectTo: "/onboarding" });
              }}
            >
              {/* <Button className="w-full" variant={"outline"}>
                <GitHub />
                Login with Github
              </Button> */}

              <SubmitButton
                icon={<GitHub />}
                text="Login with Github"
                variant={"outline"}
                width="w-full"
              />
            </form>
            <form action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/onboarding" });
            }}>
              <SubmitButton
                icon={<Google className="size-4" />}
                text="Login with Google"
                variant={"outline"}
                width="w-full"
              />
            </form>
          </div>
        </CardContent>
      </Card>

      <div className="text-center text-xs text-muted-foreground text-balance">
        By clicking continue, you agree to our terms and conditions.
      </div>
    </div>
  );
};

export default LoginForm;
