import { Button, Image, Typography } from "antd";
import { useState } from "react";
import UploadMediaModal from "./UploadMediaModal";
import Media from "./Media";
import { useSelector } from "react-redux";

const EmptyState = ({ competition, setMediaModal }) => {
  const user = useSelector((state) => state.auth.user);
  return (
    <div className="tasksContentPlaceholder">
      <div className="tasksContentPlaceholderInner">
        <div className="tasksContentPlaceholderImage">
          <Image
            src="https://rethink-competitions.s3.amazonaws.com/1709186737458_image_530_1.png"
            alt="empty Image"
            preview={false}
          />
        </div>
        <Typography.Text className="tasksContentPlaceholderText">
          Upload Photos/Videos and tag your participants! Enable your
          participants to build a robust profile.
        </Typography.Text>
        {(user?.email !== "kundan@litschool.in" && user?.role !== "CREW") ? (
          <Typography.Text className="tasksContentPlaceholderText">
            *You may upload upto 1 GB of media files
          </Typography.Text>
        ) : null}
        <Button type="primary" onClick={() => setMediaModal(true)}>
          Upload Media
        </Button>{" "}
      </div>
    </div>
  );
};

const MediaTabModule = ({ competition, round, containers }) => {
  const [mediaModal, setMediaModal] = useState(false);
  const [isBlinking, setBlinking] = useState(false);

  return (
    <div class="mediaModuleContainer">
      <div class="mediaModuleBloack">
        {!round?.media?.length ? (
          <EmptyState competition={competition} setMediaModal={setMediaModal} />
        ) : (
          <Media
            key={round?.media}
            competition={competition}
            round={round}
            medias={round?.media}
            setMediaModal={setMediaModal}
            containers={containers}
            isBlinking={isBlinking}
            setBlinking={setBlinking}
          />
        )}
      </div>
      <UploadMediaModal
        competition={competition}
        round={round}
        isVisible={mediaModal}
        closeHandler={() => {
          setMediaModal(false);
          setTimeout(() => setBlinking(false), 5000);
        }}
        setBlinking={setBlinking}
      />
    </div>
  );
};

export default MediaTabModule;
