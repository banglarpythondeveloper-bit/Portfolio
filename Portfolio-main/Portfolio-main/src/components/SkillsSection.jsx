import { useRef } from 'react'
import {
  SiDjango,
  SiDocker,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { skills } from '../data/portfolioData.js'

const skillIcons = {
  HTML: { Icon: SiHtml5, color: '#e34f26' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#06b6d4' },
  JavaScript: { Icon: SiJavascript, color: '#d6b600' },
  TypeScript: { Icon: SiTypescript, color: '#3178c6' },
  React: { Icon: SiReact, color: '#61dafb' },
  Python: { Icon: SiPython, color: '#3776ab' },
  Django: { Icon: SiDjango, color: '#228b4d', iconSize: 'size-7' },
  PostgreSQL: { Icon: SiPostgresql, color: '#4169e1' },
  MySQL: { Icon: SiMysql, color: '#087fbe', iconSize: 'size-7' },
  'Git & GitHub': { Icon: SiGithub, color: 'var(--ink)' },
  Docker: { Icon: SiDocker, color: '#2496ed' },
  'CI/CD': { Icon: SiGithubactions, color: '#2088ff' },
}

function SkillsSection() {
  const carouselRef = useRef(null)

  const scrollSkills = (direction) => {
    const carousel = carouselRef.current
    const firstCard = carousel?.querySelector('article')

    if (!carousel || !firstCard) return

    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap)
    carousel.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: 'instant',
    })
  }

  return (
    <section className="border-b border-line bg-surface-soft py-[108px] max-[900px]:py-[82px] max-[640px]:py-[69px]" id="skills">
      <div className="mx-auto w-[min(1120px,calc(100%-64px))] max-[900px]:w-[min(100%-48px,720px)] max-[640px]:w-[calc(100%-40px)]">
        <div className="mb-[42px] flex items-end justify-between gap-10 max-[640px]:mb-7 max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-[13px]">
          <div>
            <p className="mb-[17px] flex items-center gap-[9px] text-[11px] leading-[1.4] font-bold tracking-[1.8px] text-muted uppercase">
              Tools and technologies
            </p>
            <h2 className="m-0 font-heading text-[clamp(34px,4vw,45px)] leading-[1.14] font-semibold tracking-[-2.9px] max-[640px]:text-[35px]">
              What I’m learning and using<span className="text-[#8db456]">.</span>
            </h2>
          </div>
          <div className="flex items-center gap-4 max-[640px]:w-full max-[640px]:justify-between">
            <p className="mb-1 max-w-[280px] text-xs leading-[1.75] text-muted max-[640px]:max-w-[200px]">
              The right tool for the job — and always something new to learn.
            </p>
            <div className="flex shrink-0 gap-2">
              <button
                className="grid size-9 cursor-pointer place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-[#a6c87a] hover:bg-surface-soft disabled:cursor-not-allowed disabled:opacity-50"
                type="button"
                aria-label="Previous skills"
                onClick={() => scrollSkills(-1)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                className="grid size-9 cursor-pointer place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-[#a6c87a] hover:bg-surface-soft disabled:cursor-not-allowed disabled:opacity-50"
                type="button"
                aria-label="Next skills"
                onClick={() => scrollSkills(1)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div
          ref={carouselRef}
          className="skills-carousel flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-smooth pb-3"
          role="region"
          aria-label="Skills carousel"
          tabIndex={0}
        >
          {skills.map((skill) => {
            const { Icon, color, iconSize = 'size-5' } = skillIcons[skill.name]

            return (
              <article
                className="group flex min-h-[145px] w-[clamp(150px,21vw,200px)] shrink-0 snap-start flex-col items-start justify-between border border-line bg-surface p-[19px] transition-[border-color,transform] hover:-translate-y-1 hover:border-[#a6c87a] max-[640px]:min-h-[125px] max-[640px]:p-[15px]"
                key={skill.name}
              >
                <span className="grid size-9 place-items-center rounded-full bg-surface-soft" aria-hidden="true">
                  <Icon className={iconSize} color={color} />
                </span>
                <span className="text-xs font-bold">{skill.name}</span>
                <span className="text-[10px] text-muted">{skill.category}</span>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
