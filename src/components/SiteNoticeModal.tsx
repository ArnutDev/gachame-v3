import Modal from './ui/Modal';
import Button from './ui/Button';

const ALTERNATIVE_SITE_URL = 'https://ranger-kiwi.com/';

export interface SiteNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Displays a short notice informing visitors that the site is no longer
 * maintained and directing them to an alternative gacha simulator.
 */
export default function SiteNoticeModal({
  isOpen,
  onClose,
}: SiteNoticeModalProps) {
  const handleVisitAlternative = () => {
    window.open(ALTERNATIVE_SITE_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Notice"
      size="sm"
    >
      <div className="flex flex-col items-center text-center gap-4 py-2">
        <p className="text-text-primary text-sm sm:text-base leading-relaxed">
          This website will no longer be updated in the future because the owner
          does not have time to maintain it.
        </p>

        <p className="text-text-secondary text-sm leading-relaxed">
          If you are looking for a gacha simulator website, please visit{' '}
          <a
            href={ALTERNATIVE_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:underline font-semibold break-all"
          >
            {ALTERNATIVE_SITE_URL}
          </a>{' '}
          instead.
        </p>

        <div className="flex flex-col sm:flex-row gap-2.5 w-full mt-2">
          <Button
            variant="primary"
            onClick={handleVisitAlternative}
            className="w-full"
          >
            Go to ranger-kiwi.com
          </Button>
          <Button
            variant="ghost"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
}
