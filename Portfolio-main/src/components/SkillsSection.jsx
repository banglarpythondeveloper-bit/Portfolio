import { skills } from '../data/portfolioData.js'

function SkillsSection() {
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
          <p className="mb-1 max-w-[280px] text-xs leading-[1.75] text-muted max-[640px]:max-w-[350px]">
            The right tool for the job — and always something new to learn.
          </p>
        </div>
        <div className="grid grid-cols-6 gap-3 max-[900px]:grid-cols-3 max-[640px]:grid-cols-2 max-[640px]:gap-[9px]">
          {skills.map((skill, index) => (
            <article
              className="group flex min-h-[145px] flex-col items-start justify-between border border-line bg-surface p-[19px] transition-[border-color,transform] hover:-translate-y-1 hover:border-[#a6c87a] max-[640px]:min-h-[125px] max-[640px]:p-[15px]"
              key={skill.name}
            >
              <span className={`grid min-w-9 h-9 place-items-center rounded-full bg-surface-soft font-heading text-[13px] font-extrabold text-[#6d9240] ${index === 2 ? 'text-xl' : ''}`} aria-hidden="true">
                {skill.mark}
              </span>
              <span className="text-xs font-bold">{skill.name}</span>
              <span className="text-[10px] text-muted">{skill.category}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
