"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react"
import { SiGithub, SiLinkedin } from "react-icons/si"
import { motion } from "framer-motion"
import { useState } from "react"

const EMAIL = "faustinedegaille59@gmail.com"

export function ContactWidget() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <Card className="h-full flex flex-col rounded-3xl border-white/60 bg-white/70 backdrop-blur overflow-hidden">
        <CardHeader className="shrink-0 md:px-vp md:py-vg">
          <CardTitle className="text-xl md:text-v-title">Contact</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-2 sm:gap-3 md:gap-vg flex-1 min-h-0 pt-2 pb-3 md:pt-vs md:pb-vs overflow-hidden">
          <div className="grid grid-cols-2 gap-2 md:gap-vg flex-1">
            <SocialCard
              href="https://github.com/faustinedegaille"
              label="GitHub"
              value="@faustinedegaille"
              bg="bg-black"
              icon={<SiGithub aria-hidden className="h-5 w-5 md:h-6 md:w-6 text-white" />}
            />
            <SocialCard
              href="https://www.linkedin.com/in/faustine-degaille"
              label="LinkedIn"
              value="faustine-degaille"
              bg="bg-[#3b82c4]"
              icon={<SiLinkedin aria-hidden className="h-5 w-5 md:h-6 md:w-6 text-white" />}
            />
          </div>

          {/* La carte et le bouton Copier se soulèvent ensemble au survol */}
          <motion.div className="relative shrink-0" whileHover={{ y: -4 }}>
            <SocialCard
              href={`mailto:${EMAIL}`}
              label="Email"
              value={EMAIL}
              bg="bg-neutral-100"
              icon={<Mail aria-hidden className="h-5 w-5 md:h-6 md:w-6 text-neutral-600" />}
              wide
              light
              noHover
            />
            <button
              type="button"
              onClick={copyEmail}
              aria-label={copied ? "Adresse e-mail copiée" : "Copier l'adresse e-mail"}
              className="absolute right-10 md:right-14 top-1/2 -translate-y-1/2 inline-flex h-7 md:h-8 items-center justify-center gap-1.5 rounded-full bg-white w-7 sm:w-auto sm:px-3 text-xs md:text-v-xs font-medium text-neutral-700 ring-1 ring-black/10 shadow-sm hover:bg-neutral-50 transition-colors"
            >
              {copied ? <Check aria-hidden className="h-3.5 w-3.5 text-emerald-600" /> : <Copy aria-hidden className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{copied ? "Copiée !" : "Copier"}</span>
            </button>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function SocialCard({
  href,
  label,
  value,
  bg,
  icon,
  wide,
  light,
  noHover,
}: {
  href: string
  label: string
  value: string
  bg: string
  icon: React.ReactNode
  wide?: boolean
  light?: boolean
  noHover?: boolean
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={noHover ? undefined : { y: -4 }}
      className={`relative flex ${wide ? "flex-row items-center gap-3 shrink-0 pr-[4.75rem] sm:pr-36 md:pr-40" : "flex-col justify-between h-full"} rounded-2xl p-3 md:p-vp ${light ? "text-neutral-800" : "text-white"} ${bg}`}
    >
      <div className={`absolute right-2 md:right-3 ${wide ? "top-1/2 -translate-y-1/2" : "top-2 md:top-3"} flex h-6 w-6 md:h-8 md:w-8 items-center justify-center rounded-full ${light ? "bg-neutral-800 text-white" : "bg-white/85 text-black"}`}>
        <ArrowUpRight aria-hidden className="h-3 w-3 md:h-4 md:w-4" />
      </div>

      <div className={`flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-xl ${light ? "bg-neutral-200" : "bg-white/20"} shrink-0`}>
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-base md:text-v-lg font-semibold">{label}</p>
        <p className={`${wide ? "text-[13px] sm:text-sm" : "text-sm"} md:text-v-base truncate ${light ? "text-neutral-600" : "text-white/75"}`}>
          {value}
        </p>
      </div>
    </motion.a>
  )
}
