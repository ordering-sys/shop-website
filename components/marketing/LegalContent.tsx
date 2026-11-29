'use client'

import Link from 'next/link'
import { useTheme } from '@/lib/theme-context'
import { legalNav, type LegalDoc } from '@/lib/legal-content'

export function LegalContent({ doc, other, contactEmail }: { doc: LegalDoc; other: 'privacy' | 'terms'; contactEmail: string | null }) {
  const { lang } = useTheme()
  const l = lang === 'km' ? 'km' : 'en'

  return (
    <main className="ms-container ms-section ms-legal">
      <header className="ms-pricing-heading ms-legal-heading" data-reveal>
        <p className="ms-eyebrow">{doc.eyebrow[l]}</p>
        <h1>{doc.title[l]}</h1>
        <p>{doc.intro[l]}</p>
        <p className="ms-legal-updated">{doc.updated[l]}</p>
      </header>

      <div className="ms-legal-layout">
        <nav className="ms-legal-toc" aria-label={legalNav.onThisPage[l]}>
          <p>{legalNav.onThisPage[l]}</p>
          <ol>
            {doc.sections.map(section => (
              <li key={section.id}><a href={`#${section.id}`}>{section.title[l]}</a></li>
            ))}
          </ol>
        </nav>

        <article className="ms-legal-body">
          {doc.sections.map((section, index) => (
            <section key={section.id} id={section.id}>
              <h2><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{section.title[l]}</h2>
              {section.body.map((paragraph, i) => <p key={i}>{paragraph[l]}</p>)}
              {section.list && <ul>{section.list.map((item, i) => <li key={i}>{item[l]}</li>)}</ul>}
            </section>
          ))}

          <aside className="ms-legal-contact">
            <p>
              {contactEmail
                ? <>{legalNav.contactLead[l]} <a href={`mailto:${contactEmail}`}>{contactEmail}</a></>
                : legalNav.contactFallback[l]}
            </p>
            <p>{legalNav.seeAlso[l]}: <Link href={`/${other}`}>{legalNav[other][l]}</Link></p>
          </aside>
        </article>
      </div>
    </main>
  )
}
