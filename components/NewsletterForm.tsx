"use client";

export function NewsletterForm() {
  return (
    <form className="mb-4 flex" onSubmit={(e) => e.preventDefault()}>
      <input
        type="email"
        placeholder="Tu correo"
        className="w-full min-w-0 border border-navy-100 bg-white px-3 py-2 text-sm outline-none"
      />
      <button
        type="submit"
        className="shrink-0 bg-copper-600 px-4 text-sm text-white hover:bg-copper-700"
      >
        Suscribirse
      </button>
    </form>
  );
}
