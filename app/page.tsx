import { Github, Sparkles, Wand2 } from "lucide-react";
import { SketchButton } from "@/components/ui/sketch-button";
import { SketchInput } from "@/components/ui/sketch-input";
import {
  SketchCard,
  SketchCardContent,
  SketchCardHeader,
  SketchCardTitle,
} from "@/components/ui/sketch-card";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="container mx-auto max-w-5xl px-6 pt-24 pb-16">
        <div className="flex flex-col items-center gap-8 text-center">
          <span className="font-handwritten text-lg text-muted-foreground">
            ~ portfolios dibujados a mano ~
          </span>

          <h1 className="font-handwritten text-6xl leading-tight md:text-7xl">
            Convertí tu GitHub en un{" "}
            <span className="marker-underline">portfolio</span>
          </h1>

          <p className="max-w-2xl text-lg text-muted-foreground">
            Pegá tu username de GitHub y generamos un portfolio único, con
            estética de cuaderno de bocetos. Listo en segundos.
          </p>

          {/* GitHub username form */}
          <form className="flex w-full max-w-xl flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Github
                strokeWidth={1.5}
                className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              />
              <SketchInput
                placeholder="tu-username"
                aria-label="GitHub username"
                className="pl-12"
              />
            </div>
            <SketchButton type="submit" variant="accent" size="lg">
              <Wand2 strokeWidth={1.5} className="size-5" />
              Generar mi portfolio
            </SketchButton>
          </form>
        </div>
      </section>

      {/* Preview cards */}
      <section className="container mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-12 text-center font-handwritten text-4xl">
          Algunos ejemplos
        </h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <SketchCard rotate="left">
            <SketchCardHeader>
              <Sparkles strokeWidth={1.5} className="size-6 text-accent-foreground" />
              <SketchCardTitle>@octocat</SketchCardTitle>
            </SketchCardHeader>
            <SketchCardContent>
              Portfolio minimalista con timeline de contribuciones y proyectos
              destacados.
            </SketchCardContent>
          </SketchCard>

          <SketchCard rotate="right">
            <SketchCardHeader>
              <Sparkles strokeWidth={1.5} className="size-6 text-accent-foreground" />
              <SketchCardTitle>@torvalds</SketchCardTitle>
            </SketchCardHeader>
            <SketchCardContent>
              Showcase de repos top con métricas reales y stack technologies.
            </SketchCardContent>
          </SketchCard>

          <SketchCard rotate="left">
            <SketchCardHeader>
              <Sparkles strokeWidth={1.5} className="size-6 text-accent-foreground" />
              <SketchCardTitle>@gaearon</SketchCardTitle>
            </SketchCardHeader>
            <SketchCardContent>
              Layout editorial con writeups, talks y enlaces a artículos.
            </SketchCardContent>
          </SketchCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-dashed border-foreground/30">
        <div className="container mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <p className="font-handwritten text-lg">sketch-template</p>
          <p className="text-sm text-muted-foreground">
            hecho con lápiz 2B + papel crema
          </p>
        </div>
      </footer>
    </main>
  );
}
