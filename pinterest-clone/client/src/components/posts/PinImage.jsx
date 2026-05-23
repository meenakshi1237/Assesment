import { useEffect, useRef, useState } from 'react';
import { FALLBACK_PIN_IMAGE } from '../../constants/defaultImages';

export default function PinImage({ src, alt, className = '', eager = false }) {
  const imgRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(src || FALLBACK_PIN_IMAGE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setImageSrc(src || FALLBACK_PIN_IMAGE);
    setLoaded(false);
  }, [src]);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [imageSrc]);

  return (
    <div className="relative min-h-[200px] w-full bg-gray-200">
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-gray-200 to-gray-300" />
      )}
      <img
        ref={imgRef}
        src={imageSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setImageSrc(FALLBACK_PIN_IMAGE);
          setLoaded(true);
        }}
        className={`block w-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      />
    </div>
  );
}
