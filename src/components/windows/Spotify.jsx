import React from "react";

import MacWindow from "./MacWindow";
import "./spotify.scss";
const Spotify = ({windowName,windowsState,setWindowsState}) => {
  return (
    <MacWindow 
    windowName={windowName}  windowsState={windowsState}  setWindowsState={setWindowsState}
    
    width="20rem">
      <div className="spotify_window">
        <iframe
          data-testid="embed-iframe"
          style={{ borderRadius: "12px" }}
          src="https://open.spotify.com/embed/playlist/37i9dQZF1E4mZvA09hvuJo?utm_source=generator&theme=0"
          width="100%"
          height="352"
          frameBorder="0"
          allowFullScreen=""
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </div>
    </MacWindow>
  );
};

export default Spotify;
