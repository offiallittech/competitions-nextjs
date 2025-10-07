import {
  Avatar,
  Button,
  Image,
  Skeleton,
  Tabs,
  Tooltip,
  Typography,
} from "antd";
import useMediaQuery from "../../../../hooks/useMediaQuery";
import EmptyProfileSection from "../emptyProfileSection";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";
import {
  ArrowAngleIcon,
  ArrowBackIcon,
  ArrowLinkIcon,
  ArrowUpIcon,
  CheckCircleIcon,
  FileNewIcon,
  ImageThumbIcon,
  ImageUploadIcon,
  InfoNewIcon,
  LeaderBoardThunderBoltIcon,
  LinkIcon,
  PdfFileIcon,
  PlayNewIcon,
} from "../../../../utility/iconsLibrary";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import Carousel from "react-multi-carousel";
import CanvasImage from "../../MediaTabModule/CanvasImage";
import AppModal from "../../../AppModal";
import TaskTabs from "../../competitonsModule/Rounds/tasks/taskTabs";
import TaskForProfile from "../../competitonsModule/Rounds/tasks/taskForProfile";

const Highlights = ({
  highlights,
  fetchHighlights,
  getHighlights,
  allHighlightCount,
  isViewable,
  loading,
}) => {
  const TaskTab = ({ data }) => {
    const [isVisibleTabs, setIsVisibleTabs] = useState(false);
    
    {console.log("Highlight Card data", data)}
    {data?.submissionsSettings?.tasks?.length ? (
      <Tabs.TabPane tab={"Task"} key={1}>
        <TaskTab data={data} />
      </Tabs.TabPane>
    ) : null}
    

    return (
      <div className="profileHighlightsFeaturesTextholder">
        {data?.submissionsSettings?.tasks?.slice(0, 3)?.map((t) => (
          <div className="paragraph">{t?.taskText}</div>
        ))}
        {/* <div className="paragraph">
          {data?.submissionsSettings?.tasks?.map((t) => t?.taskText)?.join()}
        </div> */}
        {data?.submissionsSettings?.tasks?.length ? (
          <span className="textLink" onClick={() => setIsVisibleTabs(true)}>
            View Entire Task
          </span>
        ) : null}
        <AppModal
          className="participantDashboardTasksModal highlightsTasksModal"
          isVisible={isVisibleTabs}
          onCancel={() => setIsVisibleTabs(false)}
        >
          <TaskForProfile
            round={data}
            competition={data?.competition}
            from="PARTICIPANT"
          />
        </AppModal>
      </div>
    );
  };
  const HighlightCard = ({ data }) => {
    const responsive = {
      desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 2,
        paritialVisibilityGutter: 0,
      },
      tablet: {
        breakpoint: { max: 1024, min: 479 },
        items: 2,
        paritialVisibilityGutter: 50,
      },
      mobile: {
        breakpoint: { max: 479, min: 0 },
        items: 1,
        paritialVisibilityGutter: 30,
      },
    };
    const ButtonGroup = ({ next, previous, goToSlide, ...rest }) => {
      const {
        carouselState: { currentSlide, totalItems, slidesToShow },
      } = rest;

      return (
        <div className="mediaItemCarouselButtons">
          {currentSlide === 0 ? null : (
            <Button
              className={`buttonLeft ${currentSlide === 0 ? "disabled" : ""}`}
              onClick={() => previous()}
            >
              <ArrowAngleIcon />
            </Button>
          )}

          {/* {currentSlide === totalItems - slidesToShow ? null : ( */}
          {currentSlide === totalItems - slidesToShow ||
          totalItems - slidesToShow < 0 ? null : (
            <Button
              onClick={() => next()}
              className={`buttonRight ${
                currentSlide === totalItems - slidesToShow ||
                totalItems - slidesToShow < 0
                  ? "disabled"
                  : ""
              }`}
            >
              <ArrowAngleIcon />
            </Button>
          )}
          {/* )} */}
        </div>
      );
    };

    const [selectUrl, setSelectedUrl] = useState(null);

    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef();

    const togglePlay = () => {
      console.log(isPlaying);
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying((prevState) => !prevState);
    };

    return (
      <div className="profileHighlightsRow">
        {!!data?.submissionsSettings?.tasks?.length ||
        !!data?.submission?.length ||
        !!data?.media?.length ? (
          <div className="profileHighlightsFeatures">
            {data?.media?.[data?.media?.length - 1]?.url ? (
              data?.media?.[data?.media?.length - 1]?.url?.includes(".mp4") ||
              data?.media?.[data?.media?.length - 1]?.url?.includes(".mov") ? (
                <div
                  className="profileHighlightsFeaturesVideo"
                  onClick={() =>
                    setSelectedUrl(data?.media?.[data?.media?.length - 1]?.url)
                  }
                >
                  {/* <video
                    ref={videoRef}
                    src={data?.media?.[data?.media?.length - 1]?.url}
                    controls={true}
                  /> */}
                  <Image
                    src={data?.media?.[data?.media?.length - 1]?.thumb_nail}
                    preview={false}
                  />

                  {data?.media?.[data?.media?.length - 1]?.url?.includes(
                    ".mp4"
                  ) ||
                  data?.media?.[data?.media?.length - 1]?.url?.includes(
                    ".mov"
                  ) ? (
                    <span className="buttonPlay">
                      <PlayNewIcon />
                    </span>
                  ) : null}
                </div>
              ) : (
                <div className="profileHighlightsFeaturesVideo">
                  <Image
                    src={data?.media?.[data?.media?.length - 1]?.url}
                    preview={true}
                  />
                </div>
              )
            ) : null}
            <div className="profileHighlightsFeaturesTextbox">
              <Tabs className="profileHighlightsTabs">
                {!!data?.submissionsSettings?.tasks?.length ? (
                  <Tabs.TabPane tab={"Task"} key={1}>
                    <TaskTab data={data} />
                  </Tabs.TabPane>
                ) : null}
                {!!data?.submission?.length ? (
                  <Tabs.TabPane tab={"Submissions"} key={2}>
                    <div className="profileHighlightsSubmissions addition">
                      {data?.submission?.map((s) => (
                        <div
                          className="profileHighlightsSubmissionsItem"
                          onClick={() => window.open(s?.url, "_blank")}
                        >
                          <div className="titleHead">
                            <ImageThumbIcon />
                            <strong className="profileHighlightsSubmissionsItemText">
                              {s?.url}
                            </strong>
                          </div>
                          <div className="imageHolder">
                            <img
                              src={
                                s?.url?.includes(".jpeg") ||
                                s?.url?.includes(".jpg")
                                  ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714415494212_placeholder01.png"
                                  : s?.url?.includes(".doc")
                                  ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714415632665_placeholder02.png"
                                  : s?.url?.includes(".mp4")
                                  ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714415744368_placeholder03.png"
                                  : s?.url?.includes(".png")
                                  ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714415494212_placeholder01.png"
                                  : s?.url?.includes(".ppt")
                                  ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714415869784_placeholder04.png"
                                  : s?.url?.includes(".mov")
                                  ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714415744368_placeholder03.png"
                                  : s?.url?.includes(".xcel")
                                  ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714416182222_placeholder05.png"
                                  : s?.url?.includes(".psd")
                                  ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714416256427_placeholder06.png"
                                  : s?.url?.includes(".psb")
                                  ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714416311580_placeholder07.png"
                                  : s?.url?.includes(".ai")
                                  ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714416368771_placeholder08.png"
                                  : s?.url?.includes(".pdf")
                                  ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714416415156_placeholder09.png"
                                  : s?.url?.includes(".zip")
                                  ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714416465403_placeholder10.png"
                                  : //by default is doc file
                                    "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1714415632665_placeholder02.png"
                              }
                            />
                            {s?.submittedBy?.imageURL ? (
                              <Avatar src={s?.submittedBy?.imageURL} />
                            ) : (
                              <AppNameAvater
                                user={{
                                  firstName: s?.submittedBy?.fName,
                                  lastName: s?.submittedBy?.lName,
                                }}
                              />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Tabs.TabPane>
                ) : null}
                {!!data?.media?.length ? (
                  <Tabs.TabPane tab={"Media"} key={3}>
                    <div className="mediaItemCarouselWrap">
                      <Carousel
                        className="mediaItemCarousel"
                        responsive={responsive}
                        slidesToSlide={1}
                        autoplay={false}
                        arrows={false}
                        customButtonGroup={<ButtonGroup />}
                      >
                        {data?.media?.map((mda) =>
                          mda?.url?.includes(".mp4") ||
                          mda?.url?.includes(".mov") ? (
                            <div
                              className="mediaItemBox"
                              onClick={() => setSelectedUrl(mda?.url)}
                            >
                              {/* <video src={mda?.url} controls={true} /> */}
                              <Image src={mda?.thumb_nail} preview={false} />
                              <span className="buttonPlay">
                                <PlayNewIcon />
                              </span>
                            </div>
                          ) : (
                            <div
                              className="mediaItemBox"
                              onClick={() => setSelectedUrl(mda?.url)}
                            >
                              <Image src={mda?.url} preview={false} />
                            </div>
                          )
                        )}
                      </Carousel>
                    </div>
                  </Tabs.TabPane>
                ) : null}
              </Tabs>
            </div>
          </div>
        ) : null}
        <div className="profileHighlightsContent">
          <div className="profileHighlightsContentSubhead">
            <div className="profileHighlightsContentSubheadItem">
              <Avatar
                src={
                  data?.imageURL?.includes("https://avataaars.io/") ||
                  !data?.imageURL
                    ? "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                    : data?.imageURL
                }
              />
              {data?.submissionsSettings?.brand?.logo ? (
                <Avatar src={data?.submissionsSettings?.brand?.logo} />
              ) : null}
              <span className="catName">{data?.roundName}</span>
            </div>
            <div className="profileHighlightsContentSubheadItem">
              {data?.competition?.imageURL ? (
                <Avatar
                  src={
                    data?.competition?.imageURL
                      ? data?.competition?.imageURL
                      : "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                  }
                />
              ) : (
                data?.competition?.emojiObject?.emoji
              )}
              <span className="catName">
                {data?.competition?.competitionName}
              </span>
            </div>
            <div className="profileHighlightsContentSubheadItem category">
              <Avatar src={data?.competition?.category?.imageUrl} />
              <span className="catName">
                {data?.competition?.category?.categoryName}
              </span>
            </div>
          </div>
          <div className="profileHighlightsWrap">
            {data?.judges?.map((j) => (
              <div className="profileHighlightsBox">
                <div className="profileHighlightsBoxHeader">
                  <div className="profileHighlightsBoxAvatar">
                    {j?.imageURL ? (
                      // &&
                      // !j?.imageURL?.includes("https://media.licdn.com/")
                      <Avatar src={j?.imageURL} />
                    ) : (
                      <AppNameAvater user={j} />
                    )}
                    {j?.portfolio_link ? (
                      <span
                        onClick={() =>
                          window.open(`${j?.portfolio_link}`, "_blank")
                        }
                      >
                        <ArrowUpIcon />
                      </span>
                    ) : null}

                    {/* <CheckCircleIcon className="iconVerified" /> */}
                  </div>
                  <div className="profileHighlightsBoxHeaderText">
                    <strong className="userName">
                      <CheckCircleIcon className="iconVerified" />
                      {j?.firstName} {j?.lastName ? j?.lastName : ""}
                    </strong>
                    {j?.description ? (
                      <span className="description-text">{j?.description}</span>
                    ) : null}
                  </div>
                </div>
                <div className="profileHighlightsBoxBody">
                  {j?.feedback?.audio ? (
                    <div className="profileHighlightsAudioPlayer">
                      <audio src={j?.feedback?.audio} controls />
                    </div>
                  ) : null}
                  {j?.feedback?.text ? (
                    <div className="textInfo">{j?.feedback?.text}</div>
                  ) : null}
                  <div className="profileHighlightMeta">
                    <span className="dateTime">
                      {moment(j?.updatedAt)?.format("DD MMM, YYYY")}
                    </span>
                    <strong className="totalPoints">
                      <LeaderBoardThunderBoltIcon />
                      {j?.scores?.toFixed(2)}/{data?.totalPoints}
                    </strong>
                  </div>
                </div>
              </div>
            ))}

            {/* <div className="profileHighlightsBox">
              <div className="profileHighlightsBoxHeader">
                <div className="profileHighlightsBoxAvatar">
                  <Avatar src="https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png" />
                  <ArrowUpIcon />
                </div>
                <div className="profileHighlightsBoxHeaderText">
                  <strong className="userName">Rajkumar Pai</strong>
                  <span className="subtitle">
                    Founder/Managing Director Pai International Electronics Ltd.
                  </span>
                </div>
              </div>
              <div className="profileHighlightsBoxBody">
                <div className="profileHighlightsAudioPlayer">
                  <audio
                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1709641019266_y2mateis__Godzilla_x_Kong_The_New_Empire_Final_TrailerSouWmBpCY81080pp1709538522.mp4"
                    controls
                  />
                </div>
                <div className="textInfo">
                  Always be open to changes as festing is a stressful and
                  dynamic environment. Confidence will win you. You’re gonna go
                  to places, don’t stop festing.
                </div>
                <div className="profileHighlightMeta">
                  <span className="dateTime">6 July, 2022</span>
                  <strong className="totalPoints">
                    <LeaderBoardThunderBoltIcon />
                    8/12
                  </strong>
                </div>
              </div>
            </div> */}
          </div>
        </div>

        {/* <TasksTabModal
          isVisible={isVisibleTabs}
          setIsVisible={setIsVisibleTabs}
          round={data}
          competition={data?.competition}
        /> */}
        <AppModal
          className={"mediaPreviewModal"}
          isVisible={selectUrl ? true : false}
          onCancel={() => setSelectedUrl(null)}
          destroyOnClose={true}
        >
          <CanvasImage
            mediaUrl={selectUrl}
            mediaType={selectUrl?.includes(".mp4") ? "video" : "image"}
            from="HIGHLIGHT"
          />
        </AppModal>
      </div>
    );
  };

  const isMobile = useMediaQuery("(max-width: 767px)");
  return (
    <div className="profileHighlightsBlock">
      <div className="profileHighlightsHolder">
        <div className="profileMainBlockHead">
          <Typography.Title className="heading" level={3}>
            Highlights {` (${!!allHighlightCount ? allHighlightCount : 0})`}
            <Tooltip
              title={
                "Build your gallery of performances and submissions alongside with the feedback you receive from verified judges"
              }
            >
              <span className="infoIcon">
                <InfoNewIcon />
              </span>
            </Tooltip>
          </Typography.Title>
        </div>
        {loading ? (
          <Skeleton loading={true} avatar />
        ) : (
          <div
            className={`profileHighlightsBody ${
              !isViewable ? "blurState" : ""
            }`}
          >
            <div className="profileStatsPlaceholderText hiddenMobile">
              Finish setting up your account to access synergy with your team
              mates
            </div>
            <div className="profileStatsPlaceholderText visibleMobile">
              Complete adding Account Info to preview your profile
            </div>
            {!!highlights?.length ? (
              <>
                {highlights?.map((data) => (
                  <HighlightCard data={data} />
                ))}
                <div className="text-center">
                  {allHighlightCount > highlights?.length ? (
                    <span
                      className="ant-btn ant-btn-text ant-btn-view"
                      onClick={() => fetchHighlights()}
                    >
                      View All
                    </span>
                  ) : allHighlightCount < highlights?.length ? (
                    <span
                      className="ant-btn ant-btn-text ant-btn-view"
                      onClick={() => getHighlights()}
                    >
                      View less
                    </span>
                  ) : null}
                </div>
              </>
            ) : (
              <EmptyProfileSection section={"HIGHLIGHTS"} />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Highlights;
