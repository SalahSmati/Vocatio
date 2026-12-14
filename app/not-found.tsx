import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-page section flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h1>Seite nicht gefunden</h1>
      <p className="mt-4 max-w-xl text-muted">
        Die gesuchte Seite ist nicht verfügbar. Bitte nutzen Sie die Navigation oder kehren Sie zur Startseite zurück.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Zur Startseite
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
