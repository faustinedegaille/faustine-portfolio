"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { ProfileWidget } from "@/components/widgets/ProfileWidget";
import { SkillsWidget } from "@/components/widgets/SkillsWidget";
import { ContactWidget } from "@/components/widgets/ContactWidget";
import { FocusWidget } from "@/components/widgets/FocusWidget";
import { ExperienceWidget } from "@/components/widgets/ExperienceWidget";
import { ALL_DEV_PROJECTS, skills } from "@/data/skills";
import { projects } from "@/data/projects";

/*
 * Navigation par hash : "#competence" (vue focus) ou "#competence/projet".
 * Chaque niveau ouvert ajoute une entrée d'historique avec sa profondeur
 * (1 = vue, 2 = projet) : le bouton Retour du navigateur remonte d'un niveau,
 * et fermer revient en arrière dans l'historique au lieu de l'empiler.
 */
const VALID_FOCUS = new Set([...skills.map((s) => s.title), ALL_DEV_PROJECTS]);
const VALID_PROJECTS = new Set(projects.map((p) => p.id));

type HistoryState = { depth: number } | null;

function parseHash(hash: string) {
  const [skill, project] = decodeURIComponent(hash.replace(/^#/, "")).split("/");
  if (!skill || !VALID_FOCUS.has(skill)) return { skill: null, project: null };
  return { skill, project: project && VALID_PROJECTS.has(project) ? project : null };
}

function getRoute() {
  const { skill, project } = parseHash(window.location.hash);
  return skill ? (project ? `${skill}/${project}` : skill) : "";
}

function subscribeToHash(callback: () => void) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

const notify = () => window.dispatchEvent(new PopStateEvent("popstate"));
const depth = () => (window.history.state as HistoryState)?.depth ?? 0;

export default function Home() {
  const route = useSyncExternalStore(subscribeToHash, getRoute, () => "");
  const [focusSkill, projectId] = route ? route.split("/") : [null, null];
  const lastSkill = useRef<string | null>(null);

  // Arrivée directe sur un lien (#competence ou #competence/projet) :
  // on reconstruit l'historique accueil -> vue -> projet pour que Retour reste dans le site.
  useEffect(() => {
    if (window.history.state?.depth !== undefined) return;
    const { skill, project } = parseHash(window.location.hash);
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, "", base);
    if (skill) {
      window.history.pushState({ depth: 1 }, "", `#${skill}`);
      if (project) window.history.pushState({ depth: 2 }, "", `#${skill}/${project}`);
    }
    notify();
  }, []);

  const handleOpenFocus = useCallback((skill: string) => {
    window.history.pushState({ depth: 1 }, "", `#${skill}`);
    notify();
    // Sur mobile la vue focus remplace la grille : on remonte pour la voir
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleOpenProject = useCallback((skill: string, id: string) => {
    window.history.pushState({ depth: 2 }, "", `#${skill}/${id}`);
    notify();
  }, []);

  const handleCloseProject = useCallback(() => {
    if (depth() === 2) return window.history.back();
    const { skill } = parseHash(window.location.hash);
    window.history.replaceState({ depth: 1 }, "", skill ? `#${skill}` : window.location.pathname);
    notify();
  }, []);

  const handleCloseFocus = useCallback(() => {
    const d = depth();
    if (d > 0) return window.history.go(-d);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    notify();
  }, []);

  // Au retour à l'accueil, on rend le focus clavier au bouton qui avait ouvert la vue
  useEffect(() => {
    if (focusSkill) {
      lastSkill.current = focusSkill;
      return;
    }
    if (!lastSkill.current) return;
    const trigger = document.querySelector<HTMLElement>(`[data-skill="${lastSkill.current}"]`);
    trigger?.focus({ preventScroll: false });
    lastSkill.current = null;
  }, [focusSkill]);

  return (
    <main
      className={`min-h-dvh md:h-dvh bg-[#f6f7fb] px-3 md:px-vp py-4 md:py-vpage md:overflow-hidden${focusSkill ? " cursor-pointer" : ""}`}
      onClick={focusSkill ? handleCloseFocus : undefined}
    >
      <div className={`mx-auto flex h-full max-w-6xl flex-col gap-3 md:gap-vg${focusSkill ? " cursor-default" : ""}`} onClick={(e) => e.stopPropagation()}>
        <header className="shrink-0">
          <p className="text-sm md:text-v-sm text-muted-foreground">
            Portfolio
          </p>
          <h1>
            <button
              type="button"
              onClick={handleCloseFocus}
              className="text-3xl md:text-v-h1 font-bold leading-tight tracking-tight hover:opacity-70 transition-opacity"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Faustine Degaille
            </button>
          </h1>
          <p className="text-base md:text-v-base text-muted-foreground">
            Développeuse front-end · Diplômée du BUT MMI · Basée à Compiègne
          </p>
        </header>

        <section className="grid flex-1 grid-cols-1 auto-rows-auto md:grid-cols-2 md:grid-rows-2 gap-3 md:gap-vg md:min-h-0 pb-4 md:pb-0">
          {focusSkill ? (
            <div className="col-span-1 md:col-span-2 md:row-span-2 h-[calc(100dvh-11rem)] min-h-[28rem] md:h-full md:min-h-0">
              <FocusWidget
                key={focusSkill}
                skill={focusSkill}
                projectId={projectId}
                onOpenProject={(id) => handleOpenProject(focusSkill, id)}
                onCloseProject={handleCloseProject}
                onClose={handleCloseFocus}
              />
            </div>
          ) : (
            <>
              <div className="md:h-full md:min-h-0">
                <ProfileWidget onShowProjects={() => handleOpenFocus(ALL_DEV_PROJECTS)} />
              </div>
              <div className="md:h-full md:min-h-0">
                <ExperienceWidget />
              </div>
              <div className="md:h-full md:min-h-0">
                <SkillsWidget onCtaClick={handleOpenFocus} />
              </div>
              <div className="md:h-full md:min-h-0">
                <ContactWidget />
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
