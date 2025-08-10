import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import arcjetLogo from "@/public/arcjet.jpg";
import inngestLogo from "@/public/inngest-locale.png";
import Image from "next/image";
import MainLayout from "../(mainLayout)/layout";
import CreateJobForm from "@/components/forms/CreateJobForm";

const copmpanyLogos = [
  {
    id: 0,
    name: "Arcjet",
    logo: arcjetLogo,
  },
  {
    id: 1,
    name: "Inngest",
    logo: inngestLogo,
  },
  {
    id: 2,
    name: "Arcjet",
    logo: arcjetLogo,
  },
  {
    id: 4,
    name: "Inngest",
    logo: inngestLogo,
  },
  {
    id: 6,
    name: "Arcjet",
    logo: arcjetLogo,
  },
  {
    id: 5,
    name: "Inngest",
    logo: inngestLogo,
  },
];

const testimonials = [
  {
    quote:
      "Fultonjob has been a game-changer for our hiring process. The quality of candidates is unmatched.",
    author: "John Doe",
    company: "Tech Solutions Inc.",
    id: 1,
  },
  {
    quote:
      "We've seen a significant improvement in our hiring efficiency since using Fultonjob.",
    author: "John Doe",
    company: "Tech Solutions Inc.",
    id: 2,
  },
  {
    quote:
      "Fultonjob's platform is intuitive and easy to use. It has streamlined our recruitment process.",
    author: "John Doe",
    company: "Tech Solutions Inc.",
    id: 3,
  },
];
const stats = [
  {
    value: "10K+",
    label: "Mothly active job seekers",
    id: 0,
  },
  {
    value: "48h",
    label: "Avarage time to hire ",
    id: 1,
  },
  {
    value: "95%",
    label: "Employer satisfaction rate",
    id: 2,
  },
  {
    value: "500+",
    label: "Complany hiring remotely",
    id: 3,
  },
];
const page = () => {
  return (
    <MainLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-5 container mx-auto">
        <CreateJobForm/>

        <div className="col-span-1">
          <Card className="">
            <CardHeader>
              <CardTitle className="text-xl">
                Trusted by Industry Leaders
              </CardTitle>
              <CardDescription>
                Join thousands of companies that trust us to find the best
                talent.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Company logos */}

              <div className="grid grid-cols-3 gap-4">
                {copmpanyLogos.map((logo) => (
                  <div
                    key={logo.id}
                    className="flex flex-col items-center justify-center"
                  >
                    <Image
                      src={logo.logo}
                      alt={logo.name}
                      className="w-16 h-16 rounded-lg opacity-75 transition-opacity hover:opacity-100"
                    />
                    <span className="text-sm font-medium text-gray-500">
                      {logo.name}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {/* Testimonials */}
                {testimonials.map((testimonial, index) => (
                  <blockquote
                    key={testimonial.id}
                    className="border-l-2 border-primary pl-4"
                  >
                    <p className="text-xs text-muted-foreground italic">
                      "{testimonial.quote}"
                    </p>
                    <footer className="mt-2 text-sm font-medium">
                      - {testimonial.author}, {testimonial.company}
                    </footer>
                  </blockquote>
                ))}
              </div>
              {/* We will render stats here */}

              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat)=>{
                  return(
                    <div key={stat.id} className="rounded-lg p-4 bg-muted">
                      <h4 className="text-2xl font-bold">{stat.value}</h4>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default page;
