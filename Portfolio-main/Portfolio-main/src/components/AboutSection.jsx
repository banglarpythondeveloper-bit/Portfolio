function AboutSection() {
  return (
    <section className="border-b border-line bg-surface py-[108px] max-[900px]:py-[82px] max-[640px]:py-[69px]" id="about">
      <div className="mx-auto grid w-[min(1120px,calc(100%-64px))] grid-cols-[0.85fr_1.15fr] gap-[clamp(45px,11vw,150px)] max-[900px]:w-[min(100%-48px,720px)] max-[900px]:gap-[45px] max-[640px]:w-[calc(100%-40px)] max-[640px]:grid-cols-1 max-[640px]:gap-[30px]">
        <div>
          <p className="mb-[17px] flex items-center gap-[9px] text-[11px] leading-[1.4] font-bold tracking-[1.8px] text-muted uppercase">
            A little about me
          </p>
          <h2 className="m-0 font-heading text-[clamp(36px,4vw,50px)] leading-[1.14] font-semibold tracking-[-2.9px] max-[640px]:text-[39px] max-[640px]:tracking-[-2px]">
            Learning.
            <br />
            <span className="text-[#8db456]">Building useful things.</span>
          </h2>
        </div>
        <div className="max-w-[580px] pt-[6px] max-[640px]:pt-0">
          <p className="mb-[19px] font-heading text-[19px] leading-[1.55] font-medium text-ink">
            I want to contribute to a web application team, understand client
            requirements, identify and fix bugs, and improve the product.
          </p>
          <p className="mb-4 text-[13px] leading-[1.85] text-muted">
            I use JavaScript, React, HTML, Tailwind CSS, Python, and PostgreSQL
            to build clear, useful experiences. I also work with Django, MySQL,
            Git, GitHub, Docker, and CI/CD workflows.
          </p>
          <p className="mb-4 text-[13px] leading-[1.85] text-muted">
            I completed Full Stack Web Development with Python, Django, React &
            AI through Ostad Learning Platform and hold a BA in Social Work from
            RC College. I am continuing to develop my skills through
            the Google Cybersecurity Professional Certificate.
          </p>
          <div className="mt-[30px] grid grid-cols-3 gap-5 border-t border-line pt-[21px] max-[640px]:gap-[13px]">
            <div className="flex flex-col gap-[7px] text-[10px] leading-[1.5] text-ink max-[640px]:text-[9px]">
              <span className="text-[9px] tracking-[1px] text-muted uppercase">Role</span>
              <span>Frontend developer</span>
            </div>
            <div className="flex flex-col gap-[7px] text-[10px] leading-[1.5] text-ink max-[640px]:text-[9px]">
              <span className="text-[9px] tracking-[1px] text-muted uppercase">Based in</span>
              <span>Chattogram, Bangladesh</span>
            </div>
            <div className="flex flex-col gap-[7px] text-[10px] leading-[1.5] text-ink max-[640px]:text-[9px]">
              <span className="text-[9px] tracking-[1px] text-muted uppercase">Education</span>
              <span>BA Social Work · RC College</span>
              <span>Frontend Development · Ostad Platform</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
