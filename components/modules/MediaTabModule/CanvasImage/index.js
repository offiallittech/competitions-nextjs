import { Avatar, Button, Input, Menu, Select, Slider, Tooltip } from "antd";
import React, { useEffect, useRef, useState } from "react";
import {
  CopyIcon,
  CopyNewIcon,
  CrossCircleIcon,
  CrossThickIcon,
  DeleteIcon,
  GroupNewIcon,
  MutedIcon,
  NewDownloadIcon,
  PauseIcon,
  PauseNewIcon,
  PlayIcon,
  PlayNewIcon,
  SingleUserIcon,
  UnmutedIcon,
  UserAvatarIcon,
} from "../../../../utility/iconsLibrary";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";
import Api from "../../../../services";
import { compareArrays } from "../../../../utility/common";
import { useDispatch } from "react-redux";
import { notify } from "../../../../Redux/Actions/notificationActions";

const CanvasImage = ({
  index,
  competition,
  preTagging = false,
  mediaUrl,
  mediaType,
  selectedTags,
  containers,
  downloadSingleMedia,
  users = [],
  onDelete,
  onTagSelection,
  round,
  from = "ORGANISER",
}) => {
  const dispatch = useDispatch();
  const [isTagging, setTagging] = useState(false);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const [tags, setTags] = useState([]);
  const [muted, setMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (preTagging) {
      setTagging(true);
    }
  }, [preTagging]);

  useEffect(() => {
    if (!!selectedTags?.length) {
      setTags(selectedTags);
    }
  }, [selectedTags]);

  // const handleCanvasClick = (e) => {
  //   const canvas = canvasRef.current;

  //   const rect = canvas.getBoundingClientRect();
  //   const x = e.clientX - rect.left;
  //   const y = e.clientY - rect.top;
  //   setDropdownPosition({ x, y });

  //   setDropdownVisible((prev) => !prev);
  // };

  // const handleCanvasClick = (e) => {
  //   // const canvas = canvasRef.current;

  //   // const rect = canvas.getBoundingClientRect();
  //   // const x = e.offsetX;
  //   // const y = e.offsetY;
  //   // setDropdownPosition({ x: x + rect.left, y: y + rect.top });

  //   setDropdownPosition({ x: e.clientX - 580, y: e.clientY - 120 });

  //   setDropdownVisible((prev) => !prev);
  // };

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;
    setDropdownPosition({ x, y: y });
    setDropdownVisible((prev) => !prev);
  };

  const handleDropdownSelect = (selectedUser) => {
    setTags([...tags, { user: selectedUser, position: dropdownPosition }]);
    setDropdownVisible(false);
  };

  const TagItem = ({ tag, setTags, isTagging, index }) => {
    return (
      <div
        className="taggedPersonItem"
        key={index}
        style={{
          position: "absolute",
          left: tag.position.x,
          top: tag.position.y,
        }}
      >
        {/* <Tooltip title={`${tag?.user?.firstName} ${tag?.user?.lastName}`}> */}
        <span className="tooltipText">
          {tag?.user?.containerCode
            ? tag?.user?.containerName
            : `${tag?.user?.firstName} ${tag?.user?.lastName}`}
        </span>
        {tag?.user?.imageURL ? (
          <Avatar src={tag?.user?.imageURL} />
        ) : (
          <AppNameAvater user={tag?.user} />
        )}
        {isTagging ? (
          <span
            className="deleteButton"
            onClick={() =>
              setTags((prev) => prev?.filter((item, idx) => idx !== index))
            }
          >
            <CrossThickIcon />
          </span>
        ) : null}
        {/* </Tooltip> */}
      </div>
    );
  };

  const RenderTags = () => {
    return tags.map((tag, index) => (
      <TagItem
        key={index}
        tag={tag}
        setTags={setTags}
        isTagging={isTagging}
        index={index}
      />
    ));
  };

  const handleTimeUpdate = () => {
    setCurrentTime(videoRef.current.currentTime);
    if (!!videoRef.current.currentTime && videoRef.current.PauseAtZero) {
      videoRef.current.pause();
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const cleanupCanvas = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (videoRef.current) {
        const video = videoRef.current;
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
    };

    if (mediaType === "image") {
      const image = new Image();
      image.src = mediaUrl;

      image.onload = () => {
        canvas.width = image.width;
        canvas.height = image.height;
        ctx.drawImage(image, 0, 0);
      };
    } else if (mediaType === "video") {
      const video = document.createElement("video");
      video.src = mediaUrl;
      video.controls = true;
      video.preload = "metadata";
      videoRef.current = video;
      video.addEventListener("loadedmetadata", () => {
        setDuration(video.duration);
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        video.pause();

        const drawFrame = () => {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          requestAnimationFrame(drawFrame);
        };
        drawFrame();
      });
      video.addEventListener("timeupdate", handleTimeUpdate);
    }

    return cleanupCanvas;
  }, [mediaUrl]);

  const handleToggleMute = () => {
    const video = videoRef.current;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const togglePlay = () => {
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying((prevState) => !prevState);
  };

  const handleSeek = (e) => {
    const seekTime = e;
    videoRef.current.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins < 10 ? "0" : ""}${mins}:${
      secs < 10 ? "0" : ""
    }${secs.toFixed(0)}`;
  };

  return (
    <div className="mediaPreviewModalContent">
      <div className="mediaPreviewModalHeader">
        {!isTagging ? (
          <>
            {from === "PARTICIPANT" ? (
              <span className="mediaCircleButton taggedPeoples roundInfo">
                <Avatar
                  src={
                    round?.imageURL?.includes("https://avataaars.io/") ||
                    !round?.imageURL
                      ? "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                      : round?.imageURL
                  }
                />

                <span className="text">{round?.roundName}</span>
              </span>
            ) : null}
            <span className="mediaCircleButton taggedPeoples">
              {tags.map((tag) =>
                tag?.user?.imageURL ? (
                  <Avatar src={tag?.user?.imageURL} />
                ) : (
                  <AppNameAvater user={tag?.user} />
                )
              )}
              <span className="text">
                {!!tags?.length
                  ? tags?.length == 1
                    ? ` ${tags?.length} Person has been tagged`
                    : ` ${tags?.length} People have been tagged`
                  : null}
              </span>
            </span>
            {from !== "HIGHLIGHT" ? (
              <div className="mediaPreviewModalButtons">
                {!!users?.length && from === "ORGANISER" ? (
                  <span
                    className="mediaCircleButton firstItem"
                    onClick={() => {
                      setTagging(true);
                      if (mediaType === "video") {
                        setIsPlaying(true);
                        videoRef.current.currentTime = 0;
                        videoRef.current.PauseAtZero = true;
                        videoRef.current.play();
                      }
                    }}
                  >
                    <GroupNewIcon />
                    <span className="text">
                      {!tags.length ? "Tag People" : "Edit Tags"}
                    </span>
                  </span>
                ) : null}
                <span
                  className="mediaCircleButton"
                  onClick={() => downloadSingleMedia(mediaUrl)}
                >
                  <NewDownloadIcon />
                </span>
                <span
                  className="mediaCircleButton"
                  onClick={() =>
                    navigator.clipboard.writeText(mediaUrl).then(() =>
                      dispatch(
                        notify({
                          type: "success",
                          message:
                            "Media link has been Copied to your clipboard",
                        })
                      )
                    )
                  }
                >
                  <CopyNewIcon />
                </span>
                {from === "ORGANISER" ? (
                  <span
                    className="mediaCircleButton"
                    onClick={() => onDelete(index)}
                  >
                    <DeleteIcon />
                  </span>
                ) : null}
              </div>
            ) : null}
          </>
        ) : (
          <div className="mediaPreviewModalsubHeader">
            {!tags.length ? (
              <span className="mediaCircleButton noHover">
                <GroupNewIcon />
                <span className="text">
                  {mediaType === "video"
                    ? "Tagging People to the Video Thumbnail"
                    : "Tagging People"}
                </span>
              </span>
            ) : (
              <span className="mediaCircleButton taggedPeoples">
                {tags.map((tag) =>
                  tag?.user?.imageURL ? (
                    <Avatar src={tag?.user?.imageURL} />
                  ) : (
                    <AppNameAvater user={tag?.user} />
                  )
                )}
                <span className="text">Tagging People</span>
              </span>
            )}
            <div className="mediaPreviewModalButtons">
              <Button
                type="secondary"
                onClick={() => {
                  if (mediaType === "video")
                    videoRef.current.PauseAtZero = false;
                  setTagging(false);
                  setTags(selectedTags);
                  setDropdownVisible(false);
                }}
              >
                Cancel
              </Button>
              <Button
                className="buttonSave"
                type="secondary"
                disabled={compareArrays(selectedTags, tags)}
                onClick={() => {
                  if (mediaType === "video") {
                    videoRef.current.PauseAtZero = false;
                    setIsPlaying(true);
                    videoRef.current.play();
                  }
                  onTagSelection(tags);
                  setTagging(false);
                  setDropdownVisible(false);
                }}
              >
                Save
              </Button>
            </div>
          </div>
        )}
      </div>
      <div
        className={`mediaCanvasHolder ${!isTagging ? "" : "taggingPointer"}`}
        style={{ position: "relative" }}
      >
        <canvas
          // onMouseMove={handleMouseMove}
          ref={canvasRef}
          // height={canvasRef.current.height}
          // width={canvasRef.current.width}
          onClick={isTagging ? handleCanvasClick : () => {}}
        />
        {isPlaying || mediaType === "image" ? <RenderTags /> : null}
        {!isPlaying && mediaType === "video" ? (
          <div className="mediaPlayButton" onClick={() => togglePlay()}>
            <PlayNewIcon />
          </div>
        ) : null}
        {mediaType === "video" && !isTagging && isPlaying ? (
          <>
            <div className="mediaProgressBar">
              <Button className="mediaPlayPauseButton" onClick={togglePlay}>
                {isPlaying ? (
                  <PauseNewIcon className="pauseIcon" />
                ) : (
                  <PlayIcon className="playIcon" />
                )}
              </Button>
              <Slider
                className="mediaTracker"
                type="range"
                min={0}
                max={duration}
                value={currentTime}
                onChange={handleSeek}
              />
              <span className="mediaProgressTimer">
                {formatTime(currentTime)}/{formatTime(duration)}
              </span>
            </div>
            <div className="userAvatar">
              <SingleUserIcon />
            </div>
            <Button className="buttonMute" onClick={handleToggleMute}>
              {muted ? <MutedIcon /> : <UnmutedIcon />}
            </Button>
          </>
        ) : null}
        {dropdownVisible ? (
          competition?.competitionType === "TEAM" ? (
            <DropdownForTeam
              x={dropdownPosition.x}
              y={dropdownPosition.y}
              containers={containers}
              tags={tags}
              onSelect={handleDropdownSelect}
            />
          ) : (
            <DropdownForSolo
              x={dropdownPosition.x}
              y={dropdownPosition.y}
              containers={containers}
              users={users}
              tags={tags}
              onSelect={handleDropdownSelect}
            />
          )
        ) : null}
        {/* {isTagging && !dropdownVisible ? (
          <>
            <div
              className="cusorPlaceholder"
              style={{
                position: "absolute",
                left: cursorPosition.x,
                top: cursorPosition.y,
                pointerEvents: "none",
              }}
            >
              <UserAvatarIcon />
            </div>
          </>
        ) : null} */}
      </div>
    </div>
  );
};

const DropdownForTeam = ({ x, y, tags, containers, onSelect }) => {
  const [search, setSearch] = useState("");
  const [options, setOptions] = useState([]);

  const isUserTagged = (user) => {
    return tags.some((taggedUser) => taggedUser?.user?.email === user?.email);
  };

  useEffect(() => {
    const newContainer = containers?.filter((cnt) => !!cnt?.users?.length);

    let newDataItems = newContainer?.map((cnt, idx) => {
      let obj = {};
      obj.key = idx;
      obj.title = cnt?.containerName;
      obj.code = cnt?.containerCode;
      obj.icon = <Avatar src={cnt?.imageURL} />;
      obj.children = cnt?.users?.map((us, ix) => {
        let inObj = {};
        inObj.key = ix;
        inObj.data = us;
        inObj.title = `${us?.firstName} ${us?.lastName}`;
        inObj.icon = us?.imageURL ? (
          <Avatar src={us?.imageURL} />
        ) : (
          <AppNameAvater user={us} />
        );
        return inObj;
      });
      return obj;
    });

    if (search.trim() !== "") {
      newDataItems = newDataItems
        .filter((item) =>
          item.children.some(
            (child) =>
              child.title.toLowerCase().includes(search.toLowerCase()) ||
              item.title.toLowerCase().includes(search.toLowerCase())
          )
        )
        .map((item) => {
          if (item.children) {
            return item;
            // const filteredChildren = item.children.filter((child) =>
            //   child.title.toLowerCase().includes(search.toLowerCase())
            // );
            // return {
            //   ...item,
            //   children: filteredChildren,
            // };
          }
          return item;
        });
    }

    const filteredOptions = newDataItems
      .map((item) => {
        if (item.children) {
          const filteredChildren = item.children.filter(
            (child) => !isUserTagged(child.data)
          );
          return { ...item, children: filteredChildren };
        }
        return item;
      })
      ?.filter(
        (item) =>
          !tags?.filter((t) => t?.user?.containerCode === item?.code)?.length
      );

    setOptions(filteredOptions?.filter((opt) => !!opt?.children?.length));
  }, [containers, search, tags]);

  const handleSelect = (e) => {
    const { keyPath } = e;
    const [childIndex, parentIndex] = keyPath;

    const parentItem = options.find((item) => item.key == parentIndex);

    if (parentItem) {
      const code = options.find((item) => item.code == childIndex);
      if (code) {
        const container = containers?.find(
          (cnt) => cnt?.containerCode === code?.code
        );
        if (container) {
          onSelect(container);
        }
      } else if (parentItem.children) {
        const selectedChild = parentItem.children.find(
          (child) => child.key == childIndex
        );
        if (selectedChild) {
          onSelect(selectedChild.data);
        }
      }
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  return !!options?.length ? (
    <div
      className="mediaTagUserListPopover"
      style={{ position: "absolute", left: x, top: y }}
    >
      <div className="mediaTagUserList">
        <Input
          placeholder="Search by Team code or Participant name"
          value={search}
          onChange={handleSearch}
        />
        <Menu onClick={handleSelect} mode="vertical">
          {options.map((item) => {
            if (item?.children) {
              return (
                <Menu.SubMenu
                  key={item.key}
                  title={item.title}
                  icon={item?.icon}
                >
                  <>
                    <Menu.Item key={item?.code} icon={item?.icon}>
                      {item?.title}
                    </Menu.Item>
                    {item.children.map((child) => (
                      <Menu.Item key={child.key} icon={child.icon}>
                        {child.title}
                      </Menu.Item>
                    ))}
                  </>
                </Menu.SubMenu>
              );
            }
            return <Menu.Item key={item.key}>{item.title}</Menu.Item>;
          })}
        </Menu>
      </div>
    </div>
  ) : null;
};

const DropdownForSolo = ({ x, y, users, tags, containers, onSelect }) => {
  const [search, setSearch] = useState("");
  const [options, setOptions] = useState([]);

  const isUserTagged = (user) => {
    return tags.some((taggedUser) => taggedUser?.user?.email === user?.email);
  };

  useEffect(() => {
    let newDataItems = users?.map((user, idx) => {
      let obj = {};
      obj.key = idx;
      obj.title = `${user?.firstName} ${user?.lastName}`;
      obj.icon = user?.imageURL ? (
        <Avatar src={user?.imageURL} />
      ) : (
        <AppNameAvater user={user} />
      );
      obj.data = user;

      return obj;
    });
    if (search.trim() !== "") {
      newDataItems = newDataItems.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setOptions(newDataItems?.filter((opt) => !isUserTagged(opt?.data)));
  }, [containers, search, tags]);

  const handleSelect = (e) => {
    const { keyPath } = e;
    const [parentIndex] = keyPath;

    const parentItem = options.find((item) => item.key == parentIndex);

    if (parentItem) {
      onSelect(parentItem.data);
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  return !!options?.length ? (
    <div
      className="mediaTagUserListPopover"
      style={{ position: "absolute", left: x, top: y }}
    >
      <div className="mediaTagUserList">
        <Input
          placeholder="Search by Team code or Participant name"
          value={search}
          onChange={handleSearch}
        />
        <Menu onClick={handleSelect} mode="vertical">
          {options.map((item) => {
            return (
              <Menu.Item key={item.key} icon={item.icon}>
                {item.title}
              </Menu.Item>
            );
          })}
        </Menu>
      </div>
    </div>
  ) : null;
};

export default CanvasImage;
