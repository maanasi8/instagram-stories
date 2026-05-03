import { useEffect, useRef, useState, useCallback } from "react";
import styled, { keyframes, css } from "styled-components";

const STORY_DURATION = 5000;
const TICK_MS = 50;

/* ─── Animations ─────────────────────────────────────────────── */
const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

/* ─── Styled Components ──────────────────────────────────────── */
const Viewer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  max-width: 430px;
  left: 50%;
  transform: translateX(-50%);
  background: #000;
  z-index: 1000;
  overflow: hidden;
`;

const StoryImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: ${(p) => (p.$loaded ? 1 : 0)};
  transition: opacity 0.15s ease;

  ${(p) =>
    p.$loaded &&
    css`
      animation: ${fadeIn} 0.2s ease;
    `}
`;

const LoadingSpinner = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #111;

  &::after {
    content: "";
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 3px solid rgba(255, 255, 255, 0.2);
    border-top-color: #fff;
    animation: ${spin} 0.8s linear infinite;
  }
`;

const TopGradient = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 120px;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.5), transparent);
  pointer-events: none;
  z-index: 2;
`;

const BottomGradient = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 80px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.4), transparent);
  pointer-events: none;
  z-index: 2;
`;

const ProgressBarRow = styled.div`
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  display: flex;
  gap: 3px;
  z-index: 10;
`;

const ProgressTrack = styled.div`
  flex: 1;
  height: 2px;
  background: rgba(255, 255, 255, 0.35);
  border-radius: 2px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  border-radius: 2px;
  background: #fff;
  width: ${(p) => p.$width}%;
`;

const HeaderRow = styled.div`
  position: absolute;
  top: 20px;
  left: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 10;
`;

const ProfileRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const ProfilePic = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid #fff;
`;

const ProfileName = styled.span`
  color: #fff;
  font-size: 13px;
  font-weight: 600;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Left = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  width: 40%;
  height: 100%;
  z-index: 5;
`;

const Right = styled.div`
  position: absolute;
  right: 0;
  top: 0;
  width: 60%;
  height: 100%;
  z-index: 5;
`;

/* ─── Component ──────────────────────────────────────────────── */
export default function StoriesViewer({
  stories,
  currentIndex,
  setCurrentIndex,
}) {
  const [imageIndex, setImageIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const intervalRef = useRef(null);
  // Refs to always read latest values inside setInterval closure
  const imageIndexRef = useRef(imageIndex);
  const currentIndexRef = useRef(currentIndex);
  imageIndexRef.current = imageIndex;
  currentIndexRef.current = currentIndex;

  const story = stories[currentIndex];

  const clearTimer = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  /* navigate to next image or next story */
  const goNext = useCallback(() => {
    const nextImg = imageIndexRef.current + 1;
    if (nextImg < stories[currentIndexRef.current].imageUrls.length) {
      setImageIndex(nextImg);
      setImageLoaded(false);
      setProgress(0);
    } else {
      const nextStory = currentIndexRef.current + 1;
      setCurrentIndex(nextStory < stories.length ? nextStory : null);
    }
  }, [stories, setCurrentIndex]);

  /* navigate to prev image or prev story */
  const goPrev = useCallback(() => {
    if (imageIndexRef.current > 0) {
      setImageIndex(imageIndexRef.current - 1);
      setImageLoaded(false);
      setProgress(0);
    } else {
      const prevStory = currentIndexRef.current - 1;
      setCurrentIndex(prevStory >= 0 ? prevStory : null);
    }
  }, [setCurrentIndex]);

  /* reset imageIndex when story changes */
  useEffect(() => {
    setImageIndex(0);
    setProgress(0);
    setImageLoaded(false);
  }, [currentIndex]);

  /* start timer only after image loads */
  useEffect(() => {
    clearTimer();
    if (!imageLoaded) return;

    intervalRef.current = setInterval(() => {
      setProgress((p) => {
        const next = p + 100 / (STORY_DURATION / TICK_MS);
        if (next >= 100) {
          clearTimer();
          goNext();
          return 100;
        }
        return next;
      });
    }, TICK_MS);

    return clearTimer;
  }, [imageLoaded, imageIndex, currentIndex, goNext]);

  if (!story) return null;

  const currentImageUrl = story.imageUrls[imageIndex];

  return (
    <Viewer>
      {/* Image */}
      {!imageLoaded && <LoadingSpinner />}
      <StoryImg
        key={currentImageUrl}
        src={currentImageUrl}
        $loaded={imageLoaded}
        onLoad={() => setImageLoaded(true)}
      />

      <TopGradient />
      <BottomGradient />

      {/* Per-image progress segments */}
      <ProgressBarRow>
        {story.imageUrls.map((_, i) => (
          <ProgressTrack key={i}>
            <ProgressFill
              $width={i < imageIndex ? 100 : i === imageIndex ? progress : 0}
            />
          </ProgressTrack>
        ))}
      </ProgressBarRow>

      {/* Header */}
      <HeaderRow>
        <ProfileRow>
          <ProfilePic src={story.profileUrl} alt={story.username} />
          <ProfileName>{story.username}</ProfileName>
        </ProfileRow>

        <CloseButton onClick={() => setCurrentIndex(null)}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </CloseButton>
      </HeaderRow>

      {/* Tap zones */}
      <Left onClick={goPrev} />
      <Right onClick={goNext} />
    </Viewer>
  );
}
