import { media } from '../data'

// NSR Family logo at the top of the cover, the opening video and the first page.
// On phones the position is the same in all three; on wide screens it glides into place once settled.
export default function FamilyLogo({ settled = false }) {
  return (
    <div className={'family-logo ' + (settled ? 'is-settled' : '')}>
      <img src={media.familyLogo} alt="NSR Family" width="984" height="476" />
    </div>
  )
}
