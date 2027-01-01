"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from "lucide-react";
import {
  categoryFilters,
  projects,
  siteInfo,
  type Project,
  type ProjectCategory,
} from "@/data/content";
import Button from "@/components/Button";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SampleNotice from "@/components/SampleNotice";
import SectionHeading from "@/components/SectionHeading";

type FilterId = "all" | ProjectCategory;

const formatNumber = new Intl.NumberFormat("bn-BD");

function isValidFilter(value: string | null): value is FilterId {
  return categoryFilters.some((filter) => filter.id === value);
}

function syncProjectUrl(slug: string | null, imageIndex = 0) {
  const url = new URL(window.location.href);
  if (slug) {
    url.searchParams.set("project", slug);
    if (imageIndex > 0) {
      url.searchParams.set("img", String(imageIndex + 1));
    } else {
      url.searchParams.delete("img");
    }
  } else {
    url.searchParams.delete("project");
    url.searchParams.delete("img");
  }
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<FilterId>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("cat");
    if (isValidFilter(category)) setActiveCategory(category);

    const slug = params.get("project");
    if (slug) {
      const project = projects.find((item) => item.slug === slug);
      if (project) {
        const requestedImg = Number(params.get("img")) - 1;
        const clamped =
          Number.isInteger(requestedImg) && requestedImg > 0 && requestedImg < project.gallery.length
            ? requestedImg
            : 0;
        setGalleryIndex(clamped);
        setSelectedProject(project);
      }
    }
  }, []);

  const chooseCategory = (category: FilterId) => {
    setActiveCategory(category);
    const url = new URL(window.location.href);
    if (category === "all") {
      url.searchParams.delete("cat");
    } else {
      url.searchParams.set("cat", category);
    }
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  };

  const openProject = (project: Project) => {
    setGalleryIndex(0);
    setSelectedProject(project);
    syncProjectUrl(project.slug);
  };

  const closeProject = () => {
    setSelectedProject(null);
    syncProjectUrl(null);
  };

  const visibleProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const currentProjectIndex = selectedProject
    ? projects.findIndex((project) => project.slug === selectedProject.slug)
    : -1;

  const goToProject = (offset: number) => {
    if (currentProjectIndex < 0) return;
    const nextIndex =
      (currentProjectIndex + offset + projects.length) % projects.length;
    openProject(projects[nextIndex]);
  };

  const goToGallery = (offset: number) => {
    if (!selectedProject) return;
    const total = selectedProject.gallery.length;
    const next = (galleryIndex + offset + total) % total;
    setGalleryIndex(next);
    syncProjectUrl(selectedProject.slug, next);
  };

  useEffect(() => {
    if (!selectedProject) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    const inertTargets = ["header", "main", "footer"]
      .map((tag) => document.querySelector(tag))
      .filter((el): el is Element => el !== null);
    const previousInert = inertTargets.map((el) => el.hasAttribute("inert"));
    inertTargets.forEach((el) => el.setAttribute("inert", ""));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeProject();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = [
        ...dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ),
      ];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      inertTargets.forEach((el, index) => {
        if (!previousInert[index]) el.removeAttribute("inert");
      });
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;

    const onArrowKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goToGallery(-1);
      if (event.key === "ArrowRight") goToGallery(1);
    };

    window.addEventListener("keydown", onArrowKey);
    return () => window.removeEventListener("keydown", onArrowKey);
  }, [selectedProject, galleryIndex]);

  const goToContact = () => {
    closeProject();
    window.setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", "#contact");
    }, 50);
  };

  return (
    <section id="projects" className="scroll-mt-20 bg-warm py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="নমুনা প্রজেক্ট"
          title="ঢাকা ও বাংলাদেশের জন্য কল্পিত নকশার সংগ্রহ"
          description="অ্যাপার্টমেন্ট, ডুপ্লেক্স বাড়ি, অফিস, ক্যাফে ও বাণিজ্যিক ভবন—প্রতিটি প্রজেক্টের গল্প, চাহিদা ও নকশার ধাপ আলাদা। যেকোনো কার্ডে ক্লিক করে বিস্তারিত দেখুন।"
        />

        <SampleNotice text={siteInfo.sampleDisclaimer} className="mt-8" />

        <div className="mt-10 flex flex-col gap-4 border-y border-sand py-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex gap-2 overflow-x-auto pb-1 pr-6 [mask-image:linear-gradient(to_right,black_88%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible md:pb-0 md:pr-0 md:[mask-image:none]"
            role="group"
            aria-label="প্রজেক্টের ধরন অনুযায়ী ছাঁকুন"
          >
            {categoryFilters.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => chooseCategory(filter.id)}
                  aria-pressed={isActive}
                  className={`min-h-[42px] shrink-0 whitespace-nowrap border px-4 py-2 text-sm transition-colors ${
                    isActive
                      ? "border-charcoal bg-charcoal font-semibold text-warm"
                      : "border-sand bg-transparent text-charcoal hover:border-charcoal/50"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <p className="shrink-0 text-xs text-stone" aria-live="polite">
            {formatNumber.format(visibleProjects.length)}টি প্রজেক্ট দেখানো হচ্ছে
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 3) * 80}>
              <ProjectCard project={project} onSelect={openProject} />
            </Reveal>
          ))}
        </div>
      </div>

      {selectedProject && typeof document !== "undefined"
        ? createPortal(
            <div
              className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-charcoal/70 p-3 backdrop-blur-[2px] [overscroll-behavior:contain] sm:p-6 lg:items-center"
              onClick={closeProject}
            >
              <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                onClick={(event) => event.stopPropagation()}
                className="relative my-4 w-full max-w-4xl border border-sand bg-warm shadow-xl sm:my-8"
              >
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeProject}
                  aria-label="বিস্তারিত বন্ধ করুন"
                  className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center bg-warm/95 text-charcoal transition-colors hover:bg-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand/30">
                  <Image
                    src={selectedProject.image}
                    alt={`${selectedProject.title} এর নমুনা চিত্র`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="object-cover"
                  />
                </div>

                <div className="p-6 sm:p-9 lg:p-12">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-stone">
                    <span className="border border-sand bg-cream px-3 py-1 font-semibold text-charcoal">
                      {selectedProject.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {selectedProject.location}
                    </span>
                    <span>কাল্পনিক নমুনা প্রজেক্ট</span>
                  </div>

                  <h3
                    id="project-modal-title"
                    className="mt-5 text-2xl text-charcoal sm:text-3xl lg:text-4xl"
                  >
                    {selectedProject.title}
                  </h3>

                  <dl className="mt-7 grid gap-4 border-y border-sand py-5 sm:grid-cols-3">
                    <div>
                      <dt className="text-xs text-stone">আয়তন</dt>
                      <dd className="mt-1 text-sm font-semibold text-charcoal">
                        {selectedProject.area}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone">নমুনা আনুমানিক বাজেট</dt>
                      <dd className="mt-1 text-sm font-semibold text-charcoal">
                        {selectedProject.budget}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone">অবস্থান</dt>
                      <dd className="mt-1 text-sm font-semibold text-charcoal">
                        {selectedProject.location}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 space-y-4 text-[0.98rem] leading-[1.9] text-charcoal/85">
                    {selectedProject.description.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-9 grid gap-8 md:grid-cols-2">
                    <div>
                      <h4 className="font-bn text-sm font-semibold text-charcoal">
                        নকশার পরিসর
                      </h4>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {selectedProject.scope.map((item) => (
                          <li
                            key={item}
                            className="border border-sand bg-cream px-3 py-1.5 text-xs text-charcoal"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-bn text-sm font-semibold text-charcoal">
                        নকশার মুখ্য ভাবনা
                      </h4>
                      <ul className="mt-4 space-y-2.5 text-sm leading-[1.8] text-stone">
                        {selectedProject.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-charcoal"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-9">
                    <div className="flex items-center justify-between border-b border-sand pb-3">
                      <h4 className="font-bn text-sm font-semibold text-charcoal">
                        আরও দৃশ্য
                      </h4>
                      <p className="text-xs text-stone" aria-live="polite">
                        {formatNumber.format(galleryIndex + 1)} /{" "}
                        {formatNumber.format(selectedProject.gallery.length)}
                      </p>
                    </div>
                    <div className="relative mt-4 aspect-[16/10] overflow-hidden bg-sand/30">
                      <Image
                        src={selectedProject.gallery[galleryIndex]}
                        alt={`${selectedProject.title} এর নমুনা দৃশ্য ${formatNumber.format(
                          galleryIndex + 1
                        )}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 850px"
                        className="object-cover"
                      />
                      {selectedProject.gallery.length > 1 ? (
                        <>
                          <button
                            type="button"
                            onClick={() => goToGallery(-1)}
                            aria-label="পূর্ববর্তী ছবি"
                            className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-warm/95 text-charcoal transition-colors hover:bg-white"
                          >
                            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => goToGallery(1)}
                            aria-label="পরবর্তী ছবি"
                            className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-warm/95 text-charcoal transition-colors hover:bg-white"
                          >
                            <ChevronRight className="h-5 w-5" aria-hidden="true" />
                          </button>
                        </>
                      ) : null}
                    </div>
                    {selectedProject.gallery.length > 1 ? (
                      <div
                        className="mt-4 flex items-center gap-2"
                        role="group"
                        aria-label="নমুনা ছবি নির্বাচন করুন"
                      >
                        {selectedProject.gallery.map((src, index) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => {
                              setGalleryIndex(index);
                              syncProjectUrl(selectedProject.slug, index);
                            }}
                            aria-label={`${formatNumber.format(index + 1)} নমুনা ছবি দেখুন`}
                            aria-pressed={galleryIndex === index}
                            className={`h-1.5 w-8 transition-colors duration-200 ${
                              galleryIndex === index
                                ? "bg-charcoal"
                                : "bg-sand hover:bg-stone"
                            }`}
                          />
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-3 border-t border-sand pt-5 text-sm">
                    <button
                      type="button"
                      onClick={() => goToProject(-1)}
                      className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-charcoal transition-colors hover:text-stone"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      পূর্ববর্তী প্রজেক্ট
                    </button>
                    <button
                      type="button"
                      onClick={() => goToProject(1)}
                      className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-charcoal transition-colors hover:text-stone"
                    >
                      পরবর্তী প্রজেক্ট
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-6 flex flex-col gap-4 border-t border-sand pt-7 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-[1.8] text-stone">
                      এই প্রজেক্টটি নকশার ধারণা দেখানোর জন্য কাল্পনিকভাবে তৈরি।
                      আপনার স্পেসের জন্য পরামর্শ চাইলে যোগাযোগ করুন।
                    </p>
                    <Button onClick={goToContact} className="shrink-0">
                      প্রজেক্ট নিয়ে কথা বলুন
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </section>
  );
}
