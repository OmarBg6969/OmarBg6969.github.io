import { useState } from 'react'

import { contact } from '@content/site.config.ts'
import { useLocale } from '@/lib/locale.tsx'
import { useReveal } from '@/lib/motion.ts'

function CopyButton({ value, label }: { value: string; label: string }) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)

  return (
    <button
      type="button"
      className="contact__copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          setCopied(true)
          window.setTimeout(() => setCopied(false), 2000)
        } catch {
          /* clipboard refused: the link beside this still works */
        }
      }}
    >
      <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
      <span className="u-visually-hidden"> — {label}</span>
    </button>
  )
}

/**
 * Contact.
 *
 * Every channel is rendered only if site.config.ts actually holds a value, so
 * there is never a dead control. The primary action on each is a real
 * `mailto:` / `tel:` / profile link — which is what works on a phone — with
 * copy offered as a secondary convenience.
 */
export function ContactSection() {
  const { t } = useLocale()
  const reveal = useReveal<HTMLDivElement>()

  const cvHref = contact.email
    ? `mailto:${contact.email}?subject=${encodeURIComponent(t.contact.cvSubject)}&body=${encodeURIComponent(t.contact.cvBody)}`
    : undefined

  const channels = [
    contact.email && {
      key: 'email',
      label: t.contact.email,
      display: contact.email,
      href: `mailto:${contact.email}`,
      copyValue: contact.email,
    },
    contact.phone && {
      key: 'phone',
      label: t.contact.phone,
      display: contact.phoneDisplay ?? contact.phone,
      href: `tel:${contact.phone}`,
      copyValue: contact.phoneDisplay ?? contact.phone,
    },
    contact.linkedin && {
      key: 'linkedin',
      label: t.contact.linkedin,
      display: 'linkedin.com/in/omar-bougamha',
      href: contact.linkedin,
      external: true,
    },
  ].filter(Boolean) as {
    key: string
    label: string
    display: string
    href: string
    copyValue?: string
    external?: boolean
  }[]

  if (channels.length === 0) return null

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="u-container contact__inner" ref={reveal} data-reveal>
        <div className="contact__head">
          <p className="u-label">05</p>
          <h2 className="contact__title u-display" id="contact-title">
            <span className="ob-mask">
              <span>{t.home.contactTitle}</span>
            </span>
          </h2>
          <p className="contact__lead">{t.home.contactLead}</p>
        </div>

        <ul className="contact__list">
          {channels.map((channel) => (
            <li className="contact__item" key={channel.key}>
              <p className="u-label contact__label">{channel.label}</p>
              <a
                className="contact__link"
                href={channel.href}
                {...(channel.external
                  ? { target: '_blank', rel: 'noopener noreferrer me' }
                  : {})}
              >
                {channel.display}
                {channel.external && <span aria-hidden="true"> ↗</span>}
              </a>
              {channel.copyValue && (
                <CopyButton value={channel.copyValue} label={channel.label} />
              )}
            </li>
          ))}
        </ul>

        {/* No CV file is published anywhere; the request goes straight to Omar.
            With no verified email address this control is not rendered at all,
            rather than rendered dead. */}
        {cvHref && (
          <p className="contact__cv">
            <a className="button button--solid" href={cvHref}>
              {t.contact.requestCv}
            </a>
          </p>
        )}
      </div>
    </section>
  )
}
