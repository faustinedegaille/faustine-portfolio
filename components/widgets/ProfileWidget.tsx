"use client"

import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FolderOpen } from "lucide-react"

export function ProfileWidget({ onShowProjects }: { onShowProjects: () => void }) {
  return (
    <Card className="h-full flex flex-col rounded-3xl border-white/60 bg-white/70 backdrop-blur overflow-hidden">
      <CardHeader className="shrink-0 md:px-vp md:py-vg">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl md:text-v-title">Profil</CardTitle>
          <div className="flex items-center gap-1.5 md:gap-vs rounded-full border border-black/5 bg-white/60 px-2 md:px-3 py-0.5 md:py-1 text-sm md:text-v-sm">
            <span className="h-2 w-2 md:h-2.5 md:w-2.5 rounded-full bg-emerald-500" />
            Disponible · Compiègne
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 min-h-0 px-4 md:px-vp pb-3 md:pb-vs overflow-hidden">
        <div className="grid grid-cols-[90px_1fr] sm:grid-cols-[100px_1fr] md:grid-cols-[clamp(120px,12vw,220px)_1fr] gap-3 md:gap-vg h-full">
          <div className="relative min-h-30 sm:min-h-35 h-full overflow-hidden rounded-2xl md:rounded-3xl ring-1 ring-black/10">
            <Image
              src="/images/avatar.webp"
              alt="Illustration de Faustine Degaille"
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between h-full min-w-0">
            <div className="space-y-1.5 md:space-y-vs">
              <p className="text-lg sm:text-xl md:text-v-base font-semibold leading-tight">
                Développeuse front-end
                <br />
                <span className="font-normal text-black/60">Next.js · React · TypeScript</span>
              </p>

              <p className="text-xs sm:text-sm md:text-v-sm text-muted-foreground leading-snug">
                Diplômée du BUT MMI, je recherche un poste de développeuse front-end. Je développe des interfaces performantes avec Next.js et React, en m’appuyant sur une solide culture UI/UX.
              </p>

              <div className="flex flex-wrap gap-1.5 md:gap-vs pt-0.5">
                <span className="rounded-full bg-black/5 px-2 sm:px-2.5 md:px-3 py-0.5 md:py-[0.4vh] text-xs sm:text-sm md:text-v-sm font-medium">
                  Diplômée BUT MMI · IUT de Troyes
                </span>
              </div>
            </div>

            <div className="pt-3 md:pt-vs grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-vs">
              <Button
                type="button"
                size="default"
                data-skill="projets"
                onClick={onShowProjects}
                className="h-11 md:h-[5vh] md:min-h-11 w-full rounded-full text-base md:text-v-base font-semibold gap-2 border-0 shadow-none"
              >
                <FolderOpen aria-hidden className="size-4 md:size-5" />
                Mes projets
              </Button>
              <Button
                asChild
                variant="outline"
                size="default"
                className="h-11 md:h-[5vh] md:min-h-11 w-full rounded-full text-base md:text-v-base font-semibold gap-2 shadow-none"
              >
                {/* Lien <a> simple : next/link tenterait de précharger le PDF comme une page */}
                <a
                  href="/projects/CV-developpeuse.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download aria-hidden className="size-4 md:size-5" />
                  Mon CV
                </a>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
