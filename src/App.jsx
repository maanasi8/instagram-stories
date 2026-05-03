import { useState, useEffect } from "react";
import styled from "styled-components";
import NavBar from "./components/NavBar";
import StoriesBar from "./components/StoriesBar";
import StoriesViewer from "./components/StoriesViewer";

const AppContainer = styled.div`
  max-width: 430px;
  height: 100vh;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
`;

const Content = styled.div`
  flex: 1;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
`;

function App() {
  const [stories, setStories] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);

  useEffect(() => {
    fetch("/stories.json")
      .then((res) => res.json())
      .then((data) => setStories(data));
  }, []);

  return (
    <AppContainer>
      <NavBar />
      <StoriesBar stories={stories} onStoryClick={setCurrentIndex} />
      <Content />
      {currentIndex !== null && (
        <StoriesViewer
          stories={stories}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
        />
      )}
    </AppContainer>
  );
}

export default App;
