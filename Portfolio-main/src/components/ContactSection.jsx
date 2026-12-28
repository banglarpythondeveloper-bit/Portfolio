import { useState } from 'react'

const emptyForm = { name: '', email: '', subject: '', message: '' }

function ContactSection() {
  const [formData, setFormData] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setFormData(emptyForm)
  }

  return (
    <section className="relative overflow-hidden border-b border-line bg-surface-soft py-[108px] max-[900px]:py-[82px] max-[640px]:py-[69px]" id="contact">
      <div className="mx-auto grid w-[min(1120px,calc(100%-64px))] grid-cols-[0.85fr_1.15fr] gap-[clamp(55px,10vw,130px)] max-[900px]:w-[min(100%-48px,720px)] max-[900px]:gap-[45px] max-[640px]:w-[calc(100%-40px)] max-[640px]:grid-cols-1 max-[640px]:gap-[26px]">
        <div className="relative overflow-hidden">
          <p className="mb-[19px] flex items-center gap-[9px] text-[11px] leading-[1.4] font-bold tracking-[1.8px] text-muted uppercase">
            Have a good one in mind?
          </p>
          <h2 className="m-0 font-heading text-[clamp(36px,4vw,50px)] leading-[1.14] font-semibold tracking-[-2.9px] max-[640px]:text-[39px] max-[640px]:tracking-[-2px]">
            Let’s make<br /><span className="text-[#8db456]">it happen.</span>
          </h2>
          <p className="my-[18px] max-w-[330px] text-xs leading-[1.8] text-muted">
            Have a project, a question, or just want to say hello? My inbox is
            always open.
          </p>
          <div className="flex flex-col items-start gap-3">
            <a className="inline-flex items-center gap-2 border-b border-[#9dbd75] pb-1 text-xs font-bold no-underline" href="mailto:banglarpythondeveloper@gmail.com">
              banglarpythondeveloper@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <a className="text-xs text-muted no-underline hover:text-ink" href="tel:+8801759809911">+880 1759-809911</a>
            <div className="flex gap-4 text-[11px] font-bold">
              <a className="no-underline hover:text-[#779e43]" href="https://github.com/banglarpythondeveloper-bit" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="no-underline hover:text-[#779e43]" href="https://www.linkedin.com/in/syed-abdul-ahad-290967456/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
          <div className="absolute right-[9%] bottom-[-55px] text-[160px] leading-none text-[#abc98a] opacity-35 max-[640px]:right-0 max-[640px]:bottom-[-67px] max-[640px]:text-[125px]" aria-hidden="true">✳</div>
        </div>

        <form className="flex flex-col gap-[18px] border border-line bg-surface p-7 max-[640px]:gap-[15px] max-[640px]:p-[18px]" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4 max-[640px]:grid-cols-1 max-[640px]:gap-[15px]">
            <label className="flex flex-col gap-2 text-[10px] font-semibold text-muted">
              <span>Your name</span>
              <input
                autoComplete="name"
                name="name"
                onChange={handleChange}
                placeholder="Jane Smith"
                required
                value={formData.name}
                className="min-h-[42px] w-full rounded-[2px] border border-line bg-page px-3 py-[11px] text-[11px] text-ink transition-colors placeholder:text-muted placeholder:opacity-70 focus:border-[#93b95d] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2 text-[10px] font-semibold text-muted">
              <span>Email address</span>
              <input
                autoComplete="email"
                name="email"
                onChange={handleChange}
                placeholder="jane@example.com"
                required
                type="email"
                value={formData.email}
                className="min-h-[42px] w-full rounded-[2px] border border-line bg-page px-3 py-[11px] text-[11px] text-ink transition-colors placeholder:text-muted placeholder:opacity-70 focus:border-[#93b95d] focus:outline-none"
              />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-[10px] font-semibold text-muted">
            <span>Subject</span>
            <input
              name="subject"
              onChange={handleChange}
              placeholder="What’s on your mind?"
              required
              value={formData.subject}
              className="min-h-[42px] w-full rounded-[2px] border border-line bg-page px-3 py-[11px] text-[11px] text-ink transition-colors placeholder:text-muted placeholder:opacity-70 focus:border-[#93b95d] focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-2 text-[10px] font-semibold text-muted">
            <span>Your message</span>
            <textarea
              name="message"
              onChange={handleChange}
              placeholder="Tell me a little about it..."
              required
              rows="4"
              value={formData.message}
              className="w-full resize-y rounded-[2px] border border-line bg-page px-3 py-[11px] text-[11px] text-ink transition-colors placeholder:text-muted placeholder:opacity-70 focus:border-[#93b95d] focus:outline-none"
            />
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <button className="inline-flex min-h-[47px] shrink-0 cursor-pointer items-center justify-center gap-[15px] rounded-[4px] bg-accent px-[19px] text-xs font-bold text-[#26351f] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-accent-deep" type="submit">
              Send a message <span className="text-base" aria-hidden="true">↗</span>
            </button>
            {submitted && (
              <p className="m-0 text-[11px] text-[#628e34]" role="status">
                Thanks for reaching out! Your message has been validated.
              </p>
            )}
          </div>
          <p className="-mt-[7px] text-[9px] leading-[1.6] text-muted">
            This form validates in your browser but does not send messages yet.
            Please email me directly using the address above.
          </p>
        </form>
      </div>
    </section>
  )
}

export default ContactSection
