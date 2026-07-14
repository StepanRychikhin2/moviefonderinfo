import './TrailerModal.css';

const TrailerModal = ({ videoKey, title, onClose }) => {
  return (
    <div className="trailer-modal" onClick={onClose} role="dialog" aria-modal="true">
      <div className="trailer-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" type="button" onClick={onClose} aria-label="Close trailer">
          ×
        </button>
        <h2>{title} Trailer</h2>
        <div className="video-wrapper">
          <iframe
            src={`https://www.youtube.com/embed/${videoKey}`}
            title={`${title} trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
};

export default TrailerModal;
