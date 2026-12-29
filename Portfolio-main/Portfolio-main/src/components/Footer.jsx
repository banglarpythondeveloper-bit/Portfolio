import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-page py-[26px]">
      <div className="mx-auto flex w-[min(1120px,calc(100%-64px))] flex-wrap items-center justify-between gap-x-[25px] gap-y-[15px] max-[900px]:w-[min(100%-48px,720px)] max-[640px]:w-[calc(100%-40px)] max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-3">
        <Link className="inline-flex items-center gap-[10px] font-heading text-[13px] font-extrabold tracking-[-0.5px] no-underline" to="/">
          Syed Abdul Ahad<span className="text-[#8cb44e]">.</span>
        </Link>
        <p className="text-[9px] text-muted max-[640px]:m-0">
          Building useful things for the web.
        </p>
        <div className="flex flex-wrap gap-[15px] max-[640px]:gap-[18px]" aria-label="Contact link">
          <a className="text-[9px] text-muted no-underline hover:text-ink" href="mailto:banglarpythondeveloper@gmail.com">
            Email <span aria-hidden="true">↗</span>
          </a>
        </div>
        <span className="text-[9px] text-muted">
          © {new Date().getFullYear()} Syed Abdul Ahad
        </span>
      </div>
    </footer>
  )
}

export default Footer
