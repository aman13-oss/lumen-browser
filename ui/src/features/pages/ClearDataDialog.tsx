import { Button, Modal } from '../../ui';

type ClearDataDialogProps = {
  rangeLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ClearDataDialog({
  rangeLabel,
  onCancel,
  onConfirm,
}: ClearDataDialogProps) {
  return (
    <Modal
      label="Clear browsing data"
      onClose={onCancel}
      width={460}
    >
      <div className="ui-modal__header">
        <div>
          <span className="ui-modal__eyebrow">
            Privacy &amp; Security
          </span>

          <h2 className="ui-modal__title">
            Clear browsing data?
          </h2>

          <p className="ui-modal__description">
            Selected time range: {rangeLabel}
          </p>
        </div>
      </div>

      <div className="clear-data-warning">
        <p>This may remove:</p>

        <ul>
          <li>Browsing history</li>
          <li>Cookies and site storage</li>
          <li>Cached website files</li>
        </ul>

        <p>
          You may be signed out of websites.
          This action cannot be undone.
        </p>
      </div>

      <div className="modal-actions">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>

        <Button variant="primary" onClick={onConfirm}>
          Clear browsing data
        </Button>
      </div>
    </Modal>
  );
}
