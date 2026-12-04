import { getBackgroundImage } from '../config/backgrounds';

/**
 * PageBackground — full-page agricultural photograph with gradient overlay.
 *
 * tone='light'  → white-tinted overlay, glass cards with dark text
 * tone='dark'   → dark green overlay, white text sections
 */
const PageBackground = ({ page, tone = 'light', fixed = false, children }) => {
  const overlay =
    tone === 'dark'
      ? 'linear-gradient(160deg, rgba(18,61,42,0.72) 0%, rgba(18,61,42,0.55) 50%, rgba(22,75,50,0.65) 100%)'
      : 'linear-gradient(160deg, rgba(245,247,241,0.72) 0%, rgba(245,247,241,0.52) 40%, rgba(245,247,241,0.68) 100%)';

  return (
    <div
      className="min-h-screen relative"
      style={{
        backgroundImage: `url(${getBackgroundImage(page)})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: fixed ? 'fixed' : 'scroll',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: overlay }} />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default PageBackground;
