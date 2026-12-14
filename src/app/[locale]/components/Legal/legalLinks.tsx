import type { ReactNode } from 'react'

// External URLs the YouTube API Services Developer Policies expect in our
// Privacy Policy and Terms: YouTube ToS, Google Privacy Policy and the Google
// security settings page where users can revoke access.
export const YOUTUBE_TERMS_URL = 'https://www.youtube.com/t/terms'
export const GOOGLE_PRIVACY_URL = 'https://policies.google.com/privacy'
export const GOOGLE_PERMISSIONS_URL =
  'https://security.google.com/settings/security/permissions'
export const YOUTUBE_COMMUNITY_GUIDELINES_URL =
  'https://www.youtube.com/howyoutubeworks/policies/community-guidelines/'

const linkClassName = 'text-[#6A56E4] hover:underline'

// Renderer for a rich-text tag in translations, e.g. t.key({ yt: externalLink(URL) }).
export function externalLink(href: string) {
  const isMail = href.startsWith('mailto:')
  const LegalLink = (chunks: ReactNode) => (
    <a
      href={href}
      className={linkClassName}
      {...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {chunks}
    </a>
  )
  return LegalLink
}
