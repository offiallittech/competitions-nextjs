import { DeleteOutlined, ReloadOutlined } from "@ant-design/icons";
import { Alert, Button, Card, Image, message, Progress, Upload } from "antd";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { notify } from "../../../../Redux/Actions/notificationActions";

const MediaUploadBox = ({
  children,
  setImageUploaded,
  status,
  fileCount,
  setStatus,
  setFileCount,
  errorCount,
  setErrorCount,
  imageResponses,
  setImageResponses,
}) => {
  const dispatch = useDispatch();
  const [totalPercent, setTotalPercent] = useState(0);

  const authDetails = useSelector((state) => state.auth);

  const beforeUpload = (file) => {
    const maxSize = 1024 * 1024 * 1024;
    if (
      !(
        file.type === "image/jpg" ||
        file.type === "image/jpeg" ||
        file.type === "video/mp4"
      )
    ) {
      setErrorCount((prev) => prev + 1);
      dispatch(
        notify({
          type: "error",
          message: "You cannot upload other than jpg, jpeg or mp4",
        })
      );
      return false;
    } else if (
      file.size > maxSize &&
      (authDetails?.user?.email !== "kundan@litschool.in" && authDetails?.user?.role !== "CREW")
    ) {
      setErrorCount((prev) => prev + 1);
      dispatch(
        notify({ type: "error", message: "You cannot upload more than 1GB" })
      );
      return false;
    }
    return true;
  };

  const props = {
    name: "file",
    multiple: true,
    action: process.env.NEXT_PUBLIC_UPLOAD_URL,
    accept: [".jpg", ".jpeg", ".mp4", ".mov"],

    headers: {
      Authorization: authDetails.slamittToken
        ? `Bearer ${authDetails.slamittToken}`
        : null,
    },
    onChange(info) {
      const { status } = info.file;
      let countPercentage = true;

      if (status === "done") {
        const images = [
          ...imageResponses,
          {
            fileName: info.file.response.result.key,
            url: info.file.response.result.location,
            size: info.file.response.result.size,
            thumb_nail:
              info.file.response.result.location?.includes(".mp4") ||
              info.file.response.result.location?.includes(".mov")
                ? info.file.response.result.thumbnailName
                : "",
          },
        ];
        setImageResponses(images);

        if (images?.length === fileCount?.length) {
          countPercentage = false;
          if (!errorCount) {
            setStatus("done");
          } else setStatus("error");
          setTotalPercent(0);
          setImageUploaded(images);
        }
      } else if (status === "error") {
        setStatus("error");
      }

      const files = info.fileList.filter(
        (f) =>
          (f.size < 1024 * 1024 * 1024 ||
            authDetails?.user?.email === "kundan@litschool.in" ||
            authDetails?.user?.role === "CREW") &&
          (f.type === "image/jpg" ||
            f.type === "image/jpeg" ||
            f.type === "video/mp4")
      );
      setFileCount(files);
      const totalPercentage = files.reduce(
        (acc, file) => acc + file.percent || 0,
        0
      );
      if (countPercentage) setTotalPercent(totalPercentage / files.length);
    },
    beforeUpload: beforeUpload,
    showUploadList: false,
  };

  switch (status) {
    case "initial":
      return (
        <>
          <Upload.Dragger {...props}>
            {!!Math.round(totalPercent) ? null : { ...children }}
          </Upload.Dragger>
          {!!Math.round(totalPercent) ? (
            <Progress
              type="circle"
              showInfo={false}
              percent={Math.round(totalPercent)}
            />
          ) : null}
        </>
      );
    case "done":
      return (
        <Card className="uploadWidget">
          <Image
            src={
              "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1709197853609_Group_239028.png"
            }
            alt="id-card"
            preview={false}
            height={200}
            width={300}
          />
        </Card>
      );
    case "error":
      return (
        <Card className="mediaUploadErrorCard">
          <Image
            src={
              "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1711953660406_image_122.png"
            }
            alt="id-card"
            preview={false}
            height={200}
            width={300}
          />
          <strong className="mediaUploadErrorCardTitle">
            Oops, files were not uploaded
          </strong>
          <span className="mediaUploadErrorCardText">
            Kindly ensure a total file limit of 1 GB has not been exceeded and
            your files are in jpg, jpeg, or mp4 format.
          </span>
        </Card>
      );
  }
};

export default MediaUploadBox;
