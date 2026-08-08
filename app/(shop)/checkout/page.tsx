import Link from "next/link";

export const metadata = {
  title: "Checkout | Mueblería Mueble-Mart",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <h1 className="font-serif text-2xl text-navy-900">El pago en línea llega pronto</h1>
      <p className="mt-4 text-sm leading-relaxed text-navy-800/70">
        Estamos preparando la integración de pagos para que puedas completar tu compra
        directamente aquí. Mientras tanto, contáctanos para confirmar tu pedido.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block bg-navy-800 px-6 py-3 text-sm font-medium text-white hover:bg-navy-900"
      >
        Seguir Comprando
      </Link>
    </div>
  );
}
