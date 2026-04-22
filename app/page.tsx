"use client";

import { useState } from "react";

type Language = "en" | "ko";

type NavItem = {
  label: string;
  href: string;
};

type HeroCard = {
  title: string;
  description: string;
};

type SkillCategory = {
  title: string;
  items: string[];
};

type ProjectItem = {
  name: string;
  description: string;
  stack: string;
  status?: string;
  actionLabel: string;
  actionHref?: string;
};

type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  summary: string;
};

type ContactCard = {
  label: string;
  value: string;
  href: string;
};

type PageContent = {
  navigationItems: NavItem[];
  header: {
    name: string;
    languageLabel: string;
    resumeButton: string;
  };
  hero: {
    label: string;
    title: string;
    description: string;
    supportingLine: string;
    primaryButton: string;
    secondaryButton: string;
    resumeButton: string;
    cards: HeroCard[];
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    content: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
    categories: SkillCategory[];
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    items: ProjectItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    items: ExperienceItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    cards: ContactCard[];
  };
};

const portfolioRepoUrl = "https://github.com/LeeWonhyeong00/wonhyeong-portfolio";
const hasResumeFile = true;
const resumePath = hasResumeFile ? "/Wonhyeong_Lee_Resume.pdf" : undefined;

const content: Record<Language, PageContent> = {
  en: {
    navigationItems: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    header: {
      name: "Wonhyeong Lee",
      languageLabel: "Language",
      resumeButton: "Resume",
    },
    hero: {
      label: "COMPUTER SCIENCE STUDENT · GRADUATING MAY 2026",
      title: "Building software that works in the real world.",
      description:
        "I'm a Computer Science student focused on software development, web applications, and practical systems. I like writing code that's clean, purposeful, and easy to hand off to someone else.",
      supportingLine:
        "Computer Science student at Liberty University, open to software, web, and IT-related opportunities after graduating in May 2026.",
      primaryButton: "View Projects",
      secondaryButton: "Contact Me",
      resumeButton: "Resume",
      cards: [
        {
          title: "Focus",
          description:
            "Software development, web applications, and real-world systems",
        },
        {
          title: "Approach",
          description:
            "Readable code, clear structure, and team-ready work habits",
        },
        {
          title: "Goal",
          description:
            "A full-time role in software, web, or IT after graduating in May 2026",
        },
      ],
    },
    about: {
      eyebrow: "About",
      title: "About Me",
      description:
        "A short introduction to my background, interests, and the kind of work I want to keep growing through.",
      content:
        "I am a Computer Science student with interests in software development, web applications, and practical technical systems. Through academic and personal projects, I have worked on game systems, collaborative development, and real-world website and business support tasks. I enjoy building projects that are not only functional, but also useful in real situations.",
    },
    skills: {
      eyebrow: "Skills",
      title: "Tools and technologies I work with",
      description:
        "These are the tools I have used across coursework, personal projects, and practical development work.",
      categories: [
        {
          title: "Languages",
          items: ["C++", "Python", "JavaScript", "SQL"],
        },
        {
          title: "Web",
          items: ["HTML/CSS", "Next.js", "Tailwind CSS"],
        },
        {
          title: "Tools",
          items: ["Git/GitHub", "Linux", "VS Code"],
        },
        {
          title: "Other",
          items: ["Unreal Engine"],
        },
      ],
    },
    projects: {
      eyebrow: "Projects",
      title: "Projects that reflect how I like to build",
      description:
        "These projects show my interest in practical software, collaborative development, and building systems that are useful in real contexts.",
      items: [
        {
          name: "Capstone RPG Combat System",
          description:
            "A team-based capstone project built with Unreal Engine 5 and C++, developed in a 6-person team from initial documentation through final testing. I contributed to system design, implemented combat mechanics and hit detection logic, and collaborated on feature integration across the development cycle.",
          stack: "Unreal Engine 5, C++, Git, Blueprint",
          actionLabel: "View Code",
          actionHref: portfolioRepoUrl,
        },
        {
          name: "Smart Inventory & Order Tracker",
          description:
            "A web application for managing product inventory and order records, built to demonstrate practical CRUD functionality and clean UI design. Designed with a business-oriented structure to reflect real operational workflows.",
          stack: "Next.js, Tailwind CSS, Supabase",
          status: "In Progress",
          actionLabel: "Coming soon",
        },
        {
          name: "Website / Business Operations Support",
          description:
            "Supported day-to-day website and operations tasks at EP Supply, including product data organization, site content updates, and workflow documentation. Worked directly within a live business environment, applying practical web skills to real operational needs.",
          stack: "HTML, CSS, Website Management, Business Operations",
          actionLabel: "Coming soon",
        },
      ],
    },
    experience: {
      eyebrow: "Experience",
      title: "Experience and background",
      description:
        "A snapshot of the academic and real-world experience that has shaped the way I approach development work.",
      items: [
        {
          role: "Computer Science Student",
          organization: "Liberty University",
          period: "2022 - Present",
          summary:
            "Completing a Computer Science degree with coursework in systems, software development, and collaborative project work. Gained hands-on experience through academic projects including a 6-person capstone game system built with Unreal Engine 5.",
        },
        {
          role: "Website and Operations Support",
          organization: "EP Supply",
          period: "Recent Experience",
          summary:
            "Assisted with website maintenance and business operations tasks in a working company environment. Responsibilities included organizing product information, updating site content, and supporting operational workflows on an ongoing basis.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's connect",
      description:
        "You can reach me directly by email or connect with me through GitHub and LinkedIn.",
      cards: [
        {
          label: "Email",
          value: "leewh0408@gmail.com",
          href: "mailto:leewh0408@gmail.com",
        },
        {
          label: "GitHub",
          value: "github.com/LeeWonhyeong00",
          href: "https://github.com/LeeWonhyeong00",
        },
        {
          label: "LinkedIn",
          value: "linkedin.com/in/wonhyeong-lee",
          href: "https://www.linkedin.com/in/wonhyeong-lee",
        },
      ],
    },
  },
  ko: {
    navigationItems: [
      { label: "홈", href: "#home" },
      { label: "소개", href: "#about" },
      { label: "기술", href: "#skills" },
      { label: "프로젝트", href: "#projects" },
      { label: "경험", href: "#experience" },
      { label: "연락처", href: "#contact" },
    ],
    header: {
      name: "Wonhyeong Lee",
      languageLabel: "언어",
      resumeButton: "이력서",
    },
    hero: {
      label: "컴퓨터사이언스 전공 · 2026년 5월 졸업 예정",
      title: "실제로 동작하는 소프트웨어를 만듭니다.",
      description:
        "소프트웨어 개발, 웹 애플리케이션, 실용적인 시스템에 관심을 두고 있는 컴퓨터사이언스 전공생입니다. 읽기 쉽고, 목적이 명확하며, 다른 사람이 이어받기 좋은 코드를 지향합니다.",
      supportingLine:
        "Liberty University에서 컴퓨터사이언스를 전공하고 있으며, 2026년 5월 졸업 후 소프트웨어, 웹, IT 관련 분야의 기회를 열어두고 있습니다.",
      primaryButton: "프로젝트 보기",
      secondaryButton: "연락하기",
      resumeButton: "이력서",
      cards: [
        {
          title: "Focus",
          description:
            "소프트웨어 개발, 웹 애플리케이션, 실용적 시스템 구축",
        },
        {
          title: "Approach",
          description: "명확한 구조, 읽기 좋은 코드, 협업하기 좋은 작업 방식",
        },
        {
          title: "Goal",
          description:
            "2026년 5월 졸업 후 소프트웨어·웹·IT 분야 풀타임 포지션",
        },
      ],
    },
    about: {
      eyebrow: "소개",
      title: "자기소개",
      description:
        "제 배경과 관심사, 그리고 앞으로 더 성장해 가고 싶은 작업 방향을 간단히 소개합니다.",
      content:
        "소프트웨어 개발, 웹 애플리케이션, 실용적인 기술 시스템에 관심이 있는 컴퓨터사이언스 전공생입니다. 학업과 개인 프로젝트를 통해 게임 시스템, 협업 개발, 실제 웹사이트 및 비즈니스 지원 업무를 경험했습니다. 단순히 작동하는 것에 그치지 않고 실제 상황에서 유용한 프로젝트를 만드는 것을 좋아합니다.",
    },
    skills: {
      eyebrow: "기술",
      title: "주요 기술과 도구",
      description:
        "수업, 개인 프로젝트, 실무성 있는 작업에서 사용해 온 기술들을 중심으로 정리했습니다.",
      categories: [
        {
          title: "언어",
          items: ["C++", "Python", "JavaScript", "SQL"],
        },
        {
          title: "웹",
          items: ["HTML/CSS", "Next.js", "Tailwind CSS"],
        },
        {
          title: "도구",
          items: ["Git/GitHub", "Linux", "VS Code"],
        },
        {
          title: "기타",
          items: ["Unreal Engine"],
        },
      ],
    },
    projects: {
      eyebrow: "프로젝트",
      title: "제가 지향하는 개발 방향을 보여주는 프로젝트",
      description:
        "실용적인 소프트웨어, 협업 개발, 그리고 실제로 도움이 되는 시스템에 대한 제 관심을 보여주는 프로젝트들입니다.",
      items: [
        {
          name: "캡스톤 RPG 전투 시스템",
          description:
            "Unreal Engine 5와 C++로 제작한 팀 기반 캡스톤 프로젝트입니다. 6인 팀으로 기획과 문서화 단계부터 테스트까지 전 과정에 참여했으며, 전투 메커니즘과 히트 감지 로직 구현을 담당하고 기능 통합 작업에 기여했습니다.",
          stack: "Unreal Engine 5, C++, Git, Blueprint",
          actionLabel: "코드 보기",
          actionHref: portfolioRepoUrl,
        },
        {
          name: "스마트 재고 및 주문 관리 시스템",
          description:
            "상품 재고와 주문 내역을 관리하는 웹 애플리케이션입니다. 실무에서 사용할 수 있는 CRUD 구조와 깔끔한 UI 설계를 목표로 제작했으며, 실제 비즈니스 운영 흐름을 반영한 구조로 설계했습니다.",
          stack: "Next.js, Tailwind CSS, Supabase",
          status: "진행 중",
          actionLabel: "준비 중",
        },
        {
          name: "웹사이트 및 업무 운영 지원",
          description:
            "EP Supply에서 웹사이트 유지보수와 업무 운영 업무를 지원했습니다. 상품 정보 정리, 사이트 콘텐츠 업데이트, 업무 흐름 문서화 등을 담당하며 실제 운영 환경에서 웹 기술을 적용해 보는 경험을 쌓았습니다.",
          stack: "HTML, CSS, 웹사이트 관리, 비즈니스 운영",
          actionLabel: "준비 중",
        },
      ],
    },
    experience: {
      eyebrow: "경험",
      title: "경험과 배경",
      description:
        "개발을 대하는 제 방식에 영향을 준 학업과 실제 경험을 간단히 정리했습니다.",
      items: [
        {
          role: "컴퓨터사이언스 전공생",
          organization: "Liberty University",
          period: "2022 - 현재",
          summary:
            "시스템, 소프트웨어 개발, 협업 프로젝트 중심의 컴퓨터사이언스 과정을 이수하고 있습니다. 6인 팀으로 진행한 Unreal Engine 5 기반 캡스톤 게임 시스템 등 실습 중심의 프로젝트 경험을 쌓았습니다.",
        },
        {
          role: "웹사이트 및 업무 운영 지원",
          organization: "EP Supply",
          period: "최근 경험",
          summary:
            "실제 기업 환경에서 웹사이트 유지보수와 업무 운영을 지원했습니다. 상품 정보 정리, 사이트 콘텐츠 업데이트, 운영 워크플로우 지원 등의 업무를 담당했습니다.",
        },
      ],
    },
    contact: {
      eyebrow: "연락처",
      title: "연락하기",
      description:
        "이메일, GitHub, LinkedIn을 통해 편하게 연락 주실 수 있습니다.",
      cards: [
        {
          label: "이메일",
          value: "leewh0408@gmail.com",
          href: "mailto:leewh0408@gmail.com",
        },
        {
          label: "GitHub",
          value: "github.com/LeeWonhyeong00",
          href: "https://github.com/LeeWonhyeong00",
        },
        {
          label: "LinkedIn",
          value: "linkedin.com/in/wonhyeong-lee",
          href: "https://www.linkedin.com/in/wonhyeong-lee",
        },
      ],
    },
  },
};

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
        {title}
      </h2>
      <p className="text-base leading-7 text-slate-600">{description}</p>
    </div>
  );
}

function ActionButton({
  label,
  href,
  variant = "outline",
  disabled = false,
}: {
  label: string;
  href?: string;
  variant?: "primary" | "outline" | "muted";
  disabled?: boolean;
}) {
  const className =
    variant === "primary"
      ? "rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
      : variant === "muted"
        ? "cursor-not-allowed rounded-full border border-slate-200 bg-slate-100 px-5 py-3 text-sm font-medium text-slate-500"
        : "rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-white";

  if (disabled || !href) {
    return (
      <button type="button" disabled className={className}>
        {label}
      </button>
    );
  }

  return (
    <a
      href={href}
      className={className}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {label}
    </a>
  );
}

function ContactCard({ card }: { card: ContactCard }) {
  return (
    <a
      href={card.href}
      target={card.href.startsWith("http") ? "_blank" : undefined}
      rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="block rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-slate-300 hover:bg-white"
    >
      <p className="text-sm text-slate-500">{card.label}</p>
      <p className="mt-2 font-medium text-slate-900">{card.value}</p>
    </a>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const page = content[language];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <a href="#home" className="text-lg font-semibold tracking-tight">
            {page.header.name}
          </a>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <nav
              aria-label="Primary navigation"
              className="flex flex-wrap gap-2 text-sm text-slate-600"
            >
              {page.navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <ActionButton
                label={page.header.resumeButton}
                href={resumePath}
                variant={resumePath ? "outline" : "muted"}
                disabled={!resumePath}
              />

              <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-white p-1">
                <span className="px-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                  {page.header.languageLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                    language === "en"
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("ko")}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                    language === "ko"
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  KO
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="scroll-mt-28">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-20 sm:px-8 md:py-24">
            <div className="max-w-3xl space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                {page.hero.label}
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                {page.hero.title}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                {page.hero.description}
              </p>
              <p className="max-w-2xl text-base leading-7 text-slate-500">
                {page.hero.supportingLine}
              </p>
              <div className="flex flex-wrap gap-4">
                <ActionButton
                  label={page.hero.primaryButton}
                  href="#projects"
                  variant="primary"
                />
                <ActionButton
                  label={page.hero.secondaryButton}
                  href="#contact"
                  variant="outline"
                />
                <ActionButton
                  label={page.hero.resumeButton}
                  href={resumePath}
                  variant="muted"
                  disabled={!resumePath}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {page.hero.cards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <p className="text-sm text-slate-500">{card.title}</p>
                  <p className="mt-2 font-medium text-slate-900">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className="scroll-mt-28 border-t border-slate-200 bg-white"
        >
          <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8">
            <SectionHeading
              eyebrow={page.about.eyebrow}
              title={page.about.title}
              description={page.about.description}
            />
            <p className="mt-8 max-w-3xl text-base leading-8 text-slate-600">
              {page.about.content}
            </p>
          </div>
        </section>

        <section
          id="skills"
          className="scroll-mt-28 border-t border-slate-200 bg-slate-50"
        >
          <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8">
            <SectionHeading
              eyebrow={page.skills.eyebrow}
              title={page.skills.title}
              description={page.skills.description}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {page.skills.categories.map((category) => (
                <div
                  key={category.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">
                    {category.title}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="scroll-mt-28 border-t border-slate-200 bg-white"
        >
          <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8">
            <SectionHeading
              eyebrow={page.projects.eyebrow}
              title={page.projects.title}
              description={page.projects.description}
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {page.projects.items.map((project) => (
                <article
                  key={project.name}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="max-w-[16rem] text-xl font-semibold leading-7 text-slate-900">
                      {project.name}
                    </h3>
                    {project.status ? (
                      <span className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600">
                        {project.status}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-4 text-base leading-7 text-slate-600">
                    {project.description}
                  </p>
                  <p className="mt-5 text-sm font-medium text-slate-500">
                    {project.stack}
                  </p>
                  <div className="mt-6">
                    <ActionButton
                      label={project.actionLabel}
                      href={project.actionHref}
                      variant={project.actionHref ? "outline" : "muted"}
                      disabled={!project.actionHref}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="experience"
          className="scroll-mt-28 border-t border-slate-200 bg-slate-50"
        >
          <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8">
            <SectionHeading
              eyebrow={page.experience.eyebrow}
              title={page.experience.title}
              description={page.experience.description}
            />
            <div className="mt-10 space-y-6">
              {page.experience.items.map((item) => (
                <article
                  key={`${item.role}-${item.organization}`}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900">
                        {item.role}
                      </h3>
                      <p className="text-base text-slate-600">
                        {item.organization}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-slate-500">
                      {item.period}
                    </p>
                  </div>
                  <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-28 border-t border-slate-200 bg-white"
        >
          <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8">
            <SectionHeading
              eyebrow={page.contact.eyebrow}
              title={page.contact.title}
              description={page.contact.description}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.contact.cards.map((card) => (
                <ContactCard key={card.label} card={card} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
