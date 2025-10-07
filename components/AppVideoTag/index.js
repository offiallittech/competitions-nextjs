import { useRef, useState } from "react";
import { PlayNewIcon } from "../../utility/iconsLibrary";
import { ReloadOutlined } from "@ant-design/icons";
import AppModal from "../AppModal";
import CanvasImage from "../modules/MediaTabModule/CanvasImage";

const AppVideoTag = ({
  url,
  playOnModal = false,
  showReset = false,
  onReset = () => {},
}) => {
  const videoRef = useRef();
  const [isPlaying, setIsPlaying] = useState(false);
  const [boxView, setBoxView] = useState(false);

  const handlePlayPause = () => {
    if (playOnModal) setBoxView(true);
    else {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    console.log(`The video is ${video.duration} seconds long.`);
  };

  return (
    <div className="lecturesResourcesVideo">
      <video
        ref={videoRef}
        src={url}
        controls={isPlaying}
        onLoadedMetadata={handleLoadedMetadata}
      />{" "}
      {isPlaying ? null : (
        <span className="playVideoButton" onClick={handlePlayPause}>
          <PlayNewIcon />
        </span>
      )}
      {showReset ? (
        <span className="resetVideoButton" onClick={() => onReset()}>
          <ReloadOutlined />
        </span>
      ) : null}
      <AppModal
        className={"mediaPreviewModal"}
        isVisible={boxView}
        onCancel={() => setBoxView(false)}
        destroyOnClose={true}
      >
        <CanvasImage mediaUrl={url} mediaType={"video"} from="HIGHLIGHT" />
      </AppModal>
    </div>
  );
};

export default AppVideoTag;
