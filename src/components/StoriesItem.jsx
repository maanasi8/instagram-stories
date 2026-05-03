import { Plus } from "phosphor-react";
import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-width: 70px;
  cursor: pointer;
`;

const ImageWrapper = styled.div`
  position: relative;
`;

const RingWrapper = styled.div`
  width: 65px;
  height: 65px;
  border-radius: 50%;
  padding: 2px;
  background: ${(p) =>
    p.$hasStory
      ? "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)"
      : "transparent"};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Img = styled.img`
  width: ${(p) => (p.$hasStory ? "57px" : "61px")};
  height: ${(p) => (p.$hasStory ? "57px" : "61px")};
  border-radius: 50%;
  object-fit: cover;
  border: ${(p) => (p.$hasStory ? "2px solid #fff" : "2px solid #dbdbdb")};
`;

const Badge = styled.div`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #000000;
  border: 2px solid white;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Username = styled.p`
  font-size: 12px;
  margin: 0;
  max-width: 64px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: center;
`;

export default function StoriesItem({ story, onClick }) {
  const hasStory = !!story.imageUrls;

  return (
    <Wrapper onClick={() => hasStory && onClick && onClick()}>
      <ImageWrapper>
        <RingWrapper $hasStory={hasStory}>
          <Img src={story.profileUrl} $hasStory={hasStory} />
        </RingWrapper>

        {!hasStory && (
          <Badge>
            <Plus size={10} color="#fff" weight="bold" />
          </Badge>
        )}
      </ImageWrapper>

      <Username>{story.username}</Username>
    </Wrapper>
  );
}
