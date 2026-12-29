import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <section
      className="relative flex min-h-[min(690px,calc(100svh-76px))] items-center border-b border-line py-[70px] pb-[112px] max-[640px]:min-h-0 max-[640px]:py-[58px] max-[640px]:pb-20"
      id="home"
    >
      <div className="mx-auto grid w-[min(1120px,calc(100%-64px))] grid-cols-[1.15fr_0.85fr] items-center gap-[clamp(56px,9vw,130px)] max-[900px]:w-[min(100%-48px,720px)] max-[900px]:grid-cols-[1fr_0.75fr] max-[900px]:gap-[45px] max-[640px]:w-[calc(100%-40px)] max-[640px]:grid-cols-1 max-[640px]:gap-11">
        <div className="py-5 max-[640px]:py-0">
          <p className="mb-[19px] flex items-center gap-[9px] text-[11px] leading-[1.4] font-bold tracking-[1.8px] text-muted uppercase">
            <span className="size-[7px] rounded-full bg-[#8ebf4c] shadow-[0_0_0_4px_rgb(142_191_76_/_14%)]" />
            Frontend developer · Chattogram, Bangladesh
          </p>
          <h1 className="m-0 font-heading text-[clamp(42px,5.2vw,67px)] leading-[1.11] font-semibold tracking-[-2.9px] max-[900px]:text-[clamp(39px,6vw,56px)] max-[640px]:text-[clamp(41px,10.2vw,58px)] max-[640px]:tracking-[-2.6px]">
            Syed Abdul Ahad
            <br />
            building <span className="text-[#8db456]">for the web.</span>
          </h1>
          <p className="mt-[25px] max-w-[445px] text-[15px] leading-[1.8] text-muted max-[640px]:mt-[18px] max-[640px]:max-w-[410px] max-[640px]:text-sm">
            I’m a frontend developer experienced in React, JavaScript, HTML,
            and Tailwind CSS, with Python and PostgreSQL for building complete
            web applications and fixing real bugs.
          </p>
          <div className="mt-[29px] flex flex-wrap items-center gap-[22px] max-[640px]:mt-[23px] max-[640px]:gap-4">
            <Link
              className="motion-button inline-flex min-h-[47px] items-center justify-center gap-[15px] rounded-[4px] bg-accent px-[19px] text-xs font-bold text-[#26351f] no-underline hover:bg-accent-deep"
              to="/projects"
            >
              What I can help with <span className="text-base" aria-hidden="true">↗</span>
            </Link>
            <Link
              className="inline-flex min-h-[42px] items-center justify-center gap-[15px] px-0 text-xs font-bold text-ink no-underline transition-colors hover:text-[#779e43]"
              to="/contact"
            >
              Get in touch <span className="text-base" aria-hidden="true">↗</span>
            </Link>
            <a
              className="motion-button inline-flex min-h-[47px] items-center justify-center gap-[8px] rounded-[4px] border border-line bg-surface px-[15px] text-xs font-bold text-ink no-underline hover:bg-surface-soft"
              href="/Syed-Abdul-Ahad-CV.pdf"
              download="Syed-Abdul-Ahad-CV.pdf"
            >
              Download CV <span className="text-base" aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="mt-[49px] flex items-center gap-[11px] text-[11px] text-muted max-[640px]:mt-[29px]">
            <span className="h-px w-7 bg-[#a4c773]" />
            <span>Based in Chattogram, Bangladesh</span>
          </div>
        </div>

        <div className="relative w-[min(100%,380px)] justify-self-end max-[640px]:w-[min(78%,340px)] max-[640px]:justify-self-center">
          <div className="absolute inset-[14px_-14px_-14px_14px] border border-[#8caf62]" />
          <img
            className="relative aspect-[0.83] w-full object-cover object-[50%_40%] saturate-[0.82]"
            src="/profile-photo.png"
            alt="Portrait of Syed Abdul Ahad"
          />
          <div className="absolute right-[-37px] bottom-[34px] flex items-center gap-[10px] bg-surface px-[17px] py-[14px] text-[10px] leading-[1.5] font-semibold shadow-card max-[900px]:right-[-16px] max-[640px]:right-[-20px] max-[640px]:bottom-[22px]">
            <span className="text-2xl text-[#89b34d]" aria-hidden="true">✳</span>
            <span>Learning every day.<br />Building with purpose.</span>
          </div>
          <span className="absolute top-0 right-[calc(100%+17px)] text-[9px] tracking-[1.4px] text-muted [writing-mode:vertical-rl] max-[900px]:right-[calc(100%+8px)] max-[640px]:right-[calc(100%+10px)]" aria-hidden="true">
            SYED ABDUL AHAD
          </span>
        </div>
      </div>
      <Link
        className="absolute bottom-[25px] left-1/2 flex -translate-x-1/2 items-center gap-3 text-[9px] tracking-[1.1px] text-muted uppercase no-underline max-[640px]:bottom-6"
        to="/about"
        aria-label="Learn more about me"
      >
        <span>More about me</span>
        <span className="h-px w-7 bg-[#9dbd75]" />
      </Link>
    </section>
  )
}

export default HeroSection
