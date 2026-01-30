import { SiShopify, SiFacebook, SiInstagram, SiAmazon } from "react-icons/si";

const logos = [
  { name: "Shopify", icon: SiShopify },
  { name: "P&G", icon: () => <span className="text-2xl font-bold">P&G</span> },
  { name: "Facebook", icon: SiFacebook },
  { name: "Instagram", icon: SiInstagram },
  { name: "Amazon", icon: SiAmazon },
];

export function LogosSection() {
  return (
    <section className="py-12 lg:py-16 border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-50">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <logo.icon className="w-8 h-8 lg:w-10 lg:h-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
