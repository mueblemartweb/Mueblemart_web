export const metadata = {
  title: "Contacto | Mueblería Mueble-Mart",
};

export default function ContactoPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <h1 className="font-serif text-2xl text-navy-900">Contacto</h1>
      <p className="mt-4 text-sm leading-relaxed text-navy-800/70">
        ¿Tienes dudas sobre un pedido? Escríbenos a{" "}
        <a href="mailto:contacto@mueblemart.com" className="text-copper-600 hover:underline">
          contacto@mueblemart.com
        </a>
        .
      </p>
    </div>
  );
}
