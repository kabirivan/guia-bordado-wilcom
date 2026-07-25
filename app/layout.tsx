import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata } from 'next';
import { Fraunces, Newsreader, IBM_Plex_Mono } from 'next/font/google';
import './global.css';
import { appName } from '@/lib/shared';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  variable: '--font-heading',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://bordado.allient.xyz'),
  title: {
    template: `%s | ${appName}`,
    default: appName,
  },
  description:
    'Guía en español de digitizado de bordado comercial con Wilcom EmbroideryStudio.',
};

// Traducciones de la interfaz de Fumadocs UI al español.
// Las claves provienen del tipo `Translations` de fumadocs-ui.
const translations: Record<string, string> = {
  'Search(search trigger)': 'Buscar',
  'Search(search dialog)': 'Buscar',
  'No results found(search dialog)': 'No se encontraron resultados',
  'Close Search(search dialog)(aria-label)': 'Cerrar búsqueda',
  'Open Search(search trigger)(aria-label)': 'Abrir búsqueda',
  'On this page(table of contents)': 'En esta página',
  'No Headings(table of contents)': 'Sin encabezados',
  'Table of Contents(inline table of contents)': 'Tabla de contenidos',
  'Next Page(pagination)': 'Página siguiente',
  'Previous Page(pagination)': 'Página anterior',
  'Last updated on(page footer)': 'Última actualización',
  'Edit on GitHub(edit page)': 'Editar en GitHub',
  'Copy Markdown(page actions)': 'Copiar Markdown',
  'View as Markdown(page actions)': 'Ver como Markdown',
  'Open in GitHub(page actions)': 'Abrir en GitHub',
  'Open(page actions)': 'Abrir',
  'Page Not Found(404 not found page)': 'Página no encontrada',
  'Back to Home(404 not found page)': 'Volver al inicio',
  'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)':
    'La página que buscas pudo haber sido eliminada, cambió de nombre o no está disponible temporalmente.',
  'Choose a language(language switcher)': 'Elegir idioma',
  'Choose a language(language switcher)(aria-label)': 'Elegir idioma',
  'Toggle Theme(theme switcher)(aria-label)': 'Cambiar tema',
  'Light(theme switcher)(aria-label)': 'Claro',
  'Dark(theme switcher)(aria-label)': 'Oscuro',
  'System(theme switcher)(aria-label)': 'Sistema',
  'Open Sidebar(aria-label)': 'Abrir barra lateral',
  'Close Sidebar(aria-label)': 'Cerrar barra lateral',
  'Open Sidebar(sidebar)(aria-label)': 'Abrir barra lateral',
  'Close Sidebar(sidebar)(aria-label)': 'Cerrar barra lateral',
  'Collapse Sidebar(sidebar)(aria-label)': 'Colapsar barra lateral',
  'Show Sidebar(sidebar)': 'Mostrar barra lateral',
  'Hide Sidebar(sidebar)': 'Ocultar barra lateral',
  'Toggle Menu(home layout header)(aria-label)': 'Abrir menú',
  'Copy Text(code block)(aria-label)': 'Copiar',
  'Copied Text(code block)(aria-label)': 'Copiado',
  'Copy Anchor Link(heading anchor)(aria-label)': 'Copiar enlace',
  'Copy Link(accordion)(aria-label)': 'Copiar enlace',
  'Close Banner(banner)(aria-label)': 'Cerrar aviso',
  displayName: 'Español',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${fraunces.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex flex-col min-h-screen">
        <RootProvider i18n={{ locale: 'es', translations }}>
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
