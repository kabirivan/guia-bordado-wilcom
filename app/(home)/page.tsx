import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col justify-center items-center text-center flex-1 px-4">
      <h1 className="text-3xl font-bold mb-4">Guía de Bordado</h1>
      <p className="text-fd-muted-foreground max-w-xl mb-6">
        Digitizado de bordado comercial con Wilcom EmbroideryStudio: puntadas,
        compensación, subyacentes, densidad y producción en máquina de 4
        cabezas y 15 agujas.
      </p>
      <Link
        href="/docs"
        className="rounded-lg bg-fd-primary px-4 py-2 font-medium text-fd-primary-foreground"
      >
        Ir a la guía
      </Link>
    </div>
  );
}
