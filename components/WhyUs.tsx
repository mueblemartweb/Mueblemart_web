import { HammerIcon, ClockIcon, TruckIcon } from "./icons";

const reasons = [
  {
    icon: HammerIcon,
    title: "Calidad Artesanal",
    description: "Cada pieza es elaborada con materiales de la más alta calidad y técnicas tradicionales.",
  },
  {
    icon: ClockIcon,
    title: "Tradición y Elegancia",
    description: "Diseños atemporales que combinan la elegancia con la funcionalidad moderna.",
  },
  {
    icon: TruckIcon,
    title: "Envíos Seguros",
    description: "Entrega rápida y segura a todo México con seguimiento en tiempo real.",
  },
];

export function WhyUs() {
  return (
    <section className="border-t border-navy-100 bg-cream-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center font-serif text-2xl text-navy-900 sm:text-3xl">
          Por qué MuebleMart
        </h2>
        <div className="grid gap-10 sm:grid-cols-3">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col items-center gap-3 text-center">
              <Icon className="h-8 w-8 text-copper-600" />
              <h3 className="font-serif text-lg text-navy-900">{title}</h3>
              <p className="max-w-xs text-sm text-navy-800/70">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
