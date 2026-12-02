import { useRef, useState } from "react";

export default function TrainerVideo({ className = "", ...rest }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [audioUnsupported, setAudioUnsupported] = useState(false);
  const [playbackError, setPlaybackError] = useState("");

  const playVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    video.play().catch(() => {
      setIsPlaying(false);
      setPlaybackError("Video playback is unavailable. Please try again.");
    });
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      playVideo();
    } else {
      video.pause();
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
    setAudioUnsupported(
      !video.muted && !video.canPlayType('audio/mp4; codecs="mp4a.40.2"')
    );
    setPlaybackError("");

    if (!video.muted && video.paused) {
      playVideo();
    }
  };

  return (
    <div className={`about-video-frame ${className}`} {...rest}>
      <video
        ref={videoRef}
        className="about-video"
        src="/images/trainer-intro.mp4"
        poster="/images/trainer.png"
        autoPlay
        muted={isMuted}
        loop
        playsInline
        aria-label="Trainer introduction video"
        onPlay={() => {
          setIsPlaying(true);
          setPlaybackError("");
        }}
        onPause={() => setIsPlaying(false)}
        onError={() => setPlaybackError("The trainer video could not be loaded.")}
      />
      <div className="about-video-controls">
        <button
          className="about-video-toggle"
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause trainer video" : "Play trainer video"}
          aria-pressed={isPlaying}
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5h3v14H8zm5 0h3v14h-3z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <button
          className="about-video-toggle"
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? "Turn video sound on" : "Turn video sound off"}
          aria-pressed={!isMuted}
        >
          {isMuted ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 9v6h4l5 4V5L7 9H3zm13.6 3 3.4 3.4-1.4 1.4-3.4-3.4-3.4 3.4-1.4-1.4 3.4-3.4-3.4-3.4 1.4-1.4 3.4 3.4 3.4-3.4 1.4 1.4-3.4 3.4z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 9v6h4l5 4V5L7 9H3zm12.5 3a3.5 3.5 0 0 0-2-3.16v6.31a3.5 3.5 0 0 0 2-3.15zM13.5 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54z" />
            </svg>
          )}
        </button>
      </div>
      {(playbackError || audioUnsupported) && (
        <span className="about-video-status" role="status">
          {playbackError || "This browser cannot play the video's AAC audio."}
        </span>
      )}
    </div>
  );
}
