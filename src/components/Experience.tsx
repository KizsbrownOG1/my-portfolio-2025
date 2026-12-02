import { Card } from "@/components/ui/card";
import { Briefcase, GraduationCap, BookOpen } from "lucide-react";

const Experience = () => {
  const experiences = [
  {
    type: "work",
    title: "Software Engineer",
    organization: "JT Rides (HOP Mobile Transport Limited)",
    period: "",
    description:
      "Develop and maintain transportation and ride-hailing software systems. Build REST APIs, fleet management features, and responsive interfaces using Java, Spring Boot, React.js, and TypeScript. Manage AWS-hosted applications, TMS, VSS, dashcam, and QR-code systems. Develop CMS functionality, integrate third-party services, and support cloud infrastructure, deployments, and production troubleshooting.",
  },
  {
    type: "work",
    title: "Full Stack Developer",
    organization: "Bigfix Integrated Technologies (Hybrid)",
    period: "",
    description:
      "Contributed to the development and maintenance of enterprise ERP applications used by over 500 employees. Designed, developed, documented, and tested 40+ RESTful APIs using Laravel and PostgreSQL. Built responsive frontend interfaces using React.js. Improved existing systems, including a school management platform. Reduced API response time by 35% through database optimization. Collaborated with cross-functional teams through Agile development, code reviews, and production deployments.",
  },
  {
    type: "work",
    title: "Full Stack Developer",
    organization: "KornerSpot (Remote - Contract, Part-Time)",
    period: "",
    description:
      "Developed and maintained a Nigerian online dating platform. Implemented AI-powered profile recommendation and messaging features. Integrated email marketing and affiliate management systems. Built real-time application features to improve user engagement. Integrated third-party APIs and collaborated with remote teams using Git-based development workflows. Participated in debugging and production issue resolution.",
  },
  {
    type: "education",
    title: "HND in Computer Science",
    organization: "Lagos State Polytechnic",
    period: "2022 - 2024",
    description:
      "Focused on software engineering, algorithms, and web development.",
  },
  {
    type: "training",
    title: "Software Engineering Training",
    organization: "Hantek Digital Consult",
    location: "Lagos",
    period: "2021 - 2023",
    description:
      "Completed hands-on training in software development, covering web development, backend integration, and project-based application building.",
  },
];

  const getIcon = (type: string) => {
    switch (type) {
      case "work":
        return <Briefcase className="text-accent-foreground" size={24} />;
      case "education":
        return <GraduationCap className="text-accent-foreground" size={24} />;
      case "training":
        return <BookOpen className="text-accent-foreground" size={24} />;
      default:
        return null;
    }
  };

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="experience-header text-4xl font-bold mb-4 text-center">
            Experience & Education
          </h2>
          <div className="h-1 w-20 bg-gradient-accent mx-auto mb-12"></div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-accent hidden md:block"></div>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="experience-item relative">
                  <div className="flex items-start gap-4">
                    <div className="hidden md:flex w-16 h-16 rounded-full bg-gradient-accent items-center justify-center flex-shrink-0 relative z-10">
                      {getIcon(exp.type)}
                    </div>
                    <Card className="flex-1 p-6 hover:shadow-card transition-shadow">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <h3 className="text-xl font-semibold">{exp.title}</h3>
                        <span className="text-sm text-muted-foreground">{exp.period}</span>
                      </div>
                      <p className="text-accent font-medium mb-2">{exp.organization}</p>
                      <p className="text-muted-foreground">{exp.description}</p>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
