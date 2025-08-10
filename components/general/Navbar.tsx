import Link from "next/link";
import React from "react";
import { Button, buttonVariants } from "../ui/button";
import { ModeToggle } from "./ModeToggle";
import Image from "next/image";
import Logo from "@/public/logo.png"; // Adjust the path as necessary
import { auth, signOut } from "@/app/utils/auth";
import UserDropdown from "./UserDropdown";

const Navbar = async () => {
  const session = await auth();
  return (
    <nav className="flex items-center justify-between py-5">
      <Link href="/" className="text-2xl font-bold flex items-center">
        <Image src={Logo} alt="Logo" className="size-12" />
        <h1 className="text-2xl font-bold">Job</h1>
      </Link>

      {/* <div className="flex items-center gap-2">
        {session?.user ? (
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <Button>Logout</Button>
          </form>
        ) : (
          <Link href="/login" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Login
          </Link>
        )}
        <ModeToggle />
        </div> */}
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-5">
        <div>

        <ModeToggle />
        </div>
        <Link href="/post-job" className={buttonVariants({ size: "lg" })}>
          Post Job
        </Link>

        {session?.user ? (
          <UserDropdown email={session.user.email as string} name={session.user.name as string} image={session.user.image as string} />
        ) : (
          <Link href="/login" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Login
          </Link>
        )}

      </div>
    </nav>
  );
};

export default Navbar;
