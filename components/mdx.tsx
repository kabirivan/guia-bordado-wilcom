import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Callout } from 'fumadocs-ui/components/callout';
import type { MDXComponents } from 'mdx/types';
import {
  Fig,
  FiguraCompensacion,
  FiguraCuatroCabezas,
  FiguraDensidad,
  FiguraEstabilizadores,
  FiguraFlujoTrabajo,
  FiguraLetrasPequenas,
  FiguraLongitudPuntada,
  FiguraPuntadaRecta,
  FiguraPuntadaSatin,
  FiguraPuntadaTatami,
  FiguraPushPull,
  FiguraSecuencia,
  FiguraSolapamiento,
  FiguraSubyacentes,
} from './figuras';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Callout,
    Fig,
    FiguraCompensacion,
    FiguraCuatroCabezas,
    FiguraDensidad,
    FiguraEstabilizadores,
    FiguraFlujoTrabajo,
    FiguraLetrasPequenas,
    FiguraLongitudPuntada,
    FiguraPuntadaRecta,
    FiguraPuntadaSatin,
    FiguraPuntadaTatami,
    FiguraPushPull,
    FiguraSecuencia,
    FiguraSolapamiento,
    FiguraSubyacentes,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
