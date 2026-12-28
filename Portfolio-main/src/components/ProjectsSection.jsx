import { useState } from 'react'
import { projects } from '../data/portfolioData.js'

const filters = [
  'All',
  'HTML',
  'Tailwind CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Python',
  'Django',
  'MySQL',
  'PostgreSQL',
]

function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All')
  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.technologies.includes(activeFilter))

  return (
    <section className="border-b border-line bg-surface py-[108px] max-[900px]:py-[82px] max-[640px]:py-[69px]" id="projects">
      <div className="mx-auto w-[min(1120px,calc(100%-64px))] max-[900px]:w-[min(100%-48px,720px)] max-[640px]:w-[calc(100%-40px)]">
        <div className="mb-[30px] flex items-end justify-between gap-10 max-[640px]:mb-7 max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-[13px]">
          <div>
            <p className="mb-[17px] flex items-center gap-[9px] text-[11px] leading-[1.4] font-bold tracking-[1.8px] text-muted uppercase">
              My areas of work
            </p>
            <h2 className="m-0 font-heading text-[clamp(34px,4vw,45px)] leading-[1.14] font-semibold tracking-[-2.9px] max-[640px]:text-[35px]">
              What I can help with<span className="text-[#8db456]">.</span>
            </h2>
          </div>
          <p className="mb-1 max-w-[280px] text-xs leading-[1.75] text-muted max-[640px]:max-w-[350px]">
            Selected projects from my frontend and full-stack development work.
          </p>
        </div>

        <div className="mb-[26px] flex flex-wrap items-center gap-2" aria-label="Filter work areas by technology">
          <span className="mr-[7px] text-[10px] text-muted">Filter by technology</span>
          {filters.map((filter) => (
            <button
              className={`min-h-[30px] cursor-pointer rounded-full border px-3 text-[10px] text-muted transition-colors ${
                activeFilter === filter
                  ? 'border-ink bg-ink text-page'
                  : 'border-line bg-transparent hover:border-ink hover:bg-ink hover:text-page'
              }`}
              type="button"
              key={filter}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-x-[23px] gap-y-7 max-[640px]:grid-cols-1 max-[640px]:gap-[18px]" aria-live="polite">
          {visibleProjects.map((project) => (
            <article className="min-w-0 border border-line bg-surface" key={project.title}>
              <div className="relative aspect-[1.75] overflow-hidden bg-surface-soft">
                <img
                  className="size-full object-cover transition-transform duration-300 hover:scale-[1.035]"
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                />
                <span className="absolute top-[13px] left-[13px] grid size-[31px] place-items-center rounded-full bg-page text-[10px] font-bold text-ink">
                  {project.number}
                </span>
                <span className="absolute right-[13px] bottom-[13px] bg-page px-[11px] py-2 text-[9px] font-bold tracking-[0.4px] text-ink">
                  What I can help with
                </span>
              </div>
              <div className="px-[21px] pt-5 pb-[17px] max-[640px]:px-[15px] max-[640px]:pt-[17px] max-[640px]:pb-[14px]">
                <h3 className="m-0 font-heading text-[17px] font-bold tracking-[-0.4px]">
                  {project.title}
                </h3>
                <p className="mt-2 mb-[18px] min-h-[42px] max-w-[470px] text-[11px] leading-[1.75] text-muted max-[640px]:min-h-0">
                  {project.description}
                </p>
                <div className="flex items-center justify-between gap-3 border-t border-line pt-[14px] max-[900px]:items-start max-[900px]:flex-col max-[640px]:gap-[14px]">
                  <div className="flex flex-wrap items-center gap-[7px]" aria-label="Technologies used">
                    {project.technologies.map((technology) => (
                      <span className="bg-surface-soft px-2 py-[5px] text-[9px] text-muted" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>
                  {project.projectUrl && (
                    <a
                      className="shrink-0 text-[10px] font-bold no-underline hover:text-[#779e43]"
                      href={project.projectUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit project ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-[18px] text-[10px] text-muted">
          Want to discuss a project? Use the contact section to get in touch.
        </p>
      </div>
    </section>
  )
}

export default ProjectsSection
