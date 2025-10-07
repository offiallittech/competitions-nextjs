import { Avatar, Button, Image, Input, Select, Tabs } from "antd";
import AppModal from "../../../../AppModal";
import { useEffect, useState } from "react";
import AppUploadBox from "../../../../AppUploadBox";
import {
  AudioOutlineIcon,
  AudioWaveIcon,
  CheckNewIcon,
  CrossIcon,
  CrossNewIcon,
  ErrorNewIcon,
  ExplainCircleIcon,
  EyeHideIcon,
  EyeIcon,
  EyeNewCrossIcon,
  FileIconNewIcon,
  FileNewIcon,
  InfoYellowIcon,
  LinkIcon,
  PlayNewIcon,
  PlayOutlineIcon,
  ResetThickIcon,
  SortAbleIcon,
  VerifiedIcon,
  VideoCameraIcon,
  VideoNewIcon,
  VideoOutlineIcon,
} from "../../../../../utility/iconsLibrary";
import SortableList, { SortableItem, SortableKnob } from "react-easy-sort";
import { arrayMoveImmutable } from "array-move";
import { ReloadOutlined } from "@ant-design/icons";
import AppVideoTag from "../../../../AppVideoTag";
import { data } from "autoprefixer";
import { compareArrays, isValidURL } from "../../../../../utility/common";
import AppSelect from "../../../../AppSelect";
import AddLecturerModal from "./addLecturerModal";
import Api from "../../../../../services";
import AppYoutubeEmbeding from "../../../../AppYoutubeEmbedding";

const FileResource = ({ index, rsc, setResources }) => {
  return (
    <div className="lecturesResourcesBox">
      <SortAbleIcon className="sortAbaleIcon" />
      <div className="lecturesResourcesBoxContent">
        <div className="lecturesResourcesFileBox">
          {rsc?.file?.location ? (
            <div className="lecturesResourcesFileName">
              <FileNewIcon />
              <span className="fileName">{rsc?.file?.originalname}</span>
            </div>
          ) : (
            <AppUploadBox
              multiple={false}
              fileSize={500}
              setImageUploaded={(file) =>
                setResources((prev) =>
                  prev?.map((it, i) =>
                    index === i ? { ...it, file: file?.result } : it
                  )
                )
              }
            >
              <>
                <div className="icon iconFile">
                  <FileNewIcon />
                </div>
                <strong className="title">Upload File</strong>
                <span className="subtext">You may upload up to 1.5 GB</span>
              </>
            </AppUploadBox>
          )}
        </div>
        <Input
          value={rsc?.description}
          onChange={(e) => {
            const newValue = e.target.value;
            const words = newValue.trim().split(" ");

            if (words?.length <= 120)
              setResources((prev) =>
                prev?.map((it, i) =>
                  index === i ? { ...it, description: e.target.value } : it
                )
              );
          }}
          placeholder="Add supporting description for the file here..."
        />
      </div>
    </div>
  );
};

const LinkResource = ({ index, rsc, setResources }) => {
  const [link, setLink] = useState(rsc?.file?.url);
  const [validate, setValidate] = useState(true);
  const [isYoutube, setYoutube] = useState(rsc?.isYoutube);
  const checkVideo = async (id) => {
    const utLink = id?.split("https://www.youtube.com/watch?v=")?.[1];

    if (utLink)
      try {
        const res = await fetch(
          `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${utLink}&format=json`
        );
        if (!res.ok) {
          return false;
        } else {
          const video = await res.json();
          return video?.title;
        }
      } catch (error) {
        console.log(error);
      }
    else return false;
  };
  function isValidUrl(url) {
    try {
      new URL(url);
      return true;
    } catch (error) {
      return false;
    }
  }
  const handleLink = async () => {
    const ytVideo = await checkVideo(link);
    if (isValidUrl(link)) {
      setResources((prev) =>
        prev?.map((r, idx) =>
          idx === index
            ? {
                ...r,
                file: { url: link },
                title: !!ytVideo ? ytVideo : "",
                isYoutube: !!ytVideo,
              }
            : r
        )
      );
      setYoutube(!!ytVideo);
      setValidate(true);
    } else {
      setYoutube(false);
      setValidate(false);
    }
  };

  return (
    <div className="lecturesResourcesBox">
      <SortAbleIcon className="sortAbaleIcon" />
      <div className="lecturesResourcesBoxContent">
        {" "}
        <div className="lecturesResourcesLinkField">
          {rsc?.isYoutube ? (
            <span className="anticon iconLink">
              <Avatar src="https://rethink-competitions.s3.amazonaws.com/1722533417226_youtube.png" />
            </span>
          ) : (
            <LinkIcon className="iconLink" />
          )}
          <Input
            placeholder="Enter URL here"
            value={link}
            onChange={(e) => {
              setLink(e.target.value);
            }}
          />
          {!validate ? (
            <span className="lecturesMessage">
              <ErrorNewIcon className="iconError" />
              Enter a valid link or Youtube Id
            </span>
          ) : null}

          {rsc?.file?.url === link && link ? (
            <Button
              className="lecturesResourcesResetButton"
              disabled={rsc?.isHidden}
              onClick={() => {
                setLink("");
                setResources((prev) =>
                  prev?.map((r, idx) =>
                    idx === index
                      ? {
                          ...r,
                          file: { url: "" },
                          isYoutube: false,
                        }
                      : r
                  )
                );
              }}
            >
              <ResetThickIcon />
            </Button>
          ) : (
            <Button
              className="lecturesResourcesButton"
              disabled={rsc?.file?.url === link || rsc?.isHidden}
              onClick={handleLink}
            >
              add
            </Button>
          )}
        </div>
        {isYoutube && rsc?.file?.url ? (
          <div className="lecturesResourcesLinkField">
            <AppYoutubeEmbeding embedId={rsc?.file?.url} />
          </div>
        ) : null}
        <Input
          value={rsc?.description}
          onChange={(e) => {
            const newValue = e.target.value;
            const words = newValue.trim().split(" ");

            if (words?.length <= 120)
              setResources((prev) =>
                prev?.map((it, i) =>
                  index === i ? { ...it, description: e.target.value } : it
                )
              );
          }}
          placeholder="Add supporting description for the link here..."
        />
      </div>
    </div>
  );
};

const AudioResource = ({ index, rsc, setResources }) => {
  const [file, setFile] = useState(rsc);

  return (
    <div className="lecturesResourcesBox">
      <SortAbleIcon className="sortAbaleIcon" />
      <div className="lecturesResourcesBoxContent">
        <div className="lecturesResourcesFileBox">
          {rsc?.file?.location ? (
            <div className="lecturesResourcesFileName">
              <audio src={rsc?.file?.location} controls />
              {/* <AudioOutlineIcon className="iconAudio" />
              <span className="fileName">{rsc?.file?.originalname}</span> */}
            </div>
          ) : (
            <AppUploadBox
              multiple={false}
              accept={[".mp3", ".wav", ".aiff", ".mpeg"]}
              fileSize={120}
              setImageUploaded={(file) =>
                setResources((prev) =>
                  prev?.map((it, i) =>
                    index === i ? { ...it, file: file?.result } : it
                  )
                )
              }
            >
              <>
                <div className="icon iconAudio">
                  <AudioOutlineIcon />
                </div>
                <strong className="title">Upload Audio</strong>
                <span className="subtext">You may upload up to 120 MB</span>
              </>
            </AppUploadBox>
          )}
        </div>
        <Input
          value={rsc?.description}
          onChange={(e) => {
            const newValue = e.target.value;
            const words = newValue.trim().split(" ");

            if (words?.length <= 120)
              setResources((prev) =>
                prev?.map((it, i) =>
                  index === i ? { ...it, description: e.target.value } : it
                )
              );
          }}
          placeholder="Add supporting description for the audio here..."
        />
      </div>
    </div>
  );
};

const VideoResource = ({
  index,
  rsc,
  setResources,
  lecturers,
  addLecturer,
  updateLecturer,
}) => {
  const [lecturerModal, setLecturerModal] = useState(false);
  const [search, setSearch] = useState(false);

  return (
    <div className={`lecturesResourcesBox`}>
      <SortAbleIcon className="sortAbaleIcon" />
      <div className="lecturesResourcesBoxContent">
        <div className="lecturesResourcesFileBox videoField">
          <Input
            value={rsc?.title}
            onChange={(e) => {
              const newValue = e.target.value;
              const words = newValue.trim().split(" ");
              if (words?.length <= 20)
                setResources((prev) =>
                  prev?.map((it, i) =>
                    index === i ? { ...it, title: e.target.value } : it
                  )
                );
              else e.preventDefault();
            }}
            placeholder="Video Title*"
          />
          {rsc?.file?.location && !rsc?.title ? (
            <span className="error">Video Title is required</span>
          ) : null}
        </div>

        <div className="lecturesResourcesFileBox">
          {rsc?.file?.location ? (
            <div className="lecturesResourcesFileName videoBox">
              {/* <VideoCameraIcon className="iconAudio" /> */}
              <AppVideoTag
                url={rsc?.file?.location}
                showReset
                onReset={() =>
                  setResources((prev) =>
                    prev?.map((it, i) =>
                      index === i ? { ...it, file: null } : it
                    )
                  )
                }
              />
              {/* <span className="fileName">{rsc?.file?.originalname}</span> */}
            </div>
          ) : (
            <AppUploadBox
              multiple={false}
              accept={[".mp4", ".mov"]}
              fileSize={1500}
              setImageUploaded={(file) =>
                setResources((prev) =>
                  prev?.map((it, i) =>
                    index === i ? { ...it, file: file?.result } : it
                  )
                )
              }
            >
              <>
                <div className="icon iconVideo">
                  <VideoCameraIcon />
                </div>
                <strong className="title">Upload Video</strong>
                <span className="subtext">You may upload up to 1.5 GB</span>
              </>
            </AppUploadBox>
          )}
        </div>
        {console.log(lecturers)}
        <div className="lecturesResourcesFileBox lecturesResourcesSelectBox">
          <AppSelect
            placeholder={"Lecturer Name*"}
            open={search && !rsc?.lecturer?.label}
            option={lecturers?.map((it, i) => ({
              ...it,
              label: `${it?.firstName} ${it?.lastName ? it?.lastName : ""}`,
              value: `${it?.firstName} ${
                it?.lastName ? it?.lastName : ""
              }-${i}`,
              image: it?.imageURL,
            }))}
            value={rsc?.lecturer}
            onChange={(e) => {
              setSearch(false);
              const lecturer = lecturers?.find(
                (it, i) =>
                  `${it?.firstName} ${
                    it?.lastName ? it?.lastName : ""
                  }-${i}` === e
              );
              setResources((prev) =>
                prev?.map((it, i) => (index === i ? { ...it, lecturer } : it))
              );
            }}
            onPressEnter={(e) => {
              if (e.target.value.trim() !== "") {
                setSearch(true);
              } else setSearch(false);

              if (e.key === "Enter" && e.target.value.trim() === "") return;

              if (e.key === "Enter" && e.target.value.trim() !== "") {
                console.log(e.target);
                const filtered = lecturers
                  ?.map((it, i) => ({
                    ...it,
                    label: `${it?.firstName} ${
                      it?.lastName ? it?.lastName : ""
                    }`,
                  }))
                  .filter((option) =>
                    option.label
                      .toLowerCase()
                      .includes(e.target.value.toLowerCase())
                  );
                console.log(filtered);
                if (!filtered?.length) {
                  setSearch(false);
                  const newLecturer = {
                    value: Math.random(),
                    label: e?.target?.value,
                    firstName: e?.target?.value?.split(" ")?.[0],
                    lastName: e?.target?.value?.split(" ")?.[1],
                    isVerified: false,
                  };
                  addLecturer(newLecturer);
                  setResources((prev) =>
                    prev?.map((it, i) =>
                      index === i ? { ...it, lecturer: newLecturer } : it
                    )
                  );
                }
              }

              // if (
              //   e.key === "Enter" &&
              //   !e.target.value.trim().match(/^[^a-zA-Z0-9]+$/)
              // ) {
              //   console.log("false");
              //   setSearch(false);
              //   const lecturer = lecturers?.find(
              //     (it) => it?.label === e.target.value
              //   );
              //   if (!lecturer) {
              //     const newLecturer = {
              //       value: Math.random(),
              //       label: e.target.value,
              //       firstName: e?.target?.value?.split(" ")?.[0],
              //       lastName: e?.target?.value?.split(" ")?.[1],
              //       isVerified: false,
              //     };
              //     addLecturer(newLecturer);
              //     setResources((prev) =>
              //       prev?.map((it, i) =>
              //         index === i ? { ...it, lecturer: newLecturer } : it
              //       )
              //     );
              //   } else {
              //     setResources((prev) =>
              //       prev?.map((it, i) =>
              //         index === i ? { ...it, lecturer } : it
              //       )
              //     );
              //   }
              // }
            }}
            allowClear={true}
            notFoundContent={null}
            showArrow={false}
            showSearch={true}
            searchForLabel={true}
            showNameAvatar={true}
          />
          {rsc?.lecturer ? (
            !rsc?.lecturer?.isVerified ? (
              <Button
                className="buttonAddLecture"
                onClick={() => setLecturerModal(true)}
              >
                <InfoYellowIcon />
                ADD LECTURER
              </Button>
            ) : (
              <VerifiedIcon className="iconVerify" />
            )
          ) : null}
        </div>

        <Input
          value={rsc?.description}
          onChange={(e) => {
            const newValue = e.target.value;
            const words = newValue.trim().split(" ");

            if (words?.length <= 120)
              setResources((prev) =>
                prev?.map((it, i) =>
                  index === i ? { ...it, description: e.target.value } : it
                )
              );
          }}
          placeholder="Add supporting description for the video here..."
        />
      </div>
      <AddLecturerModal
        key={lecturerModal}
        name={rsc?.lecturer?.label}
        isVisible={lecturerModal}
        onCancel={() => setLecturerModal(false)}
        onSave={async (data) => {
          const newLecturer = {
            ...rsc?.lecturer,
            ...data,
            isVerified: true,
            label: `${data?.firstName} ${data?.lastName ? data?.lastName : ""}`,
            image: data?.imageURL,
          };
          const res = await Api.post("/lecturer", newLecturer);
          if (res) {
            setResources((prev) =>
              prev?.map((it, i) =>
                index === i ? { ...it, lecturer: newLecturer } : it
              )
            );
            updateLecturer(newLecturer, newLecturer?.value);
            setLecturerModal(false);
          }
        }}
      />
    </div>
  );
};

const CreateResourceModal = ({ round, isVisible, onCancel, onSave }) => {
  const [resources, setResources] = useState([]);
  const [lecturers, setLecturers] = useState();

  const fetchLecturers = async () => {
    const res = await Api.get("lecturer");
    if (res) {
      setLecturers(
        res?.result?.map((it) => ({
          ...it,
          label: `${it?.firstName} ${it?.lastName ? it?.lastName : ""}`,
          image: it?.imageURL,
        }))
      );
    }
  };

  const addLecturer = (newLecturer) => {
    setLecturers((prev) => [...prev, newLecturer]);
  };

  const updateLecturer = (newLecturer, value) => {
    setLecturers((prev) =>
      prev?.map((it, i) => (value === it?.value ? newLecturer : it))
    );
  };

  useEffect(() => {
    setResources(round?.submissionsSettings?.resources);
    fetchLecturers();
  }, [round?.submissionsSettings?.resources]);

  const handleButtonClick = (num) => {
    const targetDiv = document.querySelector(`#resourceNo-${num}`);
    if (targetDiv) {
      targetDiv.scrollIntoView({ behavior: "smooth" });
    } else {
      console.error("Target div not found!");
    }
  };

  const handleNewFile = () => {
    setResources((prev) => [...prev, { type: "FILE", description: "" }]);
    setTimeout(() => handleButtonClick(resources?.length + 1), 500);
  };

  const handleNewLink = () => {
    setResources((prev) => [...prev, { type: "LINK", description: "" }]);
    setTimeout(() => handleButtonClick(resources?.length + 1), 500);
  };

  const handleNewAudio = () => {
    setResources((prev) => [...prev, { type: "AUDIO", description: "" }]);
    setTimeout(() => handleButtonClick(resources?.length + 1), 500);
  };

  const handleNewVideo = () => {
    setResources((prev) => [...prev, { type: "VIDEO", description: "" }]);
    setTimeout(() => handleButtonClick(resources?.length + 1), 500);
  };

  const onSortEnd = (oldIndex, newIndex) => {
    const newResources = arrayMoveImmutable(resources, oldIndex, newIndex);
    setResources(newResources);
  };

  const validateResources = () => {
    const isValid = resources.every((rsc) => {
      if (rsc?.type === "VIDEO")
        return (
          (rsc?.title &&
            rsc?.file?.location &&
            (rsc?.lecturer?.firstName || rsc?.lecturer?.label)) ||
          rsc?.isHidden
        );
      if (rsc?.type === "AUDIO") return rsc?.file?.location || rsc?.isHidden;
      if (rsc?.type === "LINK") return rsc?.file?.url || rsc?.isHidden;
      if (rsc?.type === "FILE") return rsc?.file?.location || rsc?.isHidden;
    });
    return isValid;
  };

  const manageIndexing = (resources) => {
    let index = 1;
    const newResources = resources?.map((item) => {
      if (item.isHidden) {
        return { ...item, index: index };
      }
      return { ...item, index: index++ };
    });
    return newResources;
  };

  return (
    <AppModal
      className="lecturesModal"
      isVisible={isVisible}
      onCancel={onCancel}
      destroyOnClose={true}
    >
      <div className="lecturesModalContent">
        <div className="lecturesModalHeader">
          <div className="lecturesModalHeaderImage">
            <Image
              src={
                round.imageURL &&
                !round.imageURL.includes("https://avataaars.io/")
                  ? round.imageURL
                  : "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
              }
              preview={false}
            />
            {/* {round?.submissionsSettings?.brand?.logo ? (
              <div className="brandLogo">
                <Image
                  src={round?.submissionsSettings?.brand?.logo}
                  alt="round"
                  height={50}
                  width={50}
                  preview={false}
                />
              </div>
            ) : null} */}
          </div>
          <div className="lecturesModalHeaderText">
            <strong className="title">Resources</strong>
            <span className="roundName">{round?.roundName}</span>
          </div>
        </div>
        <div className="lecturesModalBody">
          <div className="lecturesModalResources">
            <span className="subtitle">Select your resource type</span>
            <div className="lecturesModalResourcesButtons">
              <Button className="resourceButton" onClick={handleNewFile}>
                <FileNewIcon className="iconFile" />
                File
              </Button>
              <Button className="resourceButton" onClick={handleNewLink}>
                <LinkIcon className="iconLink" />
                Link
              </Button>
              <Button className="resourceButton" onClick={handleNewAudio}>
                <AudioWaveIcon className="iconAudio" />
                Audio
              </Button>
              <Button className="resourceButton" onClick={handleNewVideo}>
                <VideoOutlineIcon className="iconVideo" />
                Video
              </Button>
            </div>
          </div>
          <div className="lecturesResourcesBlock">
            {!!resources?.length ||
            !!round?.submissionsSettings?.resources?.length ? (
              <div className="lecturesResourcesHolder">
                <SortableList
                  className="roundAssessmentItemsWrapper"
                  onSortEnd={onSortEnd}
                >
                  {manageIndexing(resources)?.map((rsc, i) => (
                    <SortableItem key={i}>
                      <div
                        className={`lecturesSortAbleItem`}
                        id={`resourceNo-${i + 1}`}
                      >
                        <SortableKnob>
                          <div
                            className={`lecturesResourcesItem ${
                              rsc?.isHidden ? "isHidden" : ""
                            }`}
                          >
                            <div className="lecturesResourcesItemHead">
                              <strong className="heading-tag">
                                Resource {rsc?.index}
                              </strong>
                              <div className="lecturesResourcesItemActions">
                                <button
                                  className="actionButton"
                                  onClick={() =>
                                    setResources((prev) =>
                                      prev?.map((it, index) =>
                                        index === i
                                          ? { ...it, isHidden: !it?.isHidden }
                                          : it
                                      )
                                    )
                                  }
                                >
                                  {rsc?.isHidden ? (
                                    <EyeIcon className="iconHide" />
                                  ) : (
                                    <EyeNewCrossIcon className="iconHide" />
                                  )}
                                </button>
                                <button
                                  className="actionButton"
                                  onClick={() =>
                                    setResources((prev) =>
                                      prev?.filter((it, index) => index !== i)
                                    )
                                  }
                                >
                                  <CrossIcon className="iconDelete" />
                                </button>
                              </div>
                            </div>
                            {rsc?.type === "FILE" ? (
                              <FileResource
                                index={i}
                                rsc={rsc}
                                setResources={setResources}
                              />
                            ) : rsc?.type === "LINK" ? (
                              <LinkResource
                                index={i}
                                rsc={rsc}
                                setResources={setResources}
                              />
                            ) : rsc?.type === "AUDIO" ? (
                              <AudioResource
                                index={i}
                                rsc={rsc}
                                setResources={setResources}
                              />
                            ) : rsc?.type === "VIDEO" ? (
                              <VideoResource
                                index={i}
                                rsc={rsc}
                                setResources={setResources}
                                lecturers={lecturers}
                                addLecturer={addLecturer}
                                updateLecturer={updateLecturer}
                              />
                            ) : null}
                          </div>
                        </SortableKnob>
                      </div>
                    </SortableItem>
                  ))}
                </SortableList>
                <div className="lecturesModalFooter">
                  {!compareArrays(
                    resources,
                    round?.submissionsSettings?.resources
                  ) ? (
                    <Button
                      className="lecturesResourcesButton buttonOutline"
                      onClick={() =>
                        setResources(round?.submissionsSettings?.resources)
                      }
                    >
                      <ReloadOutlined />
                      Reset Changes
                    </Button>
                  ) : null}
                  <Button
                    className="lecturesResourcesButton"
                    onClick={() => onSave(resources)}
                    disabled={
                      !validateResources() ||
                      compareArrays(
                        resources,
                        round?.submissionsSettings?.resources
                      )
                    }
                  >
                    <CheckNewIcon />
                    Save
                  </Button>
                </div>
              </div>
            ) : (
              <div className="lecturesModalEmptyState">
                <strong className="title">
                  Set up and configure task resources here
                </strong>
                <img
                  src="https://rethink-competitions.s3.amazonaws.com/1719511747034_placeholder.png"
                  alt="Image Description"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </AppModal>
  );
};

export default CreateResourceModal;
