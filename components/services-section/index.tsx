import { BsArrowReturnRight } from "react-icons/bs";

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Crafting modern websites and apps tailored to your needs, from inception to execution.",
  },
  {
    number: "02",
    title: "Web Research",
    description:
      "Crafting modern websites and apps tailored to your needs, from inception to execution.",
  },
  {
    number: "03",
    title: "Consultancy",
    description:
      "Crafting modern websites and apps tailored to your needs, from inception to execution.",
  },
  {
    number: "04",
    title: "App Development",
    description:
      "Crafting modern websites and apps tailored to your needs, from inception to execution.",
  },
  {
    number: "05",
    title: "Web Research",
    description:
      "Crafting modern websites and apps tailored to your needs, from inception to execution.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 lg:py-24 border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-12">
          <div className="flex items-center gap-2 justify-center lg:justify-start">
            <span className="text-primary text-sm">
              <BsArrowReturnRight />
            </span>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground font-mono">
              Our Services
            </h2>
          </div>

          <p className="text-muted-foreground text-sm lg:text-base text-center lg:text-right max-w-md">
            We offer range of support towards the satisfaction of our clients.
            Here are few services to get acquainted with:
          </p>
        </div>

        <div className="space-y-0">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 py-6 border-b border-border hover:bg-card/50 transition-colors px-4 -mx-4"
            >
              <span className="text-primary font-mono text-lg sm:text-xl font-bold min-w-10">
                {service.number}
              </span>
              <h3 className="text-foreground font-semibold text-lg lg:text-xl min-w-50">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm lg:text-base">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
