import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons";
import { Avatar, Badge, Button, Image, Tooltip, Typography } from "antd";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Api from "../../../../services";
import {
  ArrowCircleIcon,
  ArrowDwnIcon,
  ArrowLinkIcon,
  ArrowUpIcon,
  CrossIcon,
  DoubleDoneIcon,
  DoubleDoneThinIcon,
  LeaderBoardThunderBoltIcon,
  SlamittCoinImg,
  WalletCoinIcon,
} from "../../../../utility/iconsLibrary";
import { abandonFlag, concludeFlag } from "../../../../utility/imageConfig";
import JudgesFeedbackModule from "../../competitonsModule/judgesFeedbackModule";
import MockRoundFeedbackModule from "../../competitonsModule/mockRoundFeedbackModule";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";
import { useRouter } from "next/router";

const ScoringUpdate = ({ timelineEvent, setActiveTabKey, competition }) => {
  const {
    fieldModified,
    round,
    roundScore,
    isDeleted,
    adjustedScore = 0,
  } = timelineEvent?.data;
  return (
    <div
      className={`participantTimelineGroup ${
        !roundScore ? (isDeleted ? `roundDeleted` : ``) : ``
      }`}
    >
      <div className="participantTimelineBlock">
        <strong className="time">
          {moment(timelineEvent?.updatedAt).format("LT")}
        </strong>
        <div
          className={`participantTimelineBox
          ${!roundScore ? (isDeleted ? `roundDeleted` : ``) : ``}
          `}
        >
          <div className={`${!isDeleted ? "timelineScoreCardBlock" : ""}`}>
            {isDeleted && (
              <div className="participantTimelineBoxLeft flex items-center space-x-3">
                <div className="deleteIcon">
                  <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1678735382829_image_403.png" />
                </div>
                <Avatar
                  src={
                    round?.imageURL &&
                    !round?.imageURL?.includes("https://avataaars.io/")
                      ? round?.imageURL
                      : "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                  }
                />
                {round?.submissionsSettings?.brand?.logo ? (
                  <Avatar
                    className="brandLogoImage"
                    src={round?.submissionsSettings?.brand?.logo}
                  />
                ) : null}
                <Typography.Text className="participantTimelineTitle">
                  {round.roundName} has been Deleted
                </Typography.Text>
              </div>
            )}
            {!isDeleted ? (
              round?.type === "MOCK" ? (
                <MockRoundFeedbackModule
                  round={{ Round: round, roundScore }}
                  isRoundWeightageVisible={
                    competition?.preferences?.roundWeightage
                  }
                  isRoundScoresVisible={competition?.preferences?.roundScores}
                  isDeleted={isDeleted}
                  setActiveTabKey={setActiveTabKey}
                  participantSection={true}
                  timelineSection={true}
                  container={timelineEvent.containerCode}
                  competition={competition}
                />
              ) : (
                <>
                  <JudgesFeedbackModule
                    isDeleted={isDeleted}
                    round={{ Round: round, roundScore, adjustedScore }}
                    competition={competition}
                    participantSection={true}
                    timelineSection={true}
                    fieldModified={fieldModified}
                    showHeader={true}
                    setActiveTabKey={setActiveTabKey}
                    container={timelineEvent.containerCode}
                  />
                </>
              )
            ) : (
              <></>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const WeightageUpdate = ({ timelineEvent, setActiveTabKey, competition }) => {
  const {
    fieldModified,
    round,
    roundScore,
    isDeleted,
    adjustedScore = 0,
    weightages,
  } = timelineEvent?.data;
  return (
    <div
      className={`participantTimelineGroup ${
        !roundScore ? (isDeleted ? `roundDeleted` : ``) : ``
      }`}
    >
      <div className="participantTimelineBlock">
        <strong className="time">
          {moment(timelineEvent?.updatedAt).format("LT")}
        </strong>
        <div
          className={`participantTimelineBox
          ${!roundScore ? (isDeleted ? `roundDeleted` : ``) : ``}
          `}
        >
          <div className="timelineScoreCardBlock timelineScoreStatus">
            <div className="participantDashboardScoresSubHeader">
              <div className="participantDashboardScoresSubHeaderwrapper">
                <div className="timelineScoreCardHeadTop">
                  <div className="flex items-center space-x-3 participantDashboardScoresSubHeaderInfo">
                    <Avatar
                      src="https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                      alt=""
                    />
                    {round?.submissionsSettings?.brand?.logo ? (
                      <Avatar
                        className="brandLogoImage"
                        src={round?.submissionsSettings?.brand?.logo}
                      />
                    ) : null}
                    <Typography.Text className="participantTimelineTitle">
                      {`${round?.roundName}'s Weightage have been updated`}
                    </Typography.Text>
                  </div>
                </div>
              </div>
            </div>
            <div className="timelineScoreStatusScores">
              <div className="timelineScoreStatusOld">
                <span className="oldTag">Previously</span>
                Weightage{" "}
                <span className="points">{weightages?.oldWeightage}</span>%
              </div>
              <ArrowCircleIcon className="timelineScoreStatusArrow" />
              <div className="timelineScoreStatusNew">
                <span className="newTag">Currently</span>
                Weightage{" "}
                <span className="points">{weightages?.newWeightage}</span>%
              </div>
            </div>
          </div>
          {/* <div className="timelineScoreCardBlock">
            {round?.type === "MOCK" ? (
              <MockRoundFeedbackModule
                round={{ Round: round, roundScore }}
                isRoundWeightageVisible={
                  competition?.preferences?.roundWeightage
                }
                isRoundScoresVisible={competition?.preferences?.roundScores}
                isDeleted={isDeleted}
                setActiveTabKey={setActiveTabKey}
                participantSection={true}
                container={timelineEvent.containerCode}
                competition={competition}
                fieldModified={fieldModified}
              />
            ) : (
              <>
                <JudgesFeedbackModule
                  isDeleted={isDeleted}
                  round={{ Round: round, roundScore, adjustedScore }}
                  competition={competition}
                  participantSection={true}
                  timelineSection={true}
                  showHeader={true}
                  setActiveTabKey={setActiveTabKey}
                  fieldModified={fieldModified}
                  container={timelineEvent.containerCode}
                />
              </>
            )}
          </div> */}
        </div>
      </div>
    </div>
  );
};

const RoundUpdate = ({ timelineEvent, setActiveTabKey, competition }) => {
  const { round, fieldModified, roundScore, isDeleted } = timelineEvent?.data;
  const [messages, setMessages] = useState("");
  useEffect(() => {
    if (fieldModified && fieldModified.length) generateMessage();
  }, [fieldModified]);
  const generateMessage = () => {
    fieldModified.forEach((field) => {
      if (field === "roundWeightage")
        setMessages(`Round ${round?.roundName}s weightage have been updated`);
    });
  };
  return round?.Competition?.preferences?.roundWeightage ? (
    <div className="participantTimelineGroup">
      <div className="participantTimelineBlock">
        <strong className="time">
          {moment(timelineEvent?.updatedAt).format("LT")}
        </strong>
        <div
          className={`participantTimelineBox ${
            !roundScore ? (isDeleted ? `roundDeleted` : ``) : ``
          }`}
        >
          <div className="participantTimelineBoxLeft flex items-center space-x-3">
            <div className="deleteIcon">
              <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1678735382829_image_403.png" />
            </div>
            <Avatar
              src={
                round?.imageURL &&
                !round?.imageURL?.includes("https://avataaars.io/")
                  ? round?.imageURL
                  : "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
              }
            />
            {round?.submissionsSettings?.brand?.logo ? (
              <Avatar
                className="brandLogoImage"
                src={round?.submissionsSettings?.brand?.logo}
              />
            ) : null}
            <Typography.Text className="participantTimelineTitle">
              {messages}
            </Typography.Text>
          </div>
          {!isDeleted && (
            <div className="participantTimelineBoxRight">
              <Typography.Text className="participantTimelineBoxLink">
                <span className="participantTimelineBoxLinkText">
                  View Scores{" "}
                </span>
                <Button
                  className="circleButton"
                  icon={<ArrowLinkIcon />}
                  onClick={() => setActiveTabKey("2")}
                />
              </Typography.Text>
            </div>
          )}
          <div className={`participantTimelineBoxRight roundDeletedText`}>
            <span className="">Contact the organiser for details</span>
          </div>
        </div>
      </div>
      {/* <div className="participantTimelineBlock">
        {round?.type === "MOCK" ? (
          <MockRoundFeedbackModule
            round={{ Round: round, roundScore }}
            isRoundWeightageVisible={competition?.preferences?.roundWeightage}
            isRoundScoresVisible={competition?.preferences?.roundScores}
            isDeleted={isDeleted}
            setActiveTabKey={setActiveTabKey}
            participantSection={true}
            container={timelineEvent.containerCode}
            competition={competition}
          />
        ) : (
          <JudgesFeedbackModule
            isDeleted={isDeleted}
            round={{ Round: round, roundScore }}
            competition={competition}
            participantSection={true}
            timelineSection={true}
            showHeader={true}
            setActiveTabKey={setActiveTabKey}
            container={timelineEvent.containerCode}
          />
        )}
      </div> */}
    </div>
  ) : (
    <></>
  );
};

const SubmissionUpdate = ({
  timelineEvent,
  setActiveTabKey,
  setSubmissionSelected,
  competition,
}) => {
  const SUBMISSION_EVENT_TYPES = Object.freeze({
    ADDED: "ADDED",
    REMOVED: "REMOVED",
    UPDATED: "UPDATED",
    OPENED: "OPENED",
    CLOSED: "CLOSED",
    RELEASED: "RELEASED",
  });
  const {
    round,
    submissions,
    eventType,
    message = "",
    user,
    sectionUpdated,
  } = timelineEvent?.data;
  const [status, setStatus] = React.useState("");

  useEffect(() => {
    if (round?.allowParticipantsForSubmission) {
      if (
        round?.submissionsSettings?.lockedContainerCodes?.includes(
          timelineEvent?.containerCode
        )
      ) {
        setStatus("LOCKED");
      } else {
        setStatus("UNLOCKED");
      }
    } else {
      setStatus("");
    }
  }, [timelineEvent]);

  const getMessageForSubmisions = (eventType, user, round) => {
    switch (eventType) {
      case SUBMISSION_EVENT_TYPES.RELEASED:
        return (
          <div>
            {round?.roundName}
            {sectionUpdated?.includes("TASKS")
              ? ` Task ${!sectionUpdated?.includes("RESOURCES") ? "has" : ""}`
              : ""}{" "}
            {sectionUpdated?.includes("RESOURCES")
              ? ` ${
                  sectionUpdated?.includes("TASKS") ? " and" : ""
                } Resources have`
              : ""}{" "}
            been released
            {user &&
              round?.Competition?.competitionType === "TEAM" &&
              (round?.Competition?.competitionType === "TEAM" ||
                competition?.createdBy === user?.userCode) && (
                <>
                  {" "}
                  by{" "}
                  {competition?.createdBy !== user?.userCode ? (
                    <>
                      {user?.imageURL ? (
                        <Avatar src={user?.imageURL} />
                      ) : (
                        <AppNameAvater
                          user={{
                            firstName: user?.fName,
                            lastName: user?.lName,
                          }}
                        />
                      )}{" "}
                      {user?.fName} {user?.lName}
                    </>
                  ) : (
                    "Organiser"
                  )}
                </>
              )}
          </div>
        );
      case SUBMISSION_EVENT_TYPES.ADDED:
        return (
          <div>
            Submissions for {round?.roundName} has been Updated
            {user &&
              (round?.Competition?.competitionType === "TEAM" ||
                competition?.createdBy === user?.userCode) && (
                <>
                  {" "}
                  by{" "}
                  {competition?.createdBy !== user?.userCode ? (
                    <>
                      {user?.imageURL ? (
                        <Avatar src={user?.imageURL} />
                      ) : (
                        <AppNameAvater
                          user={{
                            firstName: user?.fName,
                            lastName: user?.lName,
                          }}
                        />
                      )}{" "}
                      {user?.fName} {user?.lName}
                    </>
                  ) : (
                    "Organiser"
                  )}
                </>
              )}
          </div>
        );
      case SUBMISSION_EVENT_TYPES.UPDATED:
        return (
          <div>
            {" "}
            {round?.roundName}
            {sectionUpdated?.includes("TASKS")
              ? ` Task ${!sectionUpdated?.includes("RESOURCES") ? "has" : ""}`
              : ""}{" "}
            {sectionUpdated?.includes("RESOURCES")
              ? ` ${
                  sectionUpdated?.includes("TASKS") ? " and" : ""
                } Resources have`
              : ""}{" "}
            been Updated
            {user &&
              round?.Competition?.competitionType === "TEAM" &&
              (round?.Competition?.competitionType === "TEAM" ||
                competition?.createdBy === user?.userCode) && (
                <>
                  {" "}
                  by{" "}
                  {competition?.createdBy !== user?.userCode ? (
                    <>
                      {user?.imageURL ? (
                        <Avatar src={user?.imageURL} />
                      ) : (
                        <AppNameAvater
                          user={{
                            firstName: user?.fName,
                            lastName: user?.lName,
                          }}
                        />
                      )}{" "}
                      {user?.fName} {user?.lName}
                    </>
                  ) : (
                    "Organiser"
                  )}
                </>
              )}
          </div>
        );
      case SUBMISSION_EVENT_TYPES.REMOVED:
        return (
          <div>
            Tasks for {round?.roundName} has been Updated{" "}
            {user &&
              round?.Competition?.competitionType === "TEAM" &&
              competition?.createdBy === user?.userCode && (
                <>
                  {" "}
                  by{" "}
                  {competition?.createdBy !== user?.userCode ? (
                    <>
                      {user?.imageURL ? (
                        <Avatar src={user?.imageURL} />
                      ) : (
                        <AppNameAvater
                          user={{
                            firstName: user?.fName,
                            lastName: user?.lName,
                          }}
                        />
                      )}{" "}
                      {user?.fName} {user?.lName}
                    </>
                  ) : (
                    "Organiser"
                  )}
                </>
              )}
          </div>
        );
      case SUBMISSION_EVENT_TYPES.OPENED:
        return `${round?.roundName} Submissions have been requested`;
      case SUBMISSION_EVENT_TYPES.CLOSED:
        return `Tasks for ${round?.roundName} has been Closed`;
      default:
        return `Tasks for ${round?.roundName} has been Updated`;
    }
  };

  return (
    <div className="participantTimelineGroup">
      <div className="participantTimelineBlock">
        <strong className="time">{`${moment(timelineEvent?.createdAt).format(
          "LT"
        )}`}</strong>
        <div className="participantTimelineBox timelineSubmissions">
          <div className="participantTimelineBoxLeft flex items-center space-x-3">
            <Avatar
              src={
                round?.imageURL &&
                !round?.imageURL?.includes("https://avataaars.io/")
                  ? round?.imageURL
                  : "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
              }
            />
            {round?.submissionsSettings?.brand?.logo ? (
              <Avatar
                className="brandLogoImage"
                src={round?.submissionsSettings?.brand?.logo}
              />
            ) : null}
            <Typography.Text className="participantTimelineTitle">
              {getMessageForSubmisions(eventType, user, round)}
            </Typography.Text>
          </div>
          <div className="participantTimelineBoxRight">
            {/* <Button
        className="circleButton"
        onClick={() =>
          setShowUploadModal({ file: true, link: false })
        }
        icon={<UploadIcon className="upload" />}
      />
      <Button className="circleButton" icon={<LinkIcon />} /> */}
            <Typography.Text className="participantTimelineBoxLink">
              <a
                className="participantTimelineBoxAnchor"
                href={`#${round?.competitionRoundCode}`}
              >
                <span
                  onClick={() => setActiveTabKey("3")}
                  className="participantTimelineBoxLinkText submissionsButton"
                >
                  View Task
                  {/* {status === "LOCKED"
                    ? "Preview Guidelines"
                    : status === "UNLOCKED"
                    ? "Upload Submissions"
                    : "Preview Submissions"} */}
                </span>
                <Button
                  className="circleButton"
                  icon={<ArrowLinkIcon />}
                  onClick={() => {
                    setActiveTabKey("3");
                    setSubmissionSelected(round.roundCode);
                  }}
                />
              </a>
            </Typography.Text>
          </div>
        </div>
      </div>
      {/* <div className="participantTimelineBlock">
        <div className="participantTimelineBox">
          <div className="participantTimelineLinks">
            {submissions && submissions.length > 0
              ? submissions[0]?.submissions.map((submission, i) => (
                  <div key={i} className="participantTimelineLink">
                    <Tooltip
                      placement="top"
                      title={
                        submission.type === "LINK"
                          ? submission.url
                          : submission.fileName
                      }
                      color={"geekblue"}
                    >
                      <a
                        rel="noreferrer"
                        href={submission.url}
                        target="_blank"
                        className="submissionLinkButton"
                      >
                        {submission.type === "LINK" ? (
                          <LinkIcon className="submissionLinkIcon" />
                        ) : (
                          <FileNewIcon className="submissionFileIcon" />
                        )}
                        <span className="submissionLinkWrap">
                          {submission.type === "LINK"
                            ? submission.url
                            : submission.fileName}
                        </span>
                      </a>
                    </Tooltip>
                  </div>
                  // <a href={"#"} key={i} target="iframe_a">
                  //   <Button className="participantTimelineLink">
                  //     <LinkIcon key={i} />
                  //     <span className="text">www.google.com</span>
                  //   </Button>
                  // </a>
                ))
              : ""}
          </div>
        </div>
      </div> */}
    </div>
  );
};

const CompettitionUpdate = ({
  container,
  competition,
  allContainers,
  scoreContainers,
  placementsData,
}) => {
  const { user } = useSelector((state) => state.auth);
  const [profileUpdateText, setProfileUpdateText] = useState("");
  useEffect(() => {
    if (competition?.status === "CONCLUDED") {
      getProfileUpdationStatus(
        competition?.competitionCode,
        user?.userCode,
        container?.containerCode
      );
    }
  }, [competition]);

  const getProfileUpdationStatus = async (
    competitionCode,
    userCode,
    containerCode
  ) => {
    try {
      const profileUpdationStatus = await Api.get(
        `/profile/me/${userCode}/${competitionCode}/${containerCode}`
      );
      if (profileUpdationStatus.result) {
        setProfileUpdateText(
          profileUpdationStatus.result.isProcessed
            ? // ? "Here are the results for this competition"
              "You may access competition insights from your dashboard"
            : "Your profile will be updated soon"
        );
      } else {
        setProfileUpdateText(
          "You may access competition insights from your dashboard"
          // "Your profile hasn't been updated since you failed to complete valid registration"
        );
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="participantTimelineBlock participantTimelineConcluded">
      <strong className="time">{`${moment(
        container?.Competition?.updatedAt
      ).format("LT")}`}</strong>
      <div className="participantTimelineConcludedWrap">
        <div
          className={`participantTimelineBox timelineConcluded ${
            competition?.status === "CONCLUDED" ? "" : "abandonComp"
          }`}
        >
          <div className="participantTimelineBoxLeft flex items-center justify-between">
            <div className="visibleMobile timelineConcludedImage">
              <Image
                preview={false}
                src={
                  competition?.status === "CONCLUDED"
                    ? "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1677786283071_image_391.png"
                    : "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1677787515309_image_408.png"
                }
                alt={competition?.status}
              />
            </div>
            <Typography.Text className="participantTimelineTitle">
              <Image
                preview={false}
                src={
                  competition?.status === "CONCLUDED"
                    ? concludeFlag
                    : abandonFlag
                }
                alt={competition?.status}
              />
              {container?.Competition?.competitionName} has been{" "}
              {container?.Competition?.status}
            </Typography.Text>
            <Typography.Text className="participantTimelineConcluded">
              {competition?.status === "CONCLUDED"
                ? // ? "You may reach out to the organiser to know your results"
                  profileUpdateText
                : "Competition insights will not be previewable. Reach out to your organiser for any queries"}
            </Typography.Text>
          </div>
        </div>

        {/* {competition?.status === "CONCLUDED" ? (
          <div className="participantTimelineConcludedRewards">
            {competition?.placements.map((placement) => (
              <>
                <div
                  className="participantTimelineConcludedRewardsRow"
                  key={JSON.stringify(placement)}
                >
                  {placement?.containerCodes.find(
                    (cntCode) => cntCode === container?.containerCode
                  ) ? (
                    <Typography.Text className="congratulationsMessage">
                      <img
                        src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1680192703199_emoji.png"
                        alt=""
                      />
                      <span>
                        <span className="yellow">Congratulations!</span>{" "}
                        {competition.competitionType === "TEAM"
                          ? "Your Team was"
                          : "You were"}{" "}
                        awarded {placement?.place} in this competition.
                      </span>
                    </Typography.Text>
                  ) : (
                    <></>
                  )}
                  <div className="participantTimelineConcludedRewardsContent">
                    <div className="participantTimelineConcludedRewardsLeft">
                      <Avatar
                        className="participantTimelineConcludedRewardImage"
                        src={placement.imageURL}
                      />
                      <Typography.Text className="participantTimelineConcludedRewardTitle">
                        {placement.place}
                      </Typography.Text>
                    </div>
                    <div className="participantTimelineConcludedRewardsTeams">
                      <Avatar.Group className="participantTimelineConcludedRewardsTeamImage">
                        {placement.containerCodes.map((cnt) => {
                          const containerFound = allContainers.find(
                            (cont) => cont.containerCode === cnt
                          );

                          return placement.containerCodes.length > 1 ? (
                            <Tooltip
                              title={containerFound?.containerName}
                              placement="top"
                              color="black"
                              key={JSON.stringify(cnt)}
                            >
                              {containerFound?.emojiObject ? (
                                <Avatar
                                  icon={containerFound?.emojiObject?.emoji}
                                />
                              ) : (
                                <Avatar src={containerFound?.imageURL} />
                              )}
                            </Tooltip>
                          ) : (
                            <div className="flex items-center">
                              {containerFound?.emojiObject ? (
                                <>
                                  <Avatar
                                    icon={containerFound?.emojiObject?.emoji}
                                  />
                                  <span className="font-bold ml-2">
                                    {containerFound?.containerName}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Avatar src={containerFound?.imageURL} />
                                  <span className="font-bold ml-2">
                                    {containerFound?.containerName}
                                  </span>
                                </>
                              )}
                            </div>
                          );
                        })}
                      </Avatar.Group>
                    </div>
                    <div className="participantTimelineConcludedRewardsRight">
                      {placement.rewards.map((rwrd) => (
                        <Tooltip
                          title={rwrd.name}
                          placement="top"
                          color="black"
                          key={JSON.stringify(rwrd)}
                        >
                          <Avatar
                            src={rwrd?.imageURL}
                            icon={rwrd?.emojiObject?.emoji}
                          />
                        </Tooltip>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ))}
          </div>
        ) : (
          <></>
        )} */}
        {competition?.status === "CONCLUDED" ? (
          <div className="participantTimelineConcludedRewards leaderboardPageTeamsHeader">
            {competition?.placements.map((placement, idx) => (
              <div
                // className="leaderboardTeamBox firstPlace"
                className={`leaderboardTeamBox ${
                  placement?.place === "1st place"
                    ? "firstPlace"
                    : placement?.place === "2nd place"
                    ? "secondPlace"
                    : placement?.place === "3rd place"
                    ? "thirdPlace"
                    : "mentionPlace"
                } `}
              >
                <div className="leaderboardTeamBoxHead">
                  <div className="teamAvatarRank">
                    <div className="teamAvatarRank">
                      <div class="rankIcon">
                        {placement?.place === "1st place" ? (
                          <img
                            src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1684419254600_image_444_2.png"
                            alt="1st place"
                          />
                        ) : placement?.place === "2nd place" ? (
                          <img
                            src="https://rethink-competitions.s3.amazonaws.com/1685464874140_medal.png"
                            alt="2nd place"
                          />
                        ) : placement?.place === "3rd place" ? (
                          <img
                            src="https://rethink-competitions.s3.amazonaws.com/1684418825982_image_445_1.png"
                            alt="3rd place"
                          />
                        ) : (
                          <img
                            src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1684418869052_image_444_1.png"
                            alt="Special Mention"
                          />
                        )}
                      </div>
                      <div className="rankAvatarEmoji">
                        {allContainers?.find(
                          (cnt) =>
                            cnt?.containerCode ===
                            placement?.containerCodes?.[0]
                        )?.imageURL ? (
                          <Avatar
                            src={
                              allContainers?.find(
                                (cnt) =>
                                  cnt?.containerCode ===
                                  placement?.containerCodes?.[0]
                              )?.imageURL
                            }
                          ></Avatar>
                        ) : (
                          allContainers?.find(
                            (cnt) =>
                              cnt?.containerCode ===
                              placement?.containerCodes?.[0]
                          )?.emojiObject?.emoji
                        )}
                      </div>
                    </div>
                    <div className="teamAvatarRankTitleBox">
                      <span className="teamPlacement">{placement?.place}</span>
                      <strong className="teamName">
                        {
                          allContainers?.find(
                            (cnt) =>
                              cnt?.containerCode ===
                              placement?.containerCodes?.[0]
                          )?.containerName
                        }
                      </strong>
                    </div>
                  </div>
                  <div className="timelinePlacementsContent">
                    <ul className="placementRewardsList">
                      {placementsData?.places?.[idx]?.prizes?.map((item) =>
                        item?.image !==
                        "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1687787350764_Group_238940.png" ? (
                          <Tooltip title={item?.label}>
                            <li>
                              <div className="placementRewardsItem">
                                <div className="img-wrap">
                                  {typeof item?.image === "string" ? (
                                    <img src={item?.image} alt={item?.label} />
                                  ) : (
                                    item?.image.emoji
                                  )}
                                </div>
                              </div>
                            </li>
                          </Tooltip>
                        ) : (
                          <li>
                            <div className="placementRewardsItem cash">
                              <div className="img-wrap">
                                <img
                                  src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106266843_image_530.png"
                                  alt=""
                                />
                              </div>
                              <span className="amount">₹ {item?.label}</span>
                            </div>
                          </li>
                        )
                      )}
                      {placementsData?.places?.[idx]?.trophiesAndMedals?.map(
                        (item) => (
                          <Tooltip title={item?.label}>
                            <li>
                              <div className="placementRewardsItem">
                                <div className="img-wrap">
                                  {typeof item?.image === "string" ? (
                                    <img src={item?.image} alt={item?.label} />
                                  ) : (
                                    item?.image.emoji
                                  )}
                                </div>
                              </div>
                            </li>
                          </Tooltip>
                        )
                      )}

                      {/* <li>
                        <div className="placementRewardsItem">
                          <div className="img-wrap">
                            <img
                              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106218177_image_529.png"
                              alt=""
                            />
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="placementRewardsItem cash">
                          <div className="img-wrap">
                            <img
                              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106266843_image_530.png"
                              alt=""
                            />
                          </div>
                          <span className="amount">₹ 120K</span>
                        </div>
                      </li>
                      <li>
                        <div className="placementRewardsItem">
                          <div className="img-wrap">
                            <img
                              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106450845_Rectangle_3337.png"
                              alt=""
                            />
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="placementRewardsItem">
                          <div className="img-wrap">
                            <img
                              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106502941_image_369.png"
                              alt=""
                            />
                          </div>
                        </div>
                      </li> */}
                    </ul>
                    <div className="teamPointsWrap">
                      <div className="teamPoints">
                        <LeaderBoardThunderBoltIcon class="ant-image" />
                        <strong className="ant-typography">
                          {Number(
                            scoreContainers?.find(
                              (cnt) =>
                                cnt?.containerCode ===
                                placement?.containerCodes?.[0]
                            )?.points
                          )?.toFixed(3)}
                        </strong>
                      </div>
                      {allContainers
                      ?.find((cnt) => cnt?.containerCode === placement?.containerCodes?.[0])
                      ?.coins > 0 && (
                      <div class="teamPoints iconCoin">
                        <div class="ant-image">
                          <img src="https://rethink-competitions.s3.amazonaws.com/1687430310700_image_151.png" />
                        </div>
                        <strong class="ant-typography">
                          {allContainers
                            ?.find(
                              (cnt) =>
                                cnt?.containerCode ===
                                placement?.containerCodes?.[0]
                            )
                            ?.coins?.toFixed(2) || 0}
                        </strong>
                      </div>
                    )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div />
        )}
        {/* {competition?.status === "CONCLUDED" ? (
          <div className="participantTimelineConcludedRewards leaderboardPageTeamsHeader">
            {competition?.placements.map((placement) => (
              <div className="leaderboardTeamBox firstPlace ">
                <div className="leaderboardTeamBoxHead">
                  <div className="teamAvatarRank">
                    <div className="teamAvatarRank">
                      <div class="rankIcon">
                        <img src="https://rethink-competitions.s3.amazonaws.com/1686075781821_medal_2.png" alt=""/>
                      </div>
                      <div className="rankAvatarEmoji">
                        <Avatar src={placement?.container?.image}></Avatar>
                      </div>
                    </div>
                    <div className="teamAvatarRankTitleBox">
                      <span className="teamPlacement">{placement?.place}</span>
                      <strong className="teamName">{placement?.containerCodes?.[0]}</strong>
                    </div>
                  </div>
                  <div className="timelinePlacementsContent">
                    <ul className="placementRewardsList">
                      <li>
                        <div className="placementRewardsItem">
                          <div className="img-wrap">
                            <img
                              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106218177_image_529.png"
                              alt=""
                            />
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="placementRewardsItem cash">
                          <div className="img-wrap">
                            <img
                              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106266843_image_530.png"
                              alt=""
                            />
                          </div>
                          <span className="amount">₹ 120K</span>
                        </div>
                      </li>
                      <li>
                        <div className="placementRewardsItem">
                          <div className="img-wrap">
                            <img
                              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106450845_Rectangle_3337.png"
                              alt=""
                            />
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="placementRewardsItem">
                          <div className="img-wrap">
                            <img
                              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106502941_image_369.png"
                              alt=""
                            />
                          </div>
                        </div>
                      </li>
                    </ul>
                    <div className="teamPointsWrap">
                      <div className="teamPoints">
                        <LeaderBoardThunderBoltIcon class="ant-image" />
                        <strong className="ant-typography">80</strong>
                      </div>
                      <div class="teamPoints iconCoin">
                        <div class="ant-image">
                          <img src="https://rethink-competitions.s3.amazonaws.com/1687430310700_image_151.png" />
                        </div>
                        <strong class="ant-typography">11</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div />
        )}
        <div className="leaderboardCardFooter">
          <Button className="buttonDownload" type="secondary">
            <img src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1695843830076_image_447.png" alt="" />
            <span>Download Participant Certificate</span>
          </Button>
        </div> */}
      </div>
    </div>
  );
};

const LeaderboardUpdate = ({
  setActiveTabKey,
  timelineEvent,
  data,
  container,
  competition,
}) => {
  return (
    <div className="participantTimelineBlock">
      <strong className="time">{`${moment(timelineEvent?.createdAt).format(
        "LT"
      )}`}</strong>
      <div className="participantTimelineBox">
        <div className="participantTimelineBoxLeft">
          <Typography.Text className="participantTimelineTitle">
            {data?.name || "Leaderboard"} has been updated.
            {/* {data?.oldRank
              ? `Your Rank updated from ${data?.oldRank} to ${data?.newRank}`
              : `Your rank is ${data?.newRank}`} */}
          </Typography.Text>
          <div className="participantTimelinePoints">
            <div className="participantTimelinePointsImage">
              <Avatar src={container?.imageURL} />
            </div>
            <Typography.Text className="participantTimelinePointsItem ratings">
              {!data?.oldRank ? (
                <>
                  <ArrowUpIcon className="arrowUp" /> #{data?.newRank}
                </>
              ) : data?.oldRank > data?.newRank ? (
                <>
                  <span className="oldRank">#{data?.oldRank}</span>{" "}
                  <ArrowUpIcon className="arrowUp" /> #{data?.newRank}
                </>
              ) : (
                <>
                  <span className="oldRank">#{data?.oldRank}</span>{" "}
                  <ArrowDwnIcon className="arrowDown" /> #{data?.newRank}
                </>
              )}
              {/* {data?.oldRank} <ArrowUpOutlined /> {data?.newRank} */}
              {/* #3 <ArrowDownOutlined /> #6 */}
            </Typography.Text>
            <Typography.Text className="participantTimelinePointsItem">
              <span className="participantTimelinePointsItemImg">
                <img
                  src="https://rethink-competitions.s3.amazonaws.com/1669844887275_spark.png"
                  alt=""
                />
              </span>{" "}
              {data?.points} pts
            </Typography.Text>
          </div>
        </div>
        {competition?.preferences?.competitorScores ? (
          <div className="participantTimelineBoxRight">
            <Typography.Text className="participantTimelineBoxLink">
              <span className="participantTimelineBoxLinkText">
                View Leaderboard{" "}
              </span>
              <Button
                className="circleButton"
                icon={<ArrowLinkIcon />}
                onClick={() => setActiveTabKey("5")}
              />
            </Typography.Text>
          </div>
        ) : null}
      </div>
    </div>
  );
};

const ParticipantUpdate = ({
  timelineEvent,
  setActiveTabKey,
  competition,
  user,
}) => {
  const getOnboardingText = () => {
    let temp = "";
    const name = `${
      timelineEvent.data?.firstName ? timelineEvent.data?.firstName : ""
    } ${timelineEvent.data?.lastName ? timelineEvent.data?.lastName : ""}`;
    if (competition?.competitionType === "SOLO") {
      if (user?.userCode === timelineEvent.data?.userCode) {
        if (timelineEvent.data?.status === "DELETED") {
          temp = `You have been removed from the ${competition?.competitionName}`;
        } else if (
          timelineEvent.data?.status === "ONBOARDED" ||
          timelineEvent.data?.status === "INVITED"
        ) {
          temp = `You have successfully registered in ${competition?.competitionName}`;
        }
      } else {
        if (timelineEvent.data?.status === "DELETED") {
          temp = `${name} has been removed from the ${competition?.competitionName}`;
        } else if (
          timelineEvent.data?.status === "ONBOARDED" ||
          timelineEvent.data?.status === "INVITED"
        ) {
          temp = `${name} has successfully registered in ${competition?.competitionName}`;
        }
      }
    } else {
      if (user?.userCode === timelineEvent.data?.userCode) {
        if (timelineEvent.data?.status === "DELETED") {
          temp = `You have been removed from the Team`;
        } else if (
          timelineEvent.data?.status === "ONBOARDED" ||
          timelineEvent.data?.status === "INVITED"
        ) {
          temp = `You were added to this team`;
        }
      } else {
        if (timelineEvent.data?.status === "DELETED") {
          temp = `${name} has been removed from the ${competition?.competitionName}`;
        } else if (
          timelineEvent.data?.status === "ONBOARDED" ||
          timelineEvent.data?.status === "INVITED"
        ) {
          temp = `${name} has successfully registered in ${competition?.competitionName}`;
        }
      }
    }
    return temp;
  };

  return (
    <div className="participantTimelineBlock">
      <strong className="time">{`${moment(timelineEvent?.createdAt).format(
        "LT"
      )}`}</strong>
      {(timelineEvent.data?.status === "ONBOARDED" ||
        timelineEvent.data?.status === "INVITED") && (
        <div className="participantTimelineBox">
          <div className="participantTimelineBoxLeft emailAdded flex items-center space-x-3">
            <Avatar
              size={44}
              style={{ background: "#6808FE" }}
              className="mr-2"
            >
              {`${
                timelineEvent.data?.firstName
                  ? timelineEvent.data?.firstName[0]
                  : ""
              }${
                timelineEvent.data?.lastName
                  ? timelineEvent.data?.lastName[0]
                  : ""
              }`}
            </Avatar>
            <div className="participantAddedInfo">
              <Typography.Text className="participantTimelineTitle">
                {getOnboardingText()}
                <DoubleDoneIcon className="hiddenMobile" />
                <DoubleDoneThinIcon className="checkedIcon visibleMobile" />
              </Typography.Text>
              <div className="hiddenMobile">
                {competition?.competitionType === "TEAM" && (
                  <Typography.Text className="participantTimelineBoxLink">
                    {timelineEvent.data?.email}
                  </Typography.Text>
                )}
              </div>
            </div>
          </div>
          {competition?.competitionType === "TEAM" && (
            <div className="participantTimelineBoxRight">
              {competition?.competitionType === "TEAM" && (
                <div className="visibleMobile participantTimelineEmailWrap">
                  <Typography.Text className="participantTimelineBoxLink participantTimelineEmail">
                    {timelineEvent.data?.email}
                  </Typography.Text>
                </div>
              )}
              <Typography.Text className="participantTimelineBoxLink">
                <span className="participantTimelineBoxLinkText">My Team </span>
                <Button
                  className="circleButton"
                  icon={<ArrowLinkIcon />}
                  onClick={() => setActiveTabKey("6")}
                />
              </Typography.Text>
            </div>
          )}
        </div>
      )}
      {timelineEvent.data?.status === "DELETED" && (
        <div className="participantTimelineBox">
          <div className="participantTimelineBoxLeft flex items-center space-x-3">
            <Badge
              className="participantTimelineBadge"
              count={
                <CrossIcon
                  style={{
                    marginRight: ".75rem",
                    marginTop: "2.5rem",
                    color: "#fff",
                    background: "red",
                    borderRadius: "50%",
                  }}
                  className="participantTimelineBadgeCrossIcon"
                />
              }
            >
              <Avatar
                size={44}
                style={{ background: "#6808FE" }}
                className="mr-2"
              >
                {`${
                  timelineEvent.data?.firstName
                    ? timelineEvent.data?.firstName[0]
                    : ""
                }${
                  timelineEvent.data?.lastName
                    ? timelineEvent.data?.lastName[0]
                    : ""
                }`}
              </Avatar>
            </Badge>
            <div className="participantAddedInfo">
              <Typography.Text className="participantTimelineTitle">
                {getOnboardingText()}
              </Typography.Text>
            </div>
          </div>
          <div className="participantTimelineBoxRight">
            <Typography.Text className="participantTimelineTeamRemoved">
              Contact the organiser for details
            </Typography.Text>
          </div>
        </div>
      )}
    </div>
  );
};

const SlamCoinsUpdate = ({
  containerUser,
  user,
  container,
  points,
  placementsData,
}) => {
  const [placementPool, setPlacementPool] = useState(false);

  useEffect(() => {
    if (!!placementsData?.length) {
      let containerCode = [];
      placementsData?.forEach((p) => {
        if (p?.containerCodes?.length) {
          p?.containerCodes?.forEach((c) => {
            if (c) {
              containerCode.push(c);
            }
          });
        }
      });
      if (containerCode.includes(container?.containerCode))
        setPlacementPool(true);
    }
  }, [placementsData]);
  const router = useRouter();
  return (
    <div className="participantTimelineBlock poolEarnedPointsBlock">
      <strong className="time">{`${moment(
        container?.Competition?.updatedAt
      ).format("LT")}`}</strong>
      <div className="poolEarnedPointsCard">
        <div className="poolEarnedPointsBox">
          <div className="iconCoin">
            <img
              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1695838024107_coinicon.png"
              alt=""
            />
          </div>
          <strong className="earnedCoins">
            {containerUser?.coins ? containerUser?.coins?.toFixed(2) : 0}{" "}
            <span>Coins</span>
          </strong>
        </div>
        <div className="poolEarnedPointsContent">
          <div className="poolEarnedPointsStatus">
            <strong className="poolEarnedPointsStatusTitle">
              You earned a total of{" "}
              {containerUser?.coins ? containerUser?.coins?.toFixed(2) : 0} Slam
              coins from the{" "}
              {placementPool ? "placement pool" : "participant pool"}!{" "}
            </strong>
            <div className="poolEarnedNumbers">
              <LeaderBoardThunderBoltIcon />
              <span className="points">{points}</span>
            </div>
          </div>
          <div className="poolEarnedPointsReward">
            <Button
              type="primary"
              className="buttonStore"
              onClick={() => router.push("/auth/dashboard?screen=REWARD_STORE")}
            >
              VISIT REWARD STORE
            </Button>
            <div className="poolEarnedPointsRewardInfo">
              <div className="iconWallet">
                <WalletCoinIcon />
              </div>
              <div className="poolEarnedPointsRewardContent">
                <div className="poolEarnedPointsRewardWallet">
                  <strong className="walletPoints">
                    {user?.coins ? user?.coins?.toFixed(2) : 0}
                  </strong>
                  {containerUser?.coins ? (
                    <span className="addedPoints">
                      +{containerUser?.coins?.toFixed(2)}
                    </span>
                  ) : null}
                </div>
                <span className="subtitle">Your Wallet</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MeetingAlertCard = ({
  setActiveTabKey,
  round,
  meeting,
  timelineEvent,
  competition,
}) => {
  const getUniqueElements = (dataArray) => {
    // Assuming your array is named 'dataArray'
    let uniqueIds = {};
    let uniqueArray = [];

    // Filter out duplicate elements based on the 'user_id' key
    dataArray.forEach((item) => {
      if (!uniqueIds[item.user_id]) {
        uniqueIds[item.user_id] = true;
        uniqueArray.push(item);
      }
    });

    return uniqueArray;

    // Now 'uniqueArray' contains only unique elements based on the 'user_id' key
  };
  return (
    <div className="participantTimelineBlock">
      <strong class="time">{`${moment(timelineEvent?.updatedAt).format(
        "LT"
      )}`}</strong>
      <div className="participantTimelineBox">
        <div className="timelineScoreCardBlock timelineScoreStatus zoomMeetingTimelineBlock">
          <div className="participantDashboardScoresSubHeader">
            <div className="participantDashboardScoresSubHeaderwrapper">
              <div className="timelineScoreCardHeadTop">
                <div className="participantTimelineBoxLeft flex items-center space-x-3">
                  <Avatar
                    size={44}
                    style={{ background: "#6808fe" }}
                    className={`zoomIcon mr-2 ${
                      meeting?.isDeleted ? "meetingCancelled" : ""
                    }`}
                    src={
                      "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1707756519242_camera.png"
                    }
                  />
                  <div className="participantAddedInfo">
                    <Typography.Text className="participantTimelineTitle">
                      {!meeting?.isDeleted ? (
                        <>
                          Your Organiser has{" "}
                          {meeting?.status === "UPCOMING"
                            ? "scheduled"
                            : "started"}{" "}
                          a meeting for{" "}
                          <Avatar
                            src={
                              round?.imageURL?.includes(
                                "https://avataaars.io/"
                              ) || !round?.imageURL
                                ? "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                                : round?.imageURL
                            }
                          />{" "}
                          {round?.submissionsSettings?.brand?.logo ? (
                            <Avatar
                              className="brandLogoImage"
                              src={round?.submissionsSettings?.brand?.logo}
                            />
                          ) : null}
                          {round?.roundName}
                        </>
                      ) : (
                        <>
                          The Meeting scheduled for
                          <Avatar
                            src={
                              round?.imageURL.includes(
                                "https://avataaars.io/"
                              ) || !round?.imageURL
                                ? "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                                : round?.imageURL
                            }
                          />{" "}
                          {round?.submissionsSettings?.brand?.logo ? (
                            <Avatar
                              className="brandLogoImage"
                              src={round?.submissionsSettings?.brand?.logo}
                            />
                          ) : null}
                          {round?.roundName} has been cancelled
                        </>
                      )}
                    </Typography.Text>
                    <div className="zoomMeetinginfo">
                      {meeting?.meetingName}
                      <div className="zoomMeetingdate">
                        <Avatar src="https://rethink-competitions.s3.amazonaws.com/1708025287297_calendar.png" />{" "}
                        {moment(meeting?.startTime)?.format("hh:mm A")},{" "}
                        {moment(meeting?.startDate)?.format("DD MMM, YYYY")}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="participantTimelineBoxRight">
                  <Typography.Text className="participantTimelineBoxLink">
                    <span className="participantTimelineBoxLinkText">
                      {!meeting?.isDeleted
                        ? meeting?.status === "UPCOMING" ||
                          meeting?.status === "PREVIOUS"
                          ? "View Meeting"
                          : competition?.status === "ACTIVE"
                          ? "Join Meeting"
                          : null
                        : null}
                    </span>
                    {!meeting?.isDeleted ? (
                      meeting?.status === "UPCOMING" ||
                      meeting?.status === "PREVIOUS" ? (
                        <Button
                          className="circleButton"
                          icon={<ArrowLinkIcon />}
                          onClick={() => setActiveTabKey("4")}
                        />
                      ) : competition?.status === "ACTIVE" ? (
                        <Button
                          className="circleButton"
                          icon={<ArrowLinkIcon />}
                          onClick={() => {
                            // let a = document.createElement("a");
                            // a.target = "_blank";
                            // a.href = meeting?.meetingLink;
                            // a.click();
                            const newWindow = window.open(
                              meeting?.meetingLink,
                              "_blank",
                              "width=1000,height=1000"
                            );
                            if (newWindow) {
                              newWindow.focus();
                            }
                          }}
                        />
                      ) : null
                    ) : null}
                  </Typography.Text>
                </div>
              </div>
            </div>
          </div>

          <div className="timelineScoreStatusScores">
            {!!meeting?.participant?.length &&
            !meeting?.isDeleted &&
            meeting?.status === "ONGOING" ? (
              meeting?.participant?.length === 1 &&
              meeting?.participant?.[0]?.email ==
                "slamitt.rethink@gmail.com" ? null : (
                <div className="zoomMeetingMembers">
                  {getUniqueElements(meeting?.participant)?.map((u) =>
                    meeting?.attendees?.find((it) => it?.email === u?.email)
                      ?.imageURL ? (
                      <Avatar
                        src={
                          meeting?.attendees?.find(
                            (it) => it?.email === u?.email
                          )?.imageURL
                        }
                      />
                    ) : (
                      <AppNameAvater
                        user={{
                          firstName: u?.user_name?.split(" ")?.[0],
                          lastName: u?.user_name?.split(" ")?.[1],
                        }}
                      />
                    )
                  )}
                  <span className="zoomMeetingMembersCounter">
                    {getUniqueElements(meeting?.participant)?.length}{" "}
                    {getUniqueElements(meeting?.participant)?.length > 1
                      ? "people are"
                      : "person is"}{" "}
                    in this meeting
                  </span>
                </div>
              )
            ) : null}
            {!!meeting?.guests?.length && !meeting?.isDeleted ? (
              <div className="addedSpecialGuests">
                {meeting?.guests?.map((g) => (
                  <div className="addedSpecialGuestItem">
                    <div className="addedSpecialGuestItemAvatar">
                      {g?.type === "judge" ? (
                        <Avatar
                          className="judgeIcon"
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1708100270253_judge.png"
                        />
                      ) : g?.type === "mentor" ? (
                        <Avatar
                          className="mentoricon"
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1708100293452_mentor.png"
                        />
                      ) : null}
                      {g?.imageURL ? (
                        <Avatar src={g?.imageURL} />
                      ) : (
                        <AppNameAvater
                          user={{
                            firstName: g?.fullName?.split(" ")?.[0],
                            lastName: g?.fullName?.split(" ")?.[1],
                          }}
                        />
                      )}
                    </div>
                    <div className="addedSpecialGuestItemTextbox">
                      <strong className="addedSpecialGuestName">
                        {g?.fullName}
                      </strong>
                      <span className="addedSpecialGuestEmail">{g?.email}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

const MediaAlertCard = ({
  setActiveTabKey,
  round,
  media,
  timelineEvent,
  user,
}) => {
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

  return (
    <div className="participantTimelineBlock">
      <strong class="time">{`${moment(timelineEvent?.updatedAt).format(
        "LT"
      )}`}</strong>
      <div className="participantTimelineBox">
        <div className="timelineScoreCardBlock timelineScoreStatus zoomMeetingTimelineBlock mediaTimelineBlock">
          <div className="participantDashboardScoresSubHeader">
            <div className="participantDashboardScoresSubHeaderwrapper">
              <div className="timelineScoreCardHeadTop">
                <div className="participantTimelineBoxLeft flex items-center space-x-3">
                  <Avatar
                    size={44}
                    style={{ background: "#6808fe" }}
                    className="zoomIcon mr-2"
                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1709276051834_Frame_239033_1.png"
                  />
                  <div className="participantAddedInfo">
                    <Typography.Text className="participantTimelineTitle">
                      Media for
                      <Avatar
                        src={
                          round?.imageURL?.includes("https://avataaars.io/") ||
                          !round?.imageURL
                            ? "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                            : round?.imageURL
                        }
                      />{" "}
                      {round?.submissionsSettings?.brand?.logo ? (
                        <Avatar
                          className="brandLogoImage"
                          src={round?.submissionsSettings?.brand?.logo}
                        />
                      ) : null}
                      {round?.roundName} has been uploaded
                    </Typography.Text>
                    {/* <div className="zoomMeetinginfo">
                      You have been tagged in {countTagsInMedia(user, media)}{" "}
                      media files.
                    </div> */}
                  </div>
                </div>
                <div className="participantTimelineBoxRight">
                  <Typography.Text className="participantTimelineBoxLink">
                    <span className="participantTimelineBoxLinkText">
                      View Media
                    </span>
                    <Button
                      className="circleButton"
                      icon={<ArrowLinkIcon />}
                      onClick={() => setActiveTabKey("7")}
                    />
                  </Typography.Text>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MediaTagAlertCard = ({
  setActiveTabKey,
  round,
  media,
  timelineEvent,
  user,
}) => {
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

  return (
    <div className="participantTimelineBlock">
      <strong class="time">{`${moment(timelineEvent?.updatedAt).format(
        "LT"
      )}`}</strong>
      <div className="participantTimelineBox">
        <div className="timelineScoreCardBlock timelineScoreStatus zoomMeetingTimelineBlock mediaTimelineBlock">
          <div className="participantDashboardScoresSubHeader">
            <div className="participantDashboardScoresSubHeaderwrapper">
              <div className="timelineScoreCardHeadTop">
                <div className="participantTimelineBoxLeft flex items-center space-x-3">
                  <Avatar
                    size={44}
                    style={{ background: "#6808fe" }}
                    className="zoomIcon mr-2"
                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1709276051834_Frame_239033_1.png"
                  />
                  <div className="participantAddedInfo">
                    <Typography.Text className="participantTimelineTitle">
                      You have been tagged in
                      <Avatar
                        src={
                          round?.imageURL?.includes("https://avataaars.io/") ||
                          !round?.imageURL
                            ? "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                            : round?.imageURL
                        }
                      />{" "}
                      {round?.submissionsSettings?.brand?.logo ? (
                        <Avatar
                          className="brandLogoImage"
                          src={round?.submissionsSettings?.brand?.logo}
                        />
                      ) : null}
                      {round?.roundName}
                    </Typography.Text>
                    <div className="zoomMeetinginfo">
                      You have been tagged in {countTagsInMedia(user, media)}{" "}
                      media files.
                    </div>
                  </div>
                </div>
                <div className="participantTimelineBoxRight">
                  <Typography.Text className="participantTimelineBoxLink">
                    <span className="participantTimelineBoxLinkText">
                      View Media
                    </span>
                    <Button
                      className="circleButton"
                      icon={<ArrowLinkIcon />}
                      onClick={() => setActiveTabKey("7")}
                    />
                  </Typography.Text>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Timeline = ({
  timelineEvents,
  container,
  competition,
  setActiveTabKey,
  user,
  setSubmissionSelected,
}) => {
  let addedDates = [];

  timelineEvents = timelineEvents?.sort(function (a, b) {
    var keyA = new Date(a.updatedAt),
      keyB = new Date(b.updatedAt);
    // Compare the 2 dates
    if (keyA < keyB) return -1;
    if (keyA > keyB) return 1;
    return 0;
  });

  timelineEvents = timelineEvents?.reverse();

  function dateExists(element) {
    let res = addedDates.filter(
      (currentElement) => currentElement == element
    ).length;
    if (res == 0) {
      addedDates.push(element);
    }

    return res;
  }

  const [scoreContainers, setScoreContainers] = useState([]);
  const getAllContainersByCompetitionCode = async (competitionCode) => {
    const res = await Api.get(`/container/getContainers/${competitionCode}`);
    if (res) {
      setScoreContainers(res?.result);
    }
  };
  useEffect(() => {
    if (competition?.competitionCode) {
      getAllContainersByCompetitionCode(competition?.competitionCode);
    }
  }, [competition]);

  const [placementsData, setPlacementsData] = useState([]);

  const getPlacementsData = async (competitionCode) => {
    try {
      const resp = await Api.get(`/placements/${competitionCode}`);
      if (resp.code && resp.result) {
        setPlacementsData(resp.result);
      }
    } catch (error) {
      throw new Error(error);
    }
  };

  useEffect(() => {
    if (competition?.competitionCode) {
      getPlacementsData(competition?.competitionCode);
    }
  }, [competition]);

  console.log(timelineEvents);

  return (
    <div className="participantDashboardContent">
      <div className="participantTimelineRepeator">
        <div className="participantDashboardTimelineWrapper">
          {timelineEvents?.map((timelineEvent, idx) => (
            <div key={timelineEvent._id}>
              {dateExists(moment(timelineEvent?.updatedAt).format("L")) === 0 &&
                (timelineEvent.event === "COMPETITION" ||
                  (timelineEvent.event === "ROUND" &&
                    !timelineEvent?.data?.isNotScoresSpecific) ||
                  (timelineEvent.event === "ROUND" &&
                    competition?.preferences?.roundWeightage &&
                    timelineEvent?.data?.fieldModified?.[0] ===
                      "roundWeightage") ||
                  (timelineEvent.event === "ROUND" &&
                    competition?.preferences?.roundScores &&
                    timelineEvent?.data?.fieldModified?.[0] ===
                      "adjustedScore") ||
                  timelineEvent.event === "SUBMISSION" ||
                  (timelineEvent.event === "CONTAINER" &&
                    competition?.competitionType === "TEAM") ||
                  timelineEvent.event === "PARTICIPANT" ||
                  timelineEvent.event === "LEADERBOARD" ||
                  timelineEvent.event === "ZOOM") && (
                  <div className="participantDashboardSubHeader">
                    <Typography.Text className="participantDashboardHeading">
                      {moment(timelineEvent?.updatedAt).format("dddd")}
                    </Typography.Text>
                    <Typography.Text className="participantDashboardHeading">
                      {/* {moment(timelineEvent?.updatedAt).format("L")} */}
                      {moment(timelineEvent?.updatedAt).format("DD/MM/YYYY")}
                    </Typography.Text>
                  </div>
                )}

              {/* {dateExists(moment(timelineEvent?.updatedAt).format("L")) ===
                0 && (
                <div className="participantDashboardSubHeader">
                  <Typography.Text className="participantDashboardHeading">
                    {moment(timelineEvent?.updatedAt).format("dddd")}
                  </Typography.Text>
                  <Typography.Text className="participantDashboardHeading">
                    {moment(timelineEvent?.updatedAt).format("DD/MM/YYYY")}
                  </Typography.Text>
                </div>
              )} */}
              {timelineEvent.event === "ZOOM" && (
                <MeetingAlertCard
                  setActiveTabKey={setActiveTabKey}
                  round={timelineEvent?.meeting?.round}
                  meeting={timelineEvent?.zoom}
                  timelineEvent={timelineEvent}
                  competition={competition}
                />
              )}

              {timelineEvent.event === "MEDIA" &&
              !timelineEvent?.data?.isTagged ? (
                <MediaAlertCard
                  setActiveTabKey={setActiveTabKey}
                  round={timelineEvent?.data}
                  media={timelineEvent?.data?.media}
                  timelineEvent={timelineEvent}
                  user={user}
                />
              ) : null}

              {timelineEvent.event === "MEDIA" &&
              timelineEvent?.data?.isTagged &&
              timelineEvent?.data?.timelineEmails?.includes(user?.email) ? (
                <>
                  <MediaTagAlertCard
                    setActiveTabKey={setActiveTabKey}
                    round={timelineEvent?.data?.round}
                    media={timelineEvent?.data?.media}
                    timelineEvent={timelineEvent}
                    user={user}
                  />
                </>
              ) : null}

              {/* {timelineEvent.event === "ZOOM" && (
                <MeetingAlertCard
                  setActiveTabKey={setActiveTabKey}
                  round={timelineEvent?.meeting?.round}
                  meeting={timelineEvent?.zoom}
                  timelineEvent={timelineEvent}
                  competition={competition}
                />
              )} */}

              {timelineEvent.event === "COMPETITION" && (
                <>
                  <CompettitionUpdate
                    scoreContainers={scoreContainers}
                    timelineEvent={timelineEvent}
                    container={container}
                    competition={competition}
                    allContainers={timelineEvent?.data?.containers}
                    placementsData={placementsData}
                  />
                  {timelineEvent?.data?.status === "CONCLUDED" &&
                    (timelineEvent?.data?.containers
                      ?.find(
                        (i) => i?.containerCode === container?.containerCode
                      )
                      ?.users?.find((u) => u?.userCode === user?.userCode)
                      ?.coins ? (
                      <SlamCoinsUpdate
                        user={user}
                        container={container}
                        placementsData={container?.Competition?.placements}
                        points={
                          scoreContainers?.find(
                            (i) => i?.containerCode === container?.containerCode
                          )?.points
                        }
                        containerUser={timelineEvent?.data?.containers
                          ?.find(
                            (i) => i?.containerCode === container?.containerCode
                          )
                          ?.users?.find((u) => u?.userCode === user?.userCode)}
                      />
                    ) : null)}
                </>
              )}

              {timelineEvent.event === "ROUND" &&
                !timelineEvent?.data?.isNotScoresSpecific && (
                  <ScoringUpdate
                    timelineEvent={timelineEvent}
                    setActiveTabKey={setActiveTabKey}
                    competition={competition}
                  />
                )}
              {timelineEvent.event === "ROUND" &&
                competition?.preferences?.roundWeightage &&
                timelineEvent?.data?.fieldModified?.[0] ===
                  "roundWeightage" && (
                  <WeightageUpdate
                    timelineEvent={timelineEvent}
                    setActiveTabKey={setActiveTabKey}
                    competition={competition}
                  />
                )}
              {timelineEvent.event === "ROUND" &&
                competition?.preferences?.roundScores &&
                timelineEvent?.data?.fieldModified?.[0] === "adjustedScore" && (
                  <ScoringUpdate
                    timelineEvent={timelineEvent}
                    setActiveTabKey={setActiveTabKey}
                    competition={competition}
                  />
                )}
              {timelineEvent.event === "SUBMISSION" && (
                <SubmissionUpdate
                  timelineEvent={timelineEvent}
                  setActiveTabKey={setActiveTabKey}
                  setSubmissionSelected={setSubmissionSelected}
                  competition={competition}
                />
              )}
              {timelineEvent.event === "CONTAINER" &&
                competition?.competitionType === "TEAM" && (
                  <div className="participantTimelineBlock">
                    <strong className="time">{`${moment(
                      timelineEvent?.createdAt
                    ).format("LT")}`}</strong>
                    <div className="participantTimelineBox">
                      <div className="participantTimelineBoxLeft">
                        <Typography.Text className="participantTimelineTitle successTitle">
                          Your Team has been added successfully{" "}
                          <DoubleDoneIcon />
                        </Typography.Text>
                      </div>
                      <div className="participantTimelineBoxRight">
                        <Typography.Text className="participantTimelineBoxLink">
                          <span className="participantTimelineBoxLinkText">
                            My Team{" "}
                          </span>
                          <Button
                            className="circleButton"
                            icon={<ArrowLinkIcon />}
                            onClick={() => setActiveTabKey("6")}
                          />
                        </Typography.Text>
                      </div>
                    </div>
                  </div>
                )}
              {timelineEvent.event === "PARTICIPANT" && (
                <ParticipantUpdate
                  timelineEvent={timelineEvent}
                  setActiveTabKey={setActiveTabKey}
                  competition={competition}
                  user={user}
                />
              )}
              {timelineEvent.event === "LEADERBOARD" && (
                <LeaderboardUpdate
                  timelineEvent={timelineEvent}
                  data={timelineEvent?.data}
                  setActiveTabKey={setActiveTabKey}
                  container={container}
                  competition={competition}
                />
              )}
            </div>
          ))}
        </div>

        {/* leaderboard timeline */}
      </div>
    </div>
  );
};

export default Timeline;
