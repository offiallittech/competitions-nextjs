import React, { useEffect, useState } from "react";

const AppYoutubeEmbeding = ({ embedId }) => {
  const [link, setLink] = useState("");

  useEffect(() => {
    const url = new URL(embedId);
    setLink(url?.searchParams?.get("v"));
  }, [embedId]);

  return (
    <div className="video-responsive lecturesResourcesYoutubeVideo">
      <iframe
        width="853"
        height="480"
        src={`https://www.youtube.com/embed/${link}`}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="Embedded youtube"
      />
    </div>
  );
};

export default AppYoutubeEmbeding;
