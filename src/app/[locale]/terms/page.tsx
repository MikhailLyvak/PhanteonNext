import type { ReactNode } from 'react'
import { setRequestLocale } from 'next-intl/server'
import { getCustomTranslations } from '@/lib/contexts/translations/translations-server'
import { TKeys } from '@/i18n/t-keys'
import { Link } from '@/i18n/navigation'
import {
  externalLink,
  GOOGLE_PERMISSIONS_URL,
  GOOGLE_PRIVACY_URL,
  YOUTUBE_COMMUNITY_GUIDELINES_URL,
  YOUTUBE_TERMS_URL,
} from '@components/Legal/legalLinks'

const headingClassName =
  'text-xl md:text-2xl font-semibold text-[#D2D2FF] mb-3'

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const { t } = await getCustomTranslations(TKeys.terms)

  const privacyLink = (chunks: ReactNode) => (
    <Link href="/privacy" className="text-[#6A56E4] hover:underline">
      {chunks}
    </Link>
  )

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl md:text-4xl font-bold mb-2 text-[#D2D2FF]">
        {t.title}
      </h1>
      <p className="text-sm text-[#58587B] mb-8">
        {t.lastUpdated}
      </p>

      <div className="prose max-w-none text-[#98A0B3] leading-relaxed space-y-6">
        <section>
          <p>{t.intro}</p>
        </section>

        <section>
          <h2 className={headingClassName}>{t.section1Title}</h2>
          <p>{t.section1Body}</p>
        </section>

        <section>
          <h2 className={headingClassName}>{t.section2Title}</h2>
          <p>
            {t.section2Body({
              yt: externalLink(YOUTUBE_TERMS_URL),
              gp: externalLink(GOOGLE_PRIVACY_URL),
            })}
          </p>
        </section>

        <section>
          <h2 className={headingClassName}>{t.section3Title}</h2>
          <p>{t.section3Body({ cg: externalLink(YOUTUBE_COMMUNITY_GUIDELINES_URL) })}</p>
        </section>

        <section>
          <h2 className={headingClassName}>{t.section4Title}</h2>
          <p>{t.section4Body({ privacy: privacyLink })}</p>
        </section>

        <section>
          <h2 className={headingClassName}>{t.section5Title}</h2>
          <p>{t.section5Body({ revoke: externalLink(GOOGLE_PERMISSIONS_URL) })}</p>
        </section>

        <section>
          <h2 className={headingClassName}>{t.section6Title}</h2>
          <p>
            {t.section6Body}{' '}
            <a
              href="mailto:support@pantheonx.club"
              className="text-[#6A56E4] hover:underline"
            >
              support@pantheonx.club
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  )
}
