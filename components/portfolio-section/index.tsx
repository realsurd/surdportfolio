/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";
import { BsArrowReturnRight } from "react-icons/bs";

const projects = [
  {
    title: "DaoWakanda",
    description:
      " This is a decentralized autonomous organization to revolutionize engagement and participation within the Global Alogrand community through blockchain technology.",
    image:
      "https://res.cloudinary.com/du153mzwk/image/upload/v1769772429/Screenshot_673_e5temk.png",
    tags: ["HTML", "CSS", "JavaScript", "Node.js"],
    imagePosition: "left",
    url: "https://daowakanda-frontend-v2.vercel.app/",
  },
  {
    title: "ForteScrow",
    description:
      "When I'm not coding, I'm exploring new technologies, contributing to open-source projects, or engaging in continuous learning. I'm excited about the possibilities in web development and eager to",
    image:
      "https://res.cloudinary.com/du153mzwk/image/upload/v1769774012/Screenshot_674_ssdczb.png",
    tags: ["HTML", "CSS", "JavaScript", "Node.js"],
    imagePosition: "right",
    url: "https://fortescrow.vercel.app/",
  },
  {
    title: "Gruv4Creatives",
    description:
      "When I'm not coding, I'm exploring new technologies, contributing to open-source projects, or engaging in continuous learning. I'm excited about the possibilities in web development and eager to",
    image:
      "https://res.cloudinary.com/du153mzwk/image/upload/v1769774778/Screenshot_676_ba3ien.png",
    tags: ["HTML", "CSS", "JavaScript", "Node.js"],
    imagePosition: "left",
    url: "https://gruv4-creatives-v2.vercel.app/",
  },
  {
    title: "Fine Dining Restaurant",
    description:
      "When I'm not coding, I'm exploring new technologies, contributing to open-source projects, or engaging in continuous learning. I'm excited about the possibilities in web development and eager to",
    image:
      "https://res.cloudinary.com/du153mzwk/image/upload/v1769775216/Screenshot_664_bmhrvh.png",
    tags: ["HTML", "CSS", "JavaScript", "Node.js"],
    imagePosition: "right",
    url: "https://realsurd.github.io/restaurant/",
  },
];

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-16 lg:py-24 border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center gap-2 mb-12 justify-center lg:justify-start">
          <BsArrowReturnRight />
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground font-mono">
            Portfolio
          </h2>
        </div>

        <div className="space-y-12 lg:space-y-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                project.imagePosition === "right"
                  ? "lg:flex-row-reverse"
                  : "lg:flex-row"
              } gap-6 lg:gap-12 items-center`}
            >
              {/* Project Image */}
              <div className="w-full lg:w-1/2">
                <div className="rounded-xl overflow-hidden border border-border bg-card shadow-lg">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={500}
                    height={300}
                    className="w-full h-48 sm:h-64 lg:h-72 object-cover"
                  />
                </div>
              </div>

              {/* Project Info */}
              <div className="w-full lg:w-1/2 text-center lg:text-left">
                <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-4">
                  {project.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-4 justify-center lg:justify-start">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full border border-primary text-primary bg-primary/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-muted-foreground text-sm lg:text-base mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex gap-4 justify-center lg:justify-start">
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="View on GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.url}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="View live site"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Button
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 bg-transparent"
          >
            Load More Project
          </Button>
        </div>
      </div>
    </section>
  );
}
