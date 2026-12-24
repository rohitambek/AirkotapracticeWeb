import { useState, type FormEvent } from 'react'
import PageHero from '@/components/PageHero'
import { site } from '@/lib/site'

const field =
  'mt-2 w-full rounded-lg border-2 border-navy/20 bg-white px-4 py-3 text-navy focus-visible:border-blue focus-visible:outline-none'

export default function Contact() {
  const [opened, setOpened] = useState(false)

  // There is no server behind this site, so the form prepares an email the visitor sends themselves
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = `Enquiry about ${data.get('exam')}`
    const body = `${data.get('message')}\n\n${data.get('name')}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <>
      <PageHero title="Ask us anything about your preparation.">
        <p>Account trouble, a wrong answer, or a question before you sign up: write to us.</p>
      </PageHero>
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <dl className="grid content-start gap-7">
            <div>
              <dt className="text-ink/80">Email</dt>
              <dd className="mt-1 text-lg break-words">
                <a href={`mailto:${site.email}`} className="link">
                  {site.email}
                </a>
              </dd>
            </div>
            {site.phone && (
              <div>
                <dt className="text-ink/80">Phone</dt>
                <dd className="mt-1 text-lg">
                  <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="link">
                    {site.phone}
                  </a>
                </dd>
              </div>
            )}
            {site.whatsapp && (
              <div>
                <dt className="text-ink/80">WhatsApp</dt>
                <dd className="mt-1 text-lg">
                  <a href={`https://wa.me/${site.whatsapp}`} className="link">
                    Start a chat
                  </a>
                </dd>
              </div>
            )}
            {site.address && (
              <div>
                <dt className="text-ink/80">Address</dt>
                <dd className="mt-1 text-lg whitespace-pre-line text-navy">{site.address}</dd>
              </div>
            )}
          </dl>

          <form onSubmit={submit} className="grid gap-6">
            <label className="font-semibold text-navy">
              Your name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="font-semibold text-navy">
              Your exam
              <select name="exam" className={field} defaultValue="NEET (UG)">
                <option>NEET (UG)</option>
                <option>JEE Main</option>
                <option>MHT-CET</option>
                <option>something else</option>
              </select>
            </label>
            <label className="font-semibold text-navy">
              Your message
              <textarea name="message" required rows={6} className={field} />
            </label>
            <div>
              <button type="submit" className="btn-amber cursor-pointer">
                Write the email
              </button>
              <p role="status" className="mt-4 leading-relaxed text-ink/80">
                {opened
                  ? `Your email app should be open with the message ready to send. If nothing opened, write to ${site.email}.`
                  : 'This opens your email app with the message filled in. Nothing is sent until you press send.'}
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
