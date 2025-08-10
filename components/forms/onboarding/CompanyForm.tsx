'use state'
import { countryList } from "@/app/utils/countriesList";
import { companySchema } from "@/app/utils/zodSchema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
} from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { SelectValue } from "@radix-ui/react-select";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import ReactCountryFlag from "react-country-flag";
import { Textarea } from "@/components/ui/textarea";
import { UploadButton } from "@/components/general/UploadThingReexported";
import { createCompany } from "@/app/actions";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { XIcon } from "lucide-react";

const CompanyForm = () => {
  const form = useForm<z.infer<typeof companySchema>>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      name: "",
      location: "",
      about: "",
      logo: "",
      website: "",
      xAccount: "",
    },
  });

  const [pending, setPending] = useState(false)
  async function onSubmit(data: z.infer<typeof companySchema>) {

    try {
      setPending(true)
      await createCompany(data);
    } catch (error) {
      if(error instanceof Error && error.message !== 'NEXT_REDIRECT') {
      console.log('Something went wrong', error);
    }
  }finally{
    setPending(false)
  }
}
  return (
    <Form {...form}>
      <form action="" className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company Name</FormLabel>
                <FormControl>
                  <Input placeholder="Company Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company Location</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Location" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Worldwide</SelectLabel>
                      <SelectItem value="worldwide">
                        {" "}
                        <span>🌍</span> <span>Worldwide / Remote</span>
                      </SelectItem>
                    </SelectGroup>
                    <SelectGroup>
                      <SelectLabel>Location</SelectLabel>
                      {countryList.map((country) => {
                        console.log(country.code);

                        return (
                          <SelectItem key={country.code} value={country.code}>
                            <ReactCountryFlag countryCode={country.code} svg />
                            <span className="pl-1">{country.name}</span>
                          </SelectItem>
                        );
                      })}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Website</FormLabel>
                <FormControl>
                  <Input placeholder="https://your-company.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
            <FormField
            control={form.control}
            name="xAccount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>X (Twitter) Account</FormLabel>
                <FormControl>
                  <Input placeholder="@your-company" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
            <FormField
            control={form.control}
            name="about"
            render={({ field }) => (
              <FormItem>
                <FormLabel>About</FormLabel>
                <FormControl>
                  <Textarea placeholder="Tell us about your company..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
            <FormField
            control={form.control}
            name="logo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company Logo</FormLabel>
                <FormControl>
                  <div>
                    {field.value ? (
                      <div className="relative mb-4 w-fit">
                        <Image src={field.value} alt="company logo" width={100} height={100} className="w-full h-full rounded-lg object-cover" />
                        <Button size={'icon'} type="button" variant={'destructive'} className="absolute -top-2 -right-2" onClick={() => {
                          field.onChange("");
                        }}>
                          <XIcon className="size-4"/>
                        </Button>
                      </div>
                    ) : (

                      <UploadButton endpoint='imageUploader' onClientUploadComplete={(res)=>{
                        field.onChange(res[0].url);
                      }}
                      onUploadError={(err)=>{
                        console.log(err);
                      }}
                      className="ut-button:bg-primary border-primary ut-allowed-content:text-muted-foreground ut-button:text-white ut-button:hover:bg-primary/90 ut-label:text-muted-foreground"
                      />

                    )}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button className="w-full" type="submit" disabled={pending}>
            {pending ? "Submitting..." : "Continue"}
          </Button>
      </form>
    </Form>
  );
};

export default CompanyForm;
