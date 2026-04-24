import { useState } from 'react';

interface PhotoGalleryProps {
  photos: string[];
  title: string;
}

export function PhotoGallery({ photos, title }: PhotoGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div>
      <img
        className="gallery-main"
        src={photos[currentIndex]}
        alt={title}
      />
      {photos.length > 1 && (
        <div className="gallery-thumbs">
          {photos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt={`${title} ${index + 1}`}
              onClick={() => setCurrentIndex(index)}
              className={`gallery-thumb${index === currentIndex ? ' active' : ''}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
