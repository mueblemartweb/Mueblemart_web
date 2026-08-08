const MESSAGE = "Envíos a Todo México y Hasta 6 Meses Sin Intereses Con Tarjetas";
const base = Array.from({ length: 6 }, () => MESSAGE);
const loop = [...base, ...base];

export function PromoBar() {
  return (
    <div className="overflow-hidden bg-navy-900 py-2 text-white">
      <div className="marquee-track flex w-max items-center gap-3 whitespace-nowrap text-xs tracking-wide">
        {loop.map((text, i) => (
          <span key={i} className="flex items-center gap-3">
            {text}
            <span aria-hidden="true" className="text-white/40">
              •
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
