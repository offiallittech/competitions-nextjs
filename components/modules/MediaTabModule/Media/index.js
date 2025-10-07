import { FileImageFilled, SearchOutlined } from "@ant-design/icons";
import {
  Avatar,
  Button,
  Image,
  Input,
  Progress,
  Switch,
  Tooltip,
  Typography,
} from "antd";
import {
  ArrowBackIcon,
  BackAngelIcon,
  CrossThickIcon,
  DotsIcon,
  FileIconNewIcon,
  FileNewIcon,
  NextAngelIcon,
  PreviewNewIcon,
  SearchIcon,
  SearchNewIcon,
  VideoNewIcon,
} from "../../../../utility/iconsLibrary";
import AppDropDown from "../../../AppDropdown";
import CanvasImage from "../CanvasImage";
import AppModal from "../../../AppModal";
import { useEffect, useState } from "react";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";
import Api from "../../../../services";
import { useDispatch, useSelector } from "react-redux";
import { notify } from "../../../../Redux/Actions/notificationActions";
import {
  setRound,
  updateMeetingsByRoundCode,
  updateRound,
} from "../../../../Redux/Actions/competitionAction";
import axios from "axios";

const Media = ({
  competition,
  round,
  medias,
  setMediaModal,
  containers,
  isBlinking,
}) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state?.auth?.user);
  const dotsMenu = [
    {
      label: "Tag people",
      value: "tag",
      image:
        "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1709328583466_users.png",
    },
    {
      label: "Download",
      value: "download",
      image:
        "https://rethink-competitions.s3.amazonaws.com/1708369239217_download.png",
    },
    {
      label: "Copy Share link",
      value: "copy",
      image:
        "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1709328598914_copy.png",
    },
    {
      label: "Delete",
      value: "delete",
      image:
        "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1709328625263_delete.png",
    },
  ];
  const [mediaList, setMediaList] = useState(medias);
  const [isVisible, setVisibility] = useState(false);
  const [preTagging, setPreTagging] = useState(false);
  const [activeIndex, setActiveIndex] = useState();
  const [sharedWithParticipants, setSharedWithParticipants] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const users = containers.flatMap((cnt) => cnt.users);

  useEffect(() => {
    setSharedWithParticipants(round?.shareMediawithParticipant);
  }, [round]);

  const onSave = async (tags) => {
    const latestTags = tags?.map((t) =>
      users?.find((u) => t?.user?.email === u?.email)
        ? { ...t, user: users?.find((u) => t?.user?.email === u?.email) }
        : t
    );

    let newTimelines = [];
    tags
      ?.filter((t) => !t?._id)
      ?.forEach((t) => {
        if (!t?.user?.users?.length) newTimelines.push(t?.user?.email);
        else t?.user?.users?.forEach((user) => newTimelines.push(user?.email));
      });

    const newMedia = medias?.find((item, idx) => idx === activeIndex);

    const response = await Api.update(
      `/round/media/update/${medias?.[activeIndex]?._id}`,
      {
        media: { ...newMedia, tags: latestTags },
        shareMediawithParticipant: round?.shareMediawithParticipant,
        timelineEmails: newTimelines,
      }
    );

    if (response?.code && response?.result) {
      setPreTagging(false);
      dispatch(
        updateMeetingsByRoundCode(response?.result?.competitionRoundCode)
      );
    }
  };

  const onDelete = async (index) => {
    const response = await Api.update(`/round/media/${medias?.[index]?._id}`);
    if (response?.code && response?.result) {
      dispatch(
        updateMeetingsByRoundCode(response?.result?.competitionRoundCode)
      );
      dispatch(notify({ type: "info", message: "Media Delete Successfully" }));
    }
  };

  const onSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearch = (query) => {
    if (query) {
      const filteredFiles = medias.filter(
        (file) =>
          file.fileName.toLowerCase().includes(query.toLowerCase()) ||
          !!file?.tags?.filter(({ user }) =>
            `${user?.firstName} ${user?.lastName}`
              .toLowerCase()
              .includes(query.toLowerCase())
          )?.length
      );
      setMediaList(filteredFiles);
    } else {
      setMediaList(medias);
    }
  };

  const consumedSize = medias.reduce((accumulator, currentValue) => {
    return accumulator + Number(currentValue?.size);
  }, 0);

  const downloadImage = async (imageUrl) => {
    try {
      const response = await fetch(imageUrl, {
        headers: { "Cache-Control": "no-cache" },
      });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      a.download = "downloaded_image.jpeg";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading the image", error);
    }
  };

  const downloadSubmission = async (competitionRoundCode) => {
    const response = await Api.get(
      `/round/media/download/${competitionRoundCode}`
    );
    if (response.code && response.result) {
      window.open(response?.result, "_blank");
    }
  };

  const handleClick = ({ key }, index) => {
    setActiveIndex(index);
    if (key == 0) {
      setVisibility(true);
      setPreTagging(true);
    } else if (key == 1) {
      downloadImage(mediaList?.[index]?.url);
    } else if (key == 2) {
      navigator.clipboard.writeText(mediaList?.[index]?.url).then(() =>
        dispatch(
          notify({
            type: "success",
            message: "Media link has been Copied to your clipboard",
          })
        )
      );
    } else {
      onDelete(index);
    }
  };

  return (
    <div className="media-module">
      <div className="mediaModuleHeader">
        <div className="mediaSearchForm">
          <div className="mediaSearchInput">
            <Input
              placeholder="Search media"
              value={searchQuery}
              onChange={onSearch}
              onBlur={(e) => handleSearch(e.target.value)}
              onPressEnter={(e) => handleSearch(e.target.value)}
            />
            {searchQuery ? (
              <button
                className="buttonClose"
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  handleSearch("");
                }}
              >
                <CrossThickIcon />
              </button>
            ) : null}
          </div>
          <button className="buttonSearch" type="button">
            <SearchNewIcon />
          </button>
        </div>

        {user?.email !== "kundan@litschool.in" ? (
          <div className="mediaUploadedSize">
            <Progress
              type="circle"
              percent={(consumedSize / 1000000 / 1000) * 100}
              showInfo={false}
            />
            <div className="uploadedSize">
              {(consumedSize / 1000000).toFixed(2)}/1000 mb used
            </div>
          </div>
        ) : null}
        {!!medias.length ? (
          <div className="uploadFiles">
            <FileIconNewIcon />{" "}
            <span className="text">
              {medias?.length} {medias.length == 1 ? "file" : "files"}
            </span>
          </div>
        ) : null}
      </div>
      {!!mediaList?.length ? (
        <div className="mediaModuleContent">
          <div className="mediaModuleSubhead">
            <div className="buttons">
              {consumedSize / 1000000 < 1000 ||
              user?.email !== "kundan@litschool.in" ? (
                <Button type="primary" onClick={() => setMediaModal(true)}>
                  Upload Media
                </Button>
              ) : null}
              <Button
                type="secondary"
                onClick={() => downloadSubmission(round?.competitionRoundCode)}
              >
                Download Media
              </Button>
            </div>
            <div className="mediaModuleSwitcher">
              <span className="lbl">Share Media With Participants</span>

              <Switch
                className={isBlinking ? "isBlinking" : ""}
                checked={sharedWithParticipants}
                onChange={async (e) => {
                  setSharedWithParticipants(e);
                  const res = await Api.post("/round/live-media", {
                    competitionRoundCode: round?.competitionRoundCode,
                    shareMediawithParticipant: e,
                  });
                  if (res?.result) {
                    dispatch(setRound(res?.result));
                    // dispatch(
                    //   updateRound({
                    //     shareMediawithParticipant: e,
                    //     competitionRoundCode: round.competitionRoundCode,
                    //   })
                    // );
                  }
                }}
              />
            </div>
          </div>
          <div className="mediaModuleList">
            {mediaList?.map((media, index) => (
              <div className="mediaModuleItem">
                <div className="mediaModuleBox">
                  <div className="mediaModuleBoxHead">
                    <div className="mediaModuleBoxFile">
                      {media?.url?.includes(".mp4") ||
                      media?.url?.includes(".mov") ? (
                        <VideoNewIcon />
                      ) : (
                        <PreviewNewIcon />
                      )}
                      <span className="mediaModuleBoxFileName">
                        {media?.fileName}
                      </span>
                    </div>
                    <div className="mediaModuleBoxDropdown">
                      <AppDropDown
                        label={<DotsIcon />}
                        menu={
                          !media?.tags?.length
                            ? dotsMenu
                            : dotsMenu?.map((item) =>
                                item?.value === "tag"
                                  ? { ...item, label: "Edit Tags" }
                                  : item
                              )
                        }
                        onClick={(e) => handleClick(e, index)}
                      />
                    </div>
                  </div>
                  <div
                    className="mediaModuleBoxImage"
                    onClick={() => {
                      setActiveIndex(index);
                      setVisibility(true);
                    }}
                  >
                    <img
                      src={
                        media?.url?.includes(".mp4") ||
                        media?.url?.includes(".mov")
                          ? media?.thumb_nail
                          : // ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1708108106842_image.jpg"
                            media?.url
                      }
                    />
                    {!!media?.tags?.length ? (
                      <div className="mediaModuleBoxAvatars">
                        {media?.tags?.map((t) =>
                          t?.user?.imageURL ? (
                            <Tooltip
                              title={
                                t?.user?.firstName
                                  ? `${t?.user?.firstName} ${
                                      t?.user?.lastName ? t?.user?.lastName : ""
                                    }`
                                  : t?.user?.containerName
                              }
                            >
                              <Avatar src={t?.user?.imageURL} />
                            </Tooltip>
                          ) : (
                            <Tooltip
                              title={
                                t?.user?.firstName
                                  ? `${t?.user?.firstName} ${
                                      t?.user?.lastName ? t?.user?.lastName : ""
                                    }`
                                  : t?.user?.containerName
                              }
                            >
                              <AppNameAvater user={t?.user} />
                              <Avatar className="tooltipPlaceholder" />
                            </Tooltip>
                          )
                        )}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="tasksContentPlaceholder">
          <div className="tasksContentPlaceholderInner">
            <div className="tasksContentPlaceholderImage">
              <Image
                src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1712124787490_Group_3459.png"
                alt="empty Image"
                preview={false}
              />
            </div>

            <Typography.Text className="tasksContentPlaceholderText">
              No Results found
            </Typography.Text>
          </div>
        </div>
      )}
      <AppModal
        className="mediaPreviewModal"
        isVisible={isVisible}
        closable={true}
        destroyOnClose={true}
        onCancel={() => {
          setActiveIndex(null);
          setVisibility(false);
          setPreTagging(false);
        }}
      >
        <>
          <CanvasImage
            key={activeIndex}
            index={activeIndex}
            preTagging={preTagging}
            mediaUrl={medias?.[activeIndex]?.url}
            mediaType={
              round?.media?.[activeIndex]?.url?.includes(".mp4") ||
              round?.media?.[activeIndex]?.url?.includes(".mov")
                ? "video"
                : "image"
            }
            selectedTags={
              !!round?.media?.[activeIndex]?.tags?.length
                ? round?.media?.[activeIndex]?.tags
                : []
            }
            competition={competition}
            containers={containers}
            users={users}
            onDelete={onDelete}
            onTagSelection={onSave}
            downloadSingleMedia={downloadImage}
          />
          <div className="mediaPopupPagination">
            <div className="mediaPopupPaginationHolder">
              <span
                className="buttonArrow"
                onClick={() =>
                  !!activeIndex
                    ? setActiveIndex((prev) => prev - 1)
                    : setActiveIndex(medias?.length - 1)
                }
              >
                <BackAngelIcon />
              </span>
              <span className="mediaSlideCounter">
                {activeIndex + 1}/{mediaList?.length}
              </span>
              <span
                className="buttonArrow"
                onClick={() =>
                  activeIndex < medias?.length - 1
                    ? setActiveIndex((prev) => prev + 1)
                    : setActiveIndex(0)
                }
              >
                <NextAngelIcon />{" "}
              </span>
            </div>
          </div>
        </>
      </AppModal>
    </div>
  );
};

export default Media;
