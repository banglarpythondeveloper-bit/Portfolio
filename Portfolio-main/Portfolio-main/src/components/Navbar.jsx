import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

const navigationLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
]

const searchablePages = [
  {
    label: 'Home',
    path: '/',
    keywords: 'home frontend developer web Chattogram Bangladesh',
  },
  {
    label: 'About',
    path: '/about',
    keywords: 'about biography goals learning location creative tools',
  },
  {
    label: 'Skills',
    path: '/skills',
    keywords:
      'skills HTML Tailwind CSS JavaScript TypeScript React Python Django MySQL PostgreSQL Git GitHub Docker CI CD',
  },
  {
    label: 'Projects and services',
    path: '/projects',
    keywords:
      'projects Family Journal Local Service Expert React Tailwind CSS HTML JavaScript Python PostgreSQL',
  },
  {
    label: 'Contact',
    path: '/contact',
    keywords: 'contact email phone message get in touch banglarpythondeveloper@gmail.com',
  },
]

function Navbar({ onThemeToggle, theme }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(true)
  const [underlineOrigin, setUnderlineOrigin] = useState('left')
  const [hoveredNavPath, setHoveredNavPath] = useState(null)
  const [previewPosition, setPreviewPosition] = useState(null)
  const headerRef = useRef(null)
  const navRef = useRef(null)
  const previousScrollY = useRef(0)
  const navigate = useNavigate()
  const normalizedQuery = searchQuery.trim().toLowerCase()
  const searchResults = normalizedQuery
    ? searchablePages.filter((page) =>
        `${page.label} ${page.keywords}`.toLowerCase().includes(normalizedQuery),
      )
    : []

  const goToSearchResult = (path) => {
    navigate(path)
    setSearchQuery('')
    setSearchOpen(false)
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    if (searchResults.length > 0) goToSearchResult(searchResults[0].path)
  }

  const handleNavPointerEnter = (event, path) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const navBounds = navRef.current.getBoundingClientRect()
    const previewWidth = Math.min(360, navBounds.width)
    const linkCenter = bounds.left + bounds.width / 2 - navBounds.left

    setUnderlineOrigin(
      event.clientX < bounds.left + bounds.width / 2 ? 'left' : 'right',
    )
    setHoveredNavPath(path)
    setPreviewPosition(
      Math.max(
        previewWidth / 2,
        Math.min(linkCenter, navBounds.width - previewWidth / 2),
      ),
    )
  }

  useEffect(() => {
    previousScrollY.current = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollDifference = currentScrollY - previousScrollY.current

      if (headerRef.current?.contains(document.activeElement)) {
        setHeaderVisible(true)
        previousScrollY.current = currentScrollY
        return
      }

      if (currentScrollY < 80) {
        setHeaderVisible(true)
        previousScrollY.current = currentScrollY
        return
      }

      if (Math.abs(scrollDifference) > 8) {
        setHeaderVisible(scrollDifference < 0)
        previousScrollY.current = currentScrollY
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-20 border-b border-line bg-[var(--header-bg)] backdrop-blur-[16px] transition-transform duration-300 ease-in-out will-change-transform ${
        headerVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <nav
        ref={navRef}
        className="relative mx-auto flex min-h-[76px] w-[min(1120px,calc(100%-64px))] items-center justify-between max-[900px]:min-h-0 max-[900px]:w-[min(100%-48px,720px)] max-[900px]:flex-wrap max-[900px]:justify-center max-[900px]:gap-x-5 max-[900px]:gap-y-3 max-[900px]:py-[13px] max-[640px]:w-[calc(100%-40px)]"
        aria-label="Main navigation"
      >
        <Link
          className="inline-flex items-center gap-[10px] whitespace-nowrap font-heading text-[15px] font-extrabold tracking-[-0.5px] no-underline max-[640px]:text-sm"
          to="/"
          aria-label="Syed Abdul Ahad, home"
        >
          <span className="grid size-[35px] place-items-center rounded-full bg-accent text-lg tracking-[-1px]">
            s.
          </span>
          <span>syed abdul ahad<span className="text-[#8cb44e]">.</span></span>
        </Link>

        <div className="flex flex-1 items-center justify-end gap-[30px] max-[900px]:flex-[1_0_100%] max-[900px]:flex-wrap max-[900px]:justify-center max-[900px]:gap-x-5 max-[900px]:gap-y-[11px] max-[640px]:gap-x-3">
          <form
            className="relative min-w-[190px] max-w-[360px] flex-[1_1_280px] max-[900px]:order-2 max-[900px]:w-[min(100%,520px)] max-[900px]:max-w-none max-[900px]:flex-[1_1_100%]"
            role="search"
            onSubmit={handleSearchSubmit}
          >
            <label
              className="absolute size-px overflow-hidden whitespace-nowrap [clip:rect(0,0,0,0)] [clip-path:inset(50%)]"
              htmlFor="site-search-input"
            >
              Search portfolio pages and skills
            </label>
            <div className="flex h-10 items-center overflow-hidden rounded-full border border-line bg-surface transition-[border-color,box-shadow] focus-within:border-[#a6c87a] focus-within:shadow-[0_0_0_3px_rgb(166_200_122_/_15%)] max-[900px]:h-11">
              <input
                id="site-search-input"
                type="search"
                placeholder="Search pages, skills, technologies..."
                value={searchQuery}
                className="h-full w-full min-w-0 border-0 bg-transparent py-0 pl-4 pr-2 text-[11px] text-ink outline-none placeholder:text-muted placeholder:opacity-85"
                aria-controls="site-search-results"
                aria-expanded={searchOpen && normalizedQuery.length > 0}
                aria-autocomplete="list"
                onChange={(event) => {
                  setSearchQuery(event.target.value)
                  setSearchOpen(true)
                }}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') setSearchOpen(false)
                }}
              />
              <button
                type="submit"
                aria-label="Search"
                className="grid size-[38px] shrink-0 cursor-pointer place-items-center border-0 bg-transparent text-muted hover:text-ink"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-[17px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="10.8" cy="10.8" r="6.8" />
                  <path d="m16 16 4.2 4.2" />
                </svg>
              </button>
            </div>
            {searchOpen && normalizedQuery && (
              <div
                className="absolute inset-x-0 top-[calc(100%+8px)] z-[25] overflow-hidden rounded-[10px] border border-line bg-surface shadow-card"
                id="site-search-results"
                role="listbox"
                aria-label="Search results"
              >
                {searchResults.length > 0 ? (
                  searchResults.map((result) => (
                    <button
                      type="button"
                      role="option"
                      aria-selected="false"
                      key={result.path}
                      className="flex min-h-[42px] w-full items-center justify-between border-b border-line bg-transparent px-[14px] text-left text-[11px] text-ink last:border-b-0 hover:bg-surface-soft"
                      onClick={() => goToSearchResult(result.path)}
                    >
                      <span>{result.label}</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  ))
                ) : (
                  <p className="m-0 px-[14px] py-[13px] text-[11px] text-muted">
                    No matching pages. Try a skill or page name.
                  </p>
                )}
              </div>
            )}
          </form>
          <div className="flex shrink-0 items-center gap-[30px] max-[900px]:order-1 max-[900px]:flex-[0_1_auto] max-[900px]:flex-wrap max-[900px]:justify-center max-[900px]:gap-x-[clamp(13px,4vw,25px)] max-[900px]:gap-y-1 max-[900px]:gap-y-[4px] max-[900px]:[&>a]:py-1.5 max-[900px]:[&>a]:text-xs max-[640px]:w-full max-[640px]:gap-x-[clamp(12px,4vw,20px)] max-[640px]:gap-y-[3px] max-[640px]:[&>a]:text-[11px]">
            {navigationLinks.map(({ label, path }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                onPointerEnter={(event) => {
                  handleNavPointerEnter(event, path)
                }}
                onPointerLeave={() => {
                  setHoveredNavPath(null)
                  setPreviewPosition(null)
                }}
                className={({ isActive }) =>
                  `relative py-2 text-[13px] text-muted no-underline transition-colors after:absolute after:inset-x-0 after:bottom-px after:h-0.5 after:scale-x-0 after:bg-[#9dc85e] after:transition-transform focus-visible:after:scale-x-100 ${
                    underlineOrigin === 'right'
                      ? 'after:origin-right'
                      : 'after:origin-left'
                  } hover:text-ink ${
                    isActive || hoveredNavPath === path ? 'text-ink' : ''
                  } ${
                    hoveredNavPath === path ? 'after:scale-x-100' : ''
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
          <button
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-surface text-[17px] transition-[transform,border-color] hover:rotate-[-12deg] hover:border-[#9dc85e] max-[900px]:absolute max-[900px]:right-0 max-[900px]:top-[13px]"
            type="button"
            onClick={onThemeToggle}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
          </button>
        </div>
        {hoveredNavPath && previewPosition !== null && (
          <div
            className="pointer-events-none absolute top-full z-[40] w-[min(360px,calc(100vw-32px))] -translate-x-1/2 overflow-hidden rounded-lg border border-line bg-surface shadow-card"
            style={{ left: previewPosition }}
            aria-hidden="true"
          >
            <div className="border-b border-line px-3 py-2 text-[10px] font-semibold text-muted">
              {navigationLinks.find(({ path }) => path === hoveredNavPath)?.label} preview
            </div>
            <div className="aspect-[360/207] overflow-hidden">
              <iframe
                key={hoveredNavPath}
                className="size-full origin-top-left scale-[0.333333]"
                style={{ width: '300%', height: '300%' }}
                src={hoveredNavPath}
                title={`${navigationLinks.find(({ path }) => path === hoveredNavPath)?.label} page preview`}
                tabIndex={-1}
              />
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
