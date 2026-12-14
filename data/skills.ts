import {
  SiNextdotjs,
  SiReact,
  SiNuxtdotjs,
  SiTypescript,
  SiFigma,
  SiThreedotjs,
  SiSass,
  SiTailwindcss,
  SiCanva,
} from "react-icons/si"
import { FaBookReader } from "react-icons/fa"
import type { IconType } from "react-icons"

export type Skill = {
  icon: IconType
  title: string
  label: string
  category: "dev" | "design" | "creative"
  cta?: string
}

export const skills: Skill[] = [
  // Développement
  { icon: SiNextdotjs, title: "next.js", label: "Next.js", category: "dev", cta: "Voir les projets →" },
  { icon: SiReact, title: "react", label: "React.js", category: "dev", cta: "Voir les projets →" },
  { icon: SiTypescript, title: "typescript", label: "TypeScript", category: "dev", cta: "Voir les projets →" },
  { icon: SiNuxtdotjs, title: "nuxt", label: "Nuxt", category: "dev", cta: "Voir les projets →" },
  { icon: SiTailwindcss, title: "tailwind", label: "Tailwind CSS", category: "dev", cta: "Voir les projets →" },
  { icon: SiSass, title: "sass", label: "Sass", category: "dev", cta: "Voir les projets →" },
  { icon: SiThreedotjs, title: "threejs", label: "Three.js", category: "dev", cta: "Voir les projets →" },
  // Design d'interface
  { icon: SiFigma, title: "figma", label: "Figma", category: "design", cta: "Voir les travaux →" },
  // Outils créatifs
  { icon: SiCanva, title: "canva", label: "Canva", category: "creative", cta: "Voir les créations →" },
  { icon: FaBookReader, title: "influence-litteraire", label: "Influence littéraire", category: "creative", cta: "Découvrir →" },
]

/** Clé spéciale du focus qui affiche tous les projets de développement */
export const ALL_DEV_PROJECTS = "projets"

const tagLabels: Record<string, string> = {
  javascript: "JavaScript",
  html: "HTML",
  css: "CSS",
  ui: "UI",
  ux: "UX",
  responsive: "Responsive",
  "framer-motion": "Framer Motion",
  "api rest": "API REST",
  gsap: "GSAP",
  vite: "Vite",
  chartjs: "Chart.js",
}

/** Libellé lisible d'un tag de projet (ex. "typescript" -> "TypeScript") */
export function tagLabel(tag: string) {
  return skills.find((s) => s.title === tag)?.label ?? tagLabels[tag] ?? tag
}
