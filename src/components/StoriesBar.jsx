import styled from "styled-components";
import StoriesItem from "./StoriesItem";

const Bar = styled.div`
  display: flex;
  height: 90px;
  padding: 10px;
  gap: 10px;
  overflow-x: auto;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export default function StoriesBar({ stories, onStoryClick }) {
  return (
    <Bar>
      <StoriesItem
        story={{
          id: 0,
          username: "Your Story",
          profileUrl: "https://picsum.photos/100",
        }}
      />

      {stories.map((story, index) => (
        <StoriesItem
          key={story.id}
          story={story}
          onClick={() => onStoryClick(index)}
        />
      ))}
    </Bar>
  );
}
