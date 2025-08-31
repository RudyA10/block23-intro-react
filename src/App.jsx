import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState();

  // Info about selected Show
  function EpisodeDetails() {
    if (!selectedEpisode) {
      return (
        <section className="details">
          <h1>Episode Details</h1>
          <p>Select an episode to view more details.</p>
        </section>
      );
    }

    return (
      <section className="details">
        <h1>Episode: {selectedEpisode.id}</h1>
        <p>{selectedEpisode.title}</p>
        <p className="desc">{selectedEpisode.description}</p>
      </section>
    );
  }

  function EpisodeList() {
    return (
      <section className="list">
        <h1>Episodes: </h1>
        <ul className="list">
          {episodes.map((episode) => (
            <li key={episode.id} onClick={() => setSelectedEpisode(episode)}>
              {episode.title}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <>
      <header>
        <h1>Dark Echos</h1>
      </header>
      <main>
        <EpisodeList />
        <EpisodeDetails />
      </main>
    </>
  );
}
