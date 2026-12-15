import { media } from '../data'

// NSR Family logo at the top of the cover, the opening video and the first page.
// Same position in all three, so it stays still when the video hands over to the page.
export default function FamilyLogo() {
  return (
    <div className="family-logo">
      <img src={media.familyLogo} alt="NSR Family" width="984" height="476" />
    </div>
  )
}
