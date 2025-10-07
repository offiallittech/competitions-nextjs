import { Avatar, Image, Tooltip } from "antd";
import AppDropDown from "../../../AppDropdown";
import {
  ArrowBackIcon,
  ArrowRightIcon,
  DotsIcon,
  PreviewNewIcon,
  VideoNewIcon,
} from "../../../../utility/iconsLibrary";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";
import AppModal from "../../../AppModal";
import CanvasImage from "../CanvasImage";
import { useState } from "react";
import Api from "../../../../services";

const MediaCardForRound = ({ round, user }) => {
  const [isVisible, setVisibility] = useState(false);
  const [activeIndex, setActiveIndex] = useState();
  const countTagsInMedia = (user, media) => {
    let count = 0;
    media?.forEach((mda) => {
      if (!!mda.tags?.length) {
        mda?.tags?.forEach((tag) => {
          if (!tag?.user?.users?.length) {
            if (tag?.user?.email === user?.email) {
              count = count + 1;
            }
          } else {
            if (tag?.user?.users?.find((u) => u?.email === user?.email)?.email)
              count += 1;
          }
        });
      }
    });
    return count;
  };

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

  return (
    <div className="mediaRoundBock">
      <div className="mediaRoundBockHeader">
        <div className="mediaRoundBockLeft">
          <div className="mediaRoundBockAvatar">
            <Avatar
              src={
                round?.imageURL?.includes("https://avataaars.io/") ||
                !round?.imageURL
                  ? "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                  : round?.imageURL
              }
            />
            {round?.submissionsSettings?.brand?.logo ? (
              <div className="brandLogo">
                <Image
                  src={round?.submissionsSettings?.brand?.logo}
                  alt="round"
                  height={50}
                  width={50}
                  preview={false}
                />
              </div>
            ) : null}
          </div>
          <div className="mediaRoundBockTextbox">
            <strong className="title">{round?.roundName}</strong>
            <span className="subtitle">
              {!!countTagsInMedia(user, round?.media)
                ? `Tagged in ${countTagsInMedia(user, round?.media)} media ${
                    countTagsInMedia(user, round?.media) == 1 ? "item" : "items"
                  }`
                : null}
            </span>
          </div>
        </div>
      </div>
      <div className="mediaModuleList">
        {round?.media?.map((media, index) => (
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
                    media?.url?.includes(".mp4") || media?.url?.includes(".mov")
                      ? media?.thumb_nail
                      : // ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1708108106842_image.jpg"
                        media?.url
                  }
                />
                <div className="mediaModuleBoxAvatars">
                  {media?.tags?.map((tag) =>
                    tag?.user?.imageURL ? (
                      <Tooltip
                        title={
                          tag?.user?.firstName
                            ? `${tag?.user?.firstName} ${
                                tag?.user?.lastName ? tag?.user?.lastName : ""
                              }`
                            : tag?.user?.containerName
                        }
                      >
                        <Avatar src={tag?.user?.imageURL} />
                      </Tooltip>
                    ) : (
                      <Tooltip
                        title={
                          tag?.user?.firstName
                            ? `${tag?.user?.firstName} ${
                                tag?.user?.lastName ? tag?.user?.lastName : ""
                              }`
                            : tag?.user?.containerName
                        }
                      >
                        <AppNameAvater user={tag?.user} />
                        <Avatar className="tooltipPlaceholder" />
                      </Tooltip>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <AppModal
        className="mediaPreviewModal"
        isVisible={isVisible}
        closable={true}
        destroyOnClose={true}
        onCancel={() => {
          setActiveIndex(null);
          setVisibility(false);
        }}
      >
        <>
          <CanvasImage
            key={activeIndex}
            mediaUrl={round?.media?.[activeIndex]?.url}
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
            round={round}
            downloadSingleMedia={downloadImage}
            from="PARTICIPANT"
          />
          <div className="mediaPopupPagination">
            <div className="mediaPopupPaginationHolder">
              <span
                className="buttonArrow"
                onClick={() =>
                  !!activeIndex
                    ? setActiveIndex((prev) => prev - 1)
                    : setActiveIndex(round?.media?.length - 1)
                }
              >
                <ArrowBackIcon />
              </span>
              <span className="mediaSlideCounter">
                {activeIndex + 1}/{round?.media?.length}
              </span>
              <span
                className="buttonArrow"
                onClick={() =>
                  activeIndex < round?.media?.length - 1
                    ? setActiveIndex((prev) => prev + 1)
                    : setActiveIndex(0)
                }
              >
                <ArrowRightIcon />{" "}
              </span>
            </div>
          </div>
        </>
      </AppModal>
    </div>
  );
};

const MediaParticipantTab = ({ mediaRounds, user }) => {
  return (
    <div className="participantDashboardContent">
      <div className="mediaParticipantTagLine">
        All media items in which you or your team has been tagged will show on
        your Profile within the media section. You may choose to hide media
        items from your profile.
      </div>

      <div className="mediaRoundContent">
        {mediaRounds?.map((round) => (
          <MediaCardForRound key={round} round={round} user={user} />
        ))}
      </div>
    </div>
  );
};
export default MediaParticipantTab;
