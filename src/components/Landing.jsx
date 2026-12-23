import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Fashioner from "../assets/Fashioner.jpg"

export default function Landing() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(() => {});
    }
  }, []);

  return (
    <section className="landing d-flex">
      <video
        ref={videoRef}
        className="video-hero__video"
        src={`${import.meta.env.BASE_URL}videos/Fashion.mp4`}
        poster="/videos/Fashioner.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="video-hero__overlay" />

      <div className="video-hero__content container">
        <p className="video-hero__eyebrow"></p>
        <h1 className="video-hero__title">Shop Drop</h1>
        <p className="video-hero__subtitle">Come browse</p>
        <div className="d-flex flex-wrap gap-3 justify-content-center">
        <Link to="/browse" className="btn btn-outline-light px-4">Browse</Link>
        </div>
      </div>
      <div className="video-hero__caption">Shop Drop</div>
    </section>
  );
}