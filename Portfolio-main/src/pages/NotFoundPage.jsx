import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="min-h-[min(620px,calc(100svh-150px))] border-b border-line bg-surface py-[108px] max-[900px]:py-[82px] max-[640px]:py-[69px]">
      <div className="mx-auto w-[min(1120px,calc(100%-64px))] max-[900px]:w-[min(100%-48px,720px)] max-[640px]:w-[calc(100%-40px)]">
        <p className="mb-[19px] flex items-center gap-[9px] text-[11px] leading-[1.4] font-bold tracking-[1.8px] text-muted uppercase">
          404 · Page not found
        </p>
        <h1 className="m-0 max-w-[700px] font-heading text-[clamp(40px,5vw,62px)] leading-[1.12] font-semibold tracking-[-2.8px]">
          Looks like this page took a wrong turn<span className="text-[#8db456]">.</span>
        </h1>
        <p className="mt-[18px] mb-[25px] text-[13px] text-muted">
          The page may have moved, or the address may be incorrect.
        </p>
        <Link className="inline-flex min-h-[47px] items-center justify-center gap-[15px] rounded-[4px] bg-accent px-[19px] text-xs font-bold text-[#26351f] no-underline transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-accent-deep" to="/">
          Back to home <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
