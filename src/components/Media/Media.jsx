import { useEffect, useRef, useState } from 'react';

/**
 * Menampilkan gambar / video dari folder public/portfolio.
 * Kalau file belum ada, otomatis tampil placeholder gradasi (jadi website tetap rapi).
 */
export default function Media({
  src,
  video,
  alt = '',
  label = '',
  accent = '#ff6a1a',
  playing = false,
  controls = false,
  autoplay = true,
  className = '',
}) {
  const [imgOk, setImgOk] = useState(Boolean(src));
  const [vidOk, setVidOk] = useState(Boolean(video));
  const vRef = useRef(null);

  useEffect(() => {
    setImgOk(Boolean(src));
  }, [src]);
  useEffect(() => {
    setVidOk(Boolean(video));
  }, [video]);

  useEffect(() => {
    const v = vRef.current;
    if (!v || controls) return;
    if (playing || (!imgOk && autoplay)) v.play().catch(() => {});
    else v.pause();
  }, [playing, imgOk, controls, autoplay]);

  const showVideo = vidOk && (controls || playing || !imgOk);
  // '#t=0.1' -> browser menampilkan frame pertama sebagai cover kalau tidak ada thumbnail
  const videoSrc = video && !controls && !video.includes('#') ? `${video}#t=0.1` : video;

  return (
    <div className={`media ${className}`} style={{ '--accent': accent }}>
      {imgOk ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setImgOk(false)} />
      ) : (
        !vidOk && (
          <div className="media-fallback">
            <span>{label || alt}</span>
            {import.meta.env.DEV && (src || video) && <small>public{src || video}</small>}
          </div>
        )
      )}
      {vidOk && (
        <video
          ref={vRef}
          src={videoSrc}
          poster={imgOk ? src : undefined}
          muted={!controls}
          loop={!controls}
          controls={controls}
          autoPlay={controls}
          playsInline
          preload="metadata"
          onError={() => setVidOk(false)}
          className={showVideo ? 'is-visible' : ''}
        />
      )}
    </div>
  );
}
