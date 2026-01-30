import {
  SiTailwindcss,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiVuedotjs,
  SiGithub,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { BsArrowReturnRight } from "react-icons/bs";

const skills = [
  { name: "VSCode", icon: VscVscode },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "React", icon: SiReact },
  { name: "Vue.js", icon: SiVuedotjs },
  { name: "GitHub", icon: SiGithub },
];

export function SkillsSection() {
  return (
    <section className="py-16 lg:py-24 border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="flex items-center gap-2 justify-center lg:justify-start">
            <span className="text-primary text-sm">
              <BsArrowReturnRight />
            </span>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground font-mono">
              Top Skills
            </h2>
          </div>

          <p className="text-muted-foreground text-sm lg:text-base text-center lg:text-left max-w-md">
            My utilizing tools to create tech-savvy and user-friendly software
            interfaces.
          </p>
        </div>

        <div className="flex flex-wrap justify-center lg:justify-start gap-4 lg:gap-6 mt-8 lg:mt-12">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border bg-card transition-all ${
                index === 0
                  ? "border-[#0065A9] hover:bg-[#0065A9]/10"
                  : index === 2
                    ? "border-[#3178C6] hover:bg-[#3178C6]/10"
                    : index === 3
                      ? "border-[#F0DB4F] hover:bg-[#F0DB4F]/10"
                      : index === 4
                        ? "border-[#007ACC] hover:bg-[#007ACC]/10"
                        : index === 5
                          ? "border-[#39A072] hover:bg-[#39A072]/10"
                          : "border-border hover:border-primary"
              }`}
            >
              <skill.icon
                className={`w-5 h-5 transition-colors ${
                  index === 0
                    ? "text-[#0065A9]"
                    : index === 2
                      ? "text-[#3178C6]"
                      : index === 3
                        ? "text-[#F0DB4F]"
                        : index === 4
                          ? "text-[#007ACC]"
                          : index === 5
                            ? "text-[#39A072]"
                            : "text-primary"
                }`}
                style={
                  index === 0
                    ? { color: "#0065A9" }
                    : index === 2
                      ? { color: "#3178C6" }
                      : index === 3
                        ? { color: "#F0DB4F" }
                        : index === 4
                          ? { color: "#007ACC" }
                          : index === 5
                            ? { color: "#39A072" }
                            : undefined
                }
              />
              <span className="text-foreground text-sm">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
