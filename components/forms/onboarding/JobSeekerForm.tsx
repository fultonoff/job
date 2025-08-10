import { createJobSeeker } from "@/app/actions";
import { jobSeekerSchema } from "@/app/utils/zodSchema";
import { UploadButton } from "@/components/general/UploadThingReexported";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { XIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import PdfIcon from '@/public/pdf.png'; 

const JobSeekerForm = () => {
  const form = useForm<z.infer<typeof jobSeekerSchema>>({
    resolver: zodResolver(jobSeekerSchema),
    defaultValues:{
      name: '',
      about: '',
      resume: '',
    }
  })

    const [pending, setPending] = useState(false)
    async function onSubmit(data: z.infer<typeof jobSeekerSchema>) {
  
      try {
        setPending(true)
        await createJobSeeker(data);
      } catch (error) {
        if(error instanceof Error && error.message !== 'NEXT_REDIRECT') {
        console.log('Something went wrong', error);
      }
    }finally{
      setPending(false)
    }
  }

  return <Form {...form}>
    <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter your full name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        <FormField
            control={form.control}
            name="about"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Short Bio</FormLabel>
                <FormControl>
                  <Textarea placeholder="Enter your Bio" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="resume"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Resume (PDF)</FormLabel>
                <FormControl>
                  <div>
                    {field.value ? (
                      <div className="relative mb-4 w-fit">
                        <Image src={PdfIcon} alt="Pdf resume" width={100} height={100} className="w-full h-full rounded-lg object-cover" />
                        <Button size={'icon'} type="button" variant={'destructive'} className="absolute -top-2 -right-2" onClick={() => {
                          field.onChange("");
                        }}>
                          <XIcon className="size-4"/>
                        </Button>
                      </div>
                    ) : (

                      <UploadButton endpoint='resumeUploader' onClientUploadComplete={(res)=>{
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
  </Form>;
};

export default JobSeekerForm;
