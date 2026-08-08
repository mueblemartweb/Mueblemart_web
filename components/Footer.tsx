import Image from "next/image";
import Link from "next/link";
import { FacebookIcon } from "./icons";

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61551398474229&locale=es_LA";

export function Footer() {
  return (
    <footer className="border-t border-navy-100 bg-cream-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:grid-cols-2 lg:px-8">
        <div>
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Mueblería Mueble-Mart"
              width={280}
              height={212}
              className="h-32 w-auto"
            />
          </Link>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-navy-900">Síguenos</h3>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Síguenos en Facebook"
            className="inline-flex text-navy-800 hover:text-copper-600"
          >
            <FacebookIcon className="h-5 w-5" />
          </a>
        </div>
      </div>

      <div className="border-t border-navy-100 px-4 py-4 text-center text-xs text-navy-800/60 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} MuebleMart. Todos los derechos reservados.
      </div>
    </footer>
  );
}
