import { Button } from "antd";
import AppModal from "../../../AppModal";
import MediaUploadBox from "../MediaUploadBox";
import { InboxOutlined } from "@ant-design/icons";
import { useState } from "react";
import CanvasImage from "../CanvasImage";
import { UploadIcon } from "../../../../utility/iconsLibrary";
import Api from "../../../../services";
import { useDispatch, useSelector } from "react-redux";
import { updateMeetingsByRoundCode } from "../../../../Redux/Actions/competitionAction";
import { notify } from "../../../../Redux/Actions/notificationActions";

const UploadMediaModal = ({
  competition,
  round,
  containers,
  isVisible,
  closeHandler,
  setBlinking,
}) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [status, setStatus] = useState("initial");
  const [fileCount, setFileCount] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [imageResponses, setImageResponses] = useState([]);

  const onSuccess = async (images) => {
    setTimeout(() => {
      setStatus("initial");
      setErrorCount(0);
      setFileCount(0);
      setBlinking(true);
      setImageResponses([]);
      closeHandler();
    }, 5000);
    const response = await Api.post(
      `/round/media/${round?.competitionRoundCode}`,
      {
        competitionRoundCode: round?.competitionRoundCode,
        media: images,
      }
    );
    if (response?.code && response?.result) {
      dispatch(
        notify({ type: "success", messgae: "Media Uploaded Successfully" })
      );
      dispatch(updateMeetingsByRoundCode(round?.competitionRoundCode));
    }
  };

  return (
    <AppModal
      className="mediaUploadModal"
      isVisible={isVisible}
      destroyOnClose={true}
      onCancel={() => {
        setTimeout(() => setFileCount(0), 1000);
        setFileCount(0);
        setErrorCount(0);
        setStatus("initial");
        closeHandler();
      }}
    >
      <>
        {status === "initial" ? (
          <>
            <strong className="title">Upload Media files</strong>
            {(user?.email !== "kundan@litschool.in" && user?.role !== "CREW") ? (
              !fileCount?.length ? (
                <span className="subtitle">
                  You may upload up to 1GB of files
                </span>
              ) : (
                <span className="subtitle">
                  {fileCount?.length === 1
                    ? "1 file is"
                    : `${fileCount?.length} files are`}{" "}
                  being uploaded, hold on tight!
                </span>
              )
            ) : null}
          </>
        ) : status === "done" ? (
          <strong className="title">All Your Files Have been Uploaded!</strong>
        ) : null}
        <div className="mediaUploadProgress">
          <MediaUploadBox
            key={isVisible}
            setImageUploaded={onSuccess}
            status={status}
            setStatus={setStatus}
            setFileCount={setFileCount}
            fileCount={fileCount}
            errorCount={errorCount}
            setErrorCount={setErrorCount}
            imageResponses={imageResponses}
            setImageResponses={setImageResponses}
          >
            <>
              <p className="ant-upload-drag-icon">
                <UploadIcon />
              </p>
              <p className="ant-upload-hint">{`or drop file to upload`}</p>
            </>
          </MediaUploadBox>
        </div>
      </>
    </AppModal>
  );
};

export default UploadMediaModal;
