import {
  Avatar,
  Button,
  Card,
  Collapse,
  Dropdown,
  Image,
  Tabs,
  Typography,
} from "antd";
import { Fragment, useEffect, useState } from "react";
import ReactAudioPlayer from "react-audio-player";
import ContentEditable from "react-contenteditable";
import { useSelector } from "react-redux";
import useMediaQuery from "../../../hooks/useMediaQuery";
import {
  getCrewPermissions,
  titleCase,
  weightedScoreCalculator,
} from "../../../utility/common";
import { initialSliderEmojis } from "../../../utility/config";
import {
  ArrowLinkIcon,
  ArrowUpIcon,
  CheckCircleIcon,
  LikeSVGIcon,
} from "../../../utility/iconsLibrary";
import { unscored } from "../../../utility/imageConfig";
import AppNameAvater from "../../AppAvatar/AppNameAvater";
import ReadMore from "../../AppReadMore";
import Carousel from "react-multi-carousel";
import isNumber from "lodash/isNumber";
const { Panel } = Collapse;

const urls = initialSliderEmojis;
const untouchedState = null;

const JudgesFeedbackModule = ({
  round,
  participantSection = false,
  timelineSection = false,
  competition = null,
  showHeader,
  isDeleted,
  setActiveTabKey,
  fieldModified,
  container,
  users = [],
}) => {
  const { role } = useSelector((state) => state.auth.user);
  const userEmail = useSelector((state) => state.auth.user.email);
  const competitionDetails = useSelector((state) => state.competition.current);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const emojiPointsMapper = (points, assessmentCriteria) => {
    const total = round?.Round?.assessmentCriteria?.find(
      (d) => d.label === assessmentCriteria
    );

    if (points === untouchedState) return unscored;

    const pointsPercentage = Math.floor((points / total?.points) * 100);
    if (pointsPercentage >= 0 && pointsPercentage <= 19)
      return initialSliderEmojis[0];
    else if (pointsPercentage >= 20 && pointsPercentage <= 39)
      return initialSliderEmojis[1];
    else if (pointsPercentage >= 40 && pointsPercentage <= 59)
      return initialSliderEmojis[2];
    else if (pointsPercentage >= 60 && pointsPercentage <= 79)
      return initialSliderEmojis[3];
    else if (pointsPercentage >= 80 && pointsPercentage <= 100)
      return initialSliderEmojis[4];
  };

  const crewPermissions = getCrewPermissions(
    competitionDetails?.crew,
    userEmail
  );
  const manageScoring = crewPermissions && crewPermissions?.manageScoring;

  const AssessmentCard = ({
    label,
    points,
    endorse,
    description,
    roundCritera,
  }) => {
    const [isDescription, setDescription] = useState(false);
    return (
      <li key={label}>
        <Typography.Text className="roundStatsReactEmoji">
          <Image
            alt="scoreEmoji"
            preview={false}
            src={emojiPointsMapper(points, label)}
            // src="https://rethink-competitions.s3.amazonaws.com/1667395415018_Group_3198.png"
          />{" "}
          {endorse && <LikeSVGIcon />}
        </Typography.Text>
        <div className="roundStatsReactTextbox">
          <Typography.Text className="roundStatsReactSkill">
            <span className="roundStatsReactSkillTitle">{label}</span>
            {description && (
              <div
                className={`roundDescriptionDropdown ${
                  isDescription && "dropDownOpen"
                }`}
              >
                <Button
                  className="showDescriptionButton"
                  onBlur={() => setDescription(false)}
                  onClick={() => setDescription((prev) => !prev)}
                >
                  {isDescription ? "Read Description" : "Show Description"}
                </Button>
                {isDescription && (
                  <div className="roundDescriptionDropdownContent">
                    {description}
                  </div>
                )}
              </div>
            )}
          </Typography.Text>
          {role !== "CREW"
            ? (!participantSection ||
                competition?.preferences?.roundScores) && (
                <Typography.Text className="roundStatsReactNumber">
                  {`${isNumber(points) ? Number(points).toFixed(3) : 0}/${
                    roundCritera[label]
                  } pts`}
                </Typography.Text>
              )
            : manageScoring
            ? (!participantSection ||
                competition?.preferences?.roundScores) && (
                <Typography.Text className="roundStatsReactNumber">
                  {`${isNumber(points) ? Number(points).toFixed(3) : 0}/${
                    roundCritera[label]
                  } pts`}
                </Typography.Text>
              )
            : null}
        </div>
      </li>
    );
  };
  const IndividualAssessmentCard = ({
    label,
    points,
    endorse,
    description,
    roundCritera,
  }) => {
    const [isDescription, setDescription] = useState(false);
    return (
      <li key={label}>
        <Typography.Text className="roundStatsReactEmoji">
          <Image
            alt="scoreEmoji"
            preview={false}
            src={emojiPointsMapper(points, label)}
            // src="https://rethink-competitions.s3.amazonaws.com/1667395415018_Group_3198.png"
          />{" "}
          {endorse && <LikeSVGIcon />}
        </Typography.Text>
        <div className="roundStatsReactTextbox">
          <Typography.Text className="roundStatsReactSkill">
            <span className="roundStatsReactSkillTitle">{label}</span>
            {description && (
              <div
                className={`roundDescriptionDropdown ${
                  isDescription && "dropDownOpen"
                }`}
              >
                <Button
                  className="showDescriptionButton"
                  onBlur={() => setDescription(false)}
                  onClick={() => setDescription((prev) => !prev)}
                >
                  {isDescription ? "Read Description" : "Show Description"}
                </Button>
                {isDescription && (
                  <div className="roundDescriptionDropdownContent">
                    {description}
                  </div>
                )}
              </div>
            )}
          </Typography.Text>
          {role !== "CREW"
            ? (!participantSection ||
                competition?.preferences?.roundScores) && (
                <Typography.Text className="roundStatsReactNumber">
                  {`${points}/${roundCritera[label]} pts`}
                </Typography.Text>
              )
            : manageScoring
            ? (!participantSection ||
                competition?.preferences?.roundScores) && (
                <Typography.Text className="roundStatsReactNumber">
                  {`${isNumber(points) ? points : 0}/${
                    roundCritera[label]
                  } pts`}
                </Typography.Text>
              )
            : null}
        </div>
      </li>
    );
  };

  const EmojiSection = ({
    assessment,
    roundCritera,
    Judge,
    users,
    screen,
    feedback,
  }) => (
    <ul className="roundStatsReactList">
      {assessment?.filter((a) => !a.points)?.length !== assessment?.length &&
      !!assessment?.length ? (
        !users?.length ? (
          assessment.map(({ label, points, endorse, description }) => {
            // if (points == null)
            //   return (
            //     <div className="roundStatScoresPlaceholder">
            //       <img
            //         src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1684254727706_scoreempty.png"
            //         alt=""
            //       />
            //       <strong className="textPlaceholder">
            //         {!participantSection
            //           ? `${container
            //               ?.split("-")
            //               ?.shift()} was not scored for this Round`
            //           : "You were not scored"}{" "}
            //       </strong>
            //     </div>
            //   );
            // else
            return (
              <>
                <AssessmentCard
                  label={label}
                  points={points}
                  endorse={endorse}
                  description={description}
                  roundCritera={roundCritera}
                />
              </>
            );
          })
        ) : (
          <Tabs className="feedbackCardUpadted" onChange={(e) => {}}>
            {/* <Carousel
              responsive={{
                widescreen: {
                  breakpoint: { max: 3000, min: 1365 },
                  items: 5,
                  paritialVisibilityGutter: 60,
                },
                desktop: {
                  breakpoint: { max: 1365, min: 1023 },
                  items: 4,
                  paritialVisibilityGutter: 60,
                },
                tablet: {
                  breakpoint: { max: 1023, min: 767 },
                  items: 2,
                  paritialVisibilityGutter: 50,
                },
                mobile: {
                  breakpoint: { max: 767, min: 0 },
                  items: 1,
                  paritialVisibilityGutter: 30,
                },
              }}
              autoPlay={false}
            > */}
            <Tabs.TabPane tab={"Team Avg"} key={1}>
            {
              (() => {
                const labelPoints = {};
          
                users.forEach((user) => {
                  user.assessment.forEach(({ label, points }) => {
                    if (points !== null) {
                      if (!labelPoints[label]) {
                        labelPoints[label] = [];
                      }
                      labelPoints[label].push(points);
                    }
                  });
                });
          
                const labelAverages = Object.keys(labelPoints).map((label) => {
                  const pointsArray = labelPoints[label];
                  const avgPoints =
                    pointsArray.reduce((sum, points) => sum + points, 0) /
                    pointsArray.length;
          
                  return { label, avgPoints: avgPoints.toFixed(2) };
                });
                  return (
                    <>
                      {labelAverages.map(({ label, avgPoints }) => (
                        <li key={label}>
                    <Typography.Text className="roundStatsReactEmoji">
                      <Image
                        alt="scoreEmoji"
                        preview={false}
                        src={emojiPointsMapper(avgPoints, label)}
                        // src="https://rethink-competitions.s3.amazonaws.com/1667395415018_Group_3198.png"
                      />{" "}
                    </Typography.Text>
                    <div className="roundStatsReactTextbox">
                      <Typography.Text className="roundStatsReactSkill">
                        <span className="roundStatsReactSkillTitle">{label}</span>
                      </Typography.Text>
                      <Typography.Text className="roundStatsReactNumber">
                              {`${avgPoints}/${roundCritera[label]} pts`}
                            </Typography.Text>
                      </div>
                  </li>
                      ))}
                    </>
                  );
                })() 
              }
            </Tabs.TabPane>

            {users?.map((item, i) => {
              // const assessment = item?.assessment?.find(
              //   (a) => a?.label === label
              // );
              return (
                <Tabs.TabPane
                  tab={`${item?.firstName ? item?.firstName : ""} ${
                    item?.lastName ? item?.lastName : ""
                  }`}
                  key={i + 2}
                >
                  {item?.assessment.map(
                    ({ label, points, endorse, description }) => {
                      return (
                        <AssessmentCard
                          label={label}
                          points={points}
                          endorse={endorse}
                          description={description}
                          roundCritera={roundCritera}
                        />
                      );
                    }
                  )}
                  {item?.feedback && item?.feedback.text && (
                    <>
                      {/* <Divider plain className="border-top-2 border-black" /> */}
                      <div className="roundStatsBlockFeedback ">
                        <div className="roundStatsBlockFeedbackTitle">
                          <Image
                            preview={false}
                            alt="feedback image"
                            src={
                              "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1667405583042_image_387.png"
                            }
                          />
                          <Typography.Text>Feedback</Typography.Text>
                        </div>
                        {item?.feedback && item?.feedback.audio && (
                          <div className="feedbackAudioPlayer">
                            <ReactAudioPlayer
                              src={item?.feedback.audio}
                              autoPlay={false}
                              controls
                            />
                            {/* <audio
                    // style={{
                    //   width: "80%",
                    //   display: "inline-block",
                    //   marginTop: "1rem",
                    // }}
                    src={feedback.audio}
                    controls
                    // className="no-time-display"
                  /> */}
                          </div>
                        )}
                        <Typography.Paragraph className="roundStatsBlockText">
                          <ReadMore>{item?.feedback.text || ""}</ReadMore>
                        </Typography.Paragraph>
                      </div>
                    </>
                  )}
                </Tabs.TabPane>
              );
            })}
            {/* </Carousel> */}
          </Tabs>
        )
      ) : (
        // For mobile individual nested tab system
        // <Collapse>
        //   {users?.map((user, j) => {
        //     const totalScore = user?.assessment?.reduce(function (
        //       accumulator,
        //       currentValue
        //     ) {
        //       return accumulator + currentValue?.points;
        //     },
        //     0);

        //     return (
        //       <Collapse.Panel
        //         header={
        //           <>
        //             <Typography.Text className="roundStatsName">
        //               {/* {judgesList?.find(
        //                 (item) => item?.judgeCode == judgeCode
        //               )?.verified ? (
        //                 <>
        //                   <Avatar
        //                     className="likedin-icon"
        //                     src={
        //                       "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1684869022533_Vector.svg"
        //                     }
        //                     alt="img"
        //                   />
        //                   <Avatar src={Judge?.imageURL} alt="img" />
        //                 </>
        //               ) : (
        //                 <AppNameAvater
        //                   user={{
        //                     firstName: Judge?.firstName,
        //                     lastName: Judge?.lastName,
        //                   }}
        //                 />
        //               )} */}
        //               <AppNameAvater
        //                 user={{
        //                   firstName: user?.firstName,
        //                   lastName: user?.lastName,
        //                 }}
        //               />
        //               <div className="roundStatsTextbox">
        //                 <span className="roundStatsNameTitle">
        //                   {`${user?.firstName} ${
        //                     user?.lastName ? user?.lastName : ""
        //                   }`}
        //                 </span>
        //                 {role !== "CREW"
        //                   ? (!participantSection ||
        //                       competition?.preferences?.roundScores) && (
        //                       <Typography.Text className="roundStatsPoints">
        //                         {totalScore} pts
        //                       </Typography.Text>
        //                     )
        //                   : manageScoring
        //                   ? (!participantSection ||
        //                       competition?.preferences?.roundScores) && (
        //                       <Typography.Text className="roundStatsPoints">
        //                         {totalScore} pts
        //                       </Typography.Text>
        //                     )
        //                   : null}
        //               </div>
        //             </Typography.Text>
        //             <div className="hiddenMobile">
        //               {role !== "CREW"
        //                 ? (!participantSection ||
        //                     competition?.preferences?.roundScores) && (
        //                     <Typography.Text className="roundStatsPoints">
        //                       {totalScore} pts
        //                     </Typography.Text>
        //                   )
        //                 : manageScoring
        //                 ? (!participantSection ||
        //                     competition?.preferences?.roundScores) && (
        //                     <Typography.Text className="roundStatsPoints">
        //                       {totalScore} pts
        //                     </Typography.Text>
        //                   )
        //                 : null}
        //             </div>
        //           </>
        //         }
        //       >
        //         {user?.assessment?.map(({ label, points, endorse }) => (
        //           <AssessmentCard
        //             label={label}
        //             points={points}
        //             endorse={endorse}
        //             //  description={description}
        //             roundCritera={roundCritera}
        //           />
        //         ))}
        //       </Collapse.Panel>
        //     );
        //   })}
        // </Collapse>

        <div className="roundStatScoresPlaceholder">
          <img
            src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1684254727706_scoreempty.png"
            alt=""
          />
          <strong className="textPlaceholder">
            {!participantSection
              ? `${container
                  ?.split("-")
                  ?.shift()} was not scored for this Round`
              : "You were not scored"}{" "}
          </strong>
        </div>
      )}
    </ul>
  );
  const [roundCritera, setRoundCriteria] = useState({});
  const allRounds = useSelector((state) => state.competition?.allRounds);
  const [judgesList, setJudgesList] = useState([]);
  useEffect(() => {
    const Judges = allRounds?.find(
      (item) => item?.roundCode === round?.roundCode
    );
    setJudgesList(Judges?.Judges);
  }, [allRounds]);

  const { roundScore, Round } = round;
  const isSubmittedByJudge =
    roundScore?.length > 0 &&
    roundScore?.filter(({ submit }) => submit === true).length;

  useEffect(() => {
    if (round && round?.Round && round?.Round?.assessmentCriteria) {
      const criteriaObj = {};
      round?.Round?.assessmentCriteria?.forEach(({ label, points }) => {
        criteriaObj[label] = points;
      });

      setRoundCriteria({ ...criteriaObj });
    }
  }, [round && round.Round && round.Round.assessmentCriteria]);

  const Judges = allRounds?.find(
    (item) => item?.roundCode === round?.roundCode
  );

  const totalWeightedScore = () => {
    return Number(
      weightedScoreCalculator(
        roundScore
          ?.filter(({ submit }) => submit === true)
          ?.map((r) => ({
            ...r,
            assessment: r.assessment.filter(({ points }) => points !== null),
          }))
          .filter((v) => v.assessment.length),
        participantSection && competitionDetails?.preferences?.roundWeightage
          ? Round?.roundWeightage
          : !participantSection
          ? Round?.roundWeightage
          : 100
      )
    );
  };
  const WeightedScore = () => {
    return (
      <Typography.Text className="totalStatsBlockTitlePoints">
        <>
          <span className="totalPoints">
            {/* Weighted Avg. */}
            {roundScore?.length > 1
              ? competitionDetails?.preferences?.roundWeightage
                ? "Weighted Average"
                : "Total Average"
              : competitionDetails?.preferences?.roundWeightage
              ? "Weighted total"
              : "Total"}
            {!!round?.adjustedScore && (
              <Typography.Text
                className={`extraPoints ${
                  round?.adjustedScore < 0 ? "negative" : ""
                }`}
              >
                {`${
                  round?.adjustedScore < 0
                    ? round?.adjustedScore?.toFixed(2)
                    : `+${Number(
                        (round?.adjustedScore)
                      )?.toFixed(2)}`
                }`}
              </Typography.Text>
            )}
          </span>
          <div className="totalPointsText">
            {parseFloat(totalWeightedScore()) !== 0 ? (
              <>
                {parseFloat(
                  round?.adjustedScore
                    ? (
                        Number(
                          (round?.adjustedScore)
                        ) + totalWeightedScore()
                      )?.toFixed(2)
                    : totalWeightedScore()?.toFixed(2)
                )}
                /{" "}
                <strong>
                  {((participantSection
                    ? competitionDetails?.preferences?.roundWeightage
                      ? Number(round?.Round?.roundWeightage) || 100
                      : 100
                    : Number(round?.Round?.roundWeightage)) *
                    Number(round?.Round?.totalPoints)) /
                    100}
                  {/* <sub>%</sub> */}{" "}
                </strong>
                <span className="pts">pts</span>
              </>
            ) : (
              "N/A"
            )}
            {/* {totalScoredPoints}/{totalPoints} pts */}
          </div>
        </>
      </Typography.Text>
    );
  };

  if (!isSubmittedByJudge)
    return (
      <></>
      // <div className="competitionPlaceholderBlock">
      //   <Image
      //     preview={false}
      //     width={200}
      //     height={200}
      //     alt="thumbnail"
      //     src={CONTAINER_SCORING_EMPTY_STATE}
      //   />
      //   <Typography.Text>
      //     The participant {"hasn't"} been scored in any round
      //   </Typography.Text>
      // </div>
    );

  const RoundScoreDetails = ({
    assessment,
    roundCritera,
    feedback,
    notes,
    participantSection,
    screen,
    Judge,
    users,
  }) => {
    const handlePlayClick = (aud) => {
      const aa = new Audio(aud.audio);
      aa.play();
    };

    return (
      <div>
        <EmojiSection
          Judge={Judge}
          assessment={assessment}
          roundCritera={roundCritera}
          screen={screen}
          users={users}
          feedback={feedback}
        />

        {!users?.length && feedback && feedback.text && (
          <>
            {/* <Divider plain className="border-top-2 border-black" /> */}
            <div className="roundStatsBlockFeedback ">
              <div className="roundStatsBlockFeedbackTitle">
                <Image
                  preview={false}
                  alt="feedback image"
                  src={
                    "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1667405583042_image_387.png"
                  }
                />
                <Typography.Text>Feedback</Typography.Text>
              </div>
              {feedback && feedback.audio && (
                <div className="feedbackAudioPlayer">
                  <ReactAudioPlayer
                    src={feedback.audio}
                    autoPlay={false}
                    controls
                  />
                  {/* <audio
                    // style={{
                    //   width: "80%",
                    //   display: "inline-block",
                    //   marginTop: "1rem",
                    // }}
                    src={feedback.audio}
                    controls
                    // className="no-time-display"
                  /> */}
                </div>
              )}
              <Typography.Paragraph className="roundStatsBlockText">
                <ReadMore>{feedback.text || ""}</ReadMore>
              </Typography.Paragraph>
            </div>
          </>
        )}

        {/* <button className="ant-btn ant-btn-primary" onClick={() => handlePlayClick(feedback)}>
          play voice
        </button> */}

        {!participantSection &&
          notes &&
          notes?.replaceAll("<li><br></li>", "") !== "" && (
            <>
              {/* <Divider plain className="border-top-2 border-black" /> */}
              <div className="roundStatsBlockFeedback">
                <div className="roundStatsBlockFeedbackTitle">
                  <Image
                    preview={false}
                    alt="feedback image"
                    style={{ maxWidth: "18px" }}
                    src={
                      "https://rethink-competitions.s3.amazonaws.com/1667492414987_notes.png"
                    }
                  />
                  <Typography.Text>Notes</Typography.Text>
                </div>
                {/* <ul dangerouslySetInnerHTML={{ __html: notes }} /> */}
                <ContentEditable
                  //  innerRef={contentEditable}
                  // html={notes?.replaceAll("<li><br></li>", "")}
                  html={notes}
                  disabled={true}
                  // onChange={handleChange}
                  tagName="ul"
                />
              </div>
            </>
          )}
        {!participantSection && role !== "CREW" ? (
          <div className="mobile-weighted-score hiddenMobile">
            <WeightedScore />
          </div>
        ) : manageScoring ? (
          <div className="mobile-weighted-score hiddenMobile">
            <WeightedScore />
          </div>
        ) : null}

        {participantSection &&
        competition?.preferences?.roundScores &&
        (screen === "desktop" || screen === "mobile") &&
        role !== "CREW" ? (
          <div className="mobile-weighted-score hiddenMobile">
            <WeightedScore />
          </div>
        ) : manageScoring ? (
          <div className="mobile-weighted-score hiddenMobile">
            {/* <WeightedScore /> */}
          </div>
        ) : null}
      </div>
    );
  };

  // let showContainer = [];
  // roundScore?.forEach((v) => {
  //   showContainer = [
  //     ...showContainer,
  //     v?.assessment?.filter(({ points }) => points !== null),
  //   ];
  // });

  return (
    // !!showContainer.length &&
    // !!showContainer[0].length &&
    <Card className="roundStatsBlock">
      {showHeader && (
        <div className="participantDashboardScoresSubHeader">
          {/* {!isMobile && ( */}
          <>
            <div className="participantDashboardScoresSubHeaderwrapper">
              <div className="timelineScoreCardHeadTop">
                <div className="flex items-center space-x-3 participantDashboardScoresSubHeaderInfo">
                  <Avatar
                    src={
                      round?.Round?.imageURL &&
                      !round?.Round?.imageURL?.includes("https://avataaars.io/")
                        ? round?.Round?.imageURL
                        : "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                    }
                  />
                  {round?.Round?.submissionsSettings?.brand?.logo ? (
                    <Avatar
                      className="brandLogoImage"
                      src={round?.Round?.submissionsSettings?.brand?.logo}
                    />
                  ) : null}
                  {}
                  <Typography.Text className="participantTimelineTitle">
                    {fieldModified?.[0] !== "roundWeightage"
                      ? !roundScore
                        ? isDeleted
                          ? `${round?.Round?.roundName} has been deleted`
                          : `You were not scored for ${round?.Round?.roundName}`
                        : `${round?.Round?.roundName} ${
                            fieldModified?.[0] === "adjustedScore"
                              ? "adjusted"
                              : ""
                          } scores have been updated`
                      : `${round?.Round?.roundName}'s Weightage have been updated`}
                  </Typography.Text>
                  {/* <Typography.Text className="participantDashboardRoundTitle">
                      {round?.Round?.roundName}
                    </Typography.Text> */}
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
              </div>
              {/* <div className="timelineScoreCardHeadBottom">
                <ul className="participantDashboardRoundStatus">
                  {competition?.preferences?.roundScores ? (
                    <li>
                      <Typography.Text className="participantDashboardRoundStatusText">
                        Max Points{" "}
                        <strong>
                          {round?.Round?.totalPoints || round?.Round?.maxPoints}
                          <sub>pts</sub>
                        </strong>
                      </Typography.Text>
                    </li>
                  ) : (
                    <div />
                  )}

                  {competition?.preferences?.roundWeightage ? (
                    <li>
                      <Typography.Text className="participantDashboardRoundStatusText">
                        Weightage{" "}
                        <strong>
                          {round?.Round?.roundWeightage}
                          <sub>%</sub>
                        </strong>
                      </Typography.Text>
                    </li>
                  ) : (
                    <div />
                  )}
                </ul>
              </div> */}
            </div>
          </>
          {/* // )} */}
        </div>
      )}
      {!showHeader && (
        <div className="roundStatsBlockTitle">
          {role === "CREW" ? (
            <div className="roundStatsParent">
              <Avatar
                src={
                  round?.Round?.imageURL &&
                  !round?.Round?.imageURL?.includes("https://avataaars.io/")
                    ? round?.Round?.imageURL
                    : "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                }
              />
              {round?.Round?.submissionsSettings?.brand?.logo ? (
                <Avatar
                  className="brandLogoImage"
                  src={round?.Round?.submissionsSettings?.brand?.logo}
                />
              ) : null}
              <Typography.Title className="has-space">
                {titleCase(Round?.roundName)}{" "}
              </Typography.Title>
            </div>
          ) : (
            <div className="roundStatsParent">
              <Avatar
                src={
                  round?.Round?.imageURL &&
                  !round?.Round?.imageURL?.includes("https://avataaars.io/")
                    ? round?.Round?.imageURL
                    : "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                }
              />
              {round?.Round?.submissionsSettings?.brand?.logo ? (
                <Avatar
                  className="brandLogoImage"
                  src={round?.Round?.submissionsSettings?.brand?.logo}
                />
              ) : null}

              <Typography.Title>
                {`${titleCase(Round?.roundName)}`}
              </Typography.Title>
            </div>
          )}
          {/* {role !== "CREW"
            ? (!participantSection ||
                competition?.preferences?.roundScores) && (
                <Typography.Title className="roundStatsBlockTitlePoints">
                  {Round?.roundWeightage}%
                </Typography.Title>
              )
            : manageScoring
            ? (!participantSection ||
                competition?.preferences?.roundScores) && (
                <Typography.Title className="roundStatsBlockTitlePoints">
                  {Round?.roundWeightage}%
                </Typography.Title>
              )
            : null} */}
        </div>
      )}

      {(participantSection && !timelineSection) || !participantSection ? (
        !isMobile ? (
          <>
            <div className="roundStatsScoringInfoWrapper">
              <div className="scoreJudgeTag">
                <div className="scoreJudgeIcon">
                  <img src="https://rethink-competitions.s3.amazonaws.com/1684838689671_image_363_1.png" />
                </div>
                <label>Judges</label>
              </div>
              <div className="roundStatsScoringInfo">
                <Typography.Text className="participantDashboardRoundStatusText">
                  Total Points{" "}
                  <strong>
                    {Round?.totalPoints}
                    <sub>pts</sub>
                  </strong>
                </Typography.Text>
                {role !== "CREW"
                  ? (!participantSection ||
                      competition?.preferences?.roundScores) && (
                      <Typography.Text className="participantDashboardRoundStatusText">
                        Weightage{" "}
                        <strong>
                          {Round?.roundWeightage}
                          <sub>%</sub>
                        </strong>
                      </Typography.Text>
                    )
                  : manageScoring
                  ? (!participantSection ||
                      competition?.preferences?.roundScores) && (
                      <Typography.Text className="participantDashboardRoundStatusText">
                        Weightage{" "}
                        <strong>
                          {Round?.roundWeightage}
                          <sub>%</sub>
                        </strong>
                      </Typography.Text>
                    )
                  : null}
              </div>
            </div>
            <Tabs tabPosition={"left"}>

            {console.log("Dhah",roundScore)}
              {roundScore &&
                roundScore.length &&
                roundScore.map(
                  ({
                    Judge,
                    judgeCode,
                    submit,
                    feedback,
                    assessment,
                    notes,
                    users,
                  }) => {
                    console.log("Dhah",roundScore)

                    let totalJudgePoints = 0;
                    const labelPoints = {};

// Check if the `users` array is empty
if (users.length === 0) {
  // If `users` is empty, use the `assessment` array directly
  assessment.forEach(({ label, points }) => {
    if (points !== null) {
      if (!labelPoints[label]) {
        labelPoints[label] = [];
      }
      labelPoints[label].push(points);
    }
  });
} else {
  // If `users` array is not empty, use the assessments from each user
  users.forEach((user) => {
    user.assessment.forEach(({ label, points }) => {
      if (points !== null) {
        if (!labelPoints[label]) {
          labelPoints[label] = [];
        }
        labelPoints[label].push(points);
      }
    });
  });
}

// Step 2: Calculate the average points for each label
const labelAverages = Object.keys(labelPoints).map((label) => {
  const pointsArray = labelPoints[label];
  const avgPoints =
    pointsArray.reduce((sum, points) => sum + points, 0) / pointsArray.length;

  return { label, avgPoints: parseFloat(avgPoints.toFixed(2)) };
});

// Step 3: Calculate the total of all avgPoints
 totalJudgePoints = labelAverages.reduce((total, { avgPoints }) => total + avgPoints, 0);

// Log results (for debugging or further use)
console.log("Label Averages:", labelAverages);
console.log("Total Judge Points:", totalJudgePoints);

                    if (!submit) return null;
                    else
                      return (
                        <Tabs.TabPane
                          key={judgeCode}
                          tab={
                            <>
                              <Typography.Text className="roundStatsName">
                                {Judge?.imageURL ? (
                                  <>
                                    <div className="avata-image-holder">
                                      {/* {Judge?.verified && (
                                        <Avatar
                                          className="likedin-icon"
                                          src={
                                            "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1684869022533_Vector.svg"
                                          }
                                          alt="img"
                                        />
                                      )} */}

                                      {Judge?.portfolio_link ? (
                                        <span
                                          onClick={() =>
                                            window.open(
                                              `${Judge?.portfolio_link}`,
                                              "_blank"
                                            )
                                          }
                                          className="tick-icon"
                                        >
                                          <ArrowUpIcon />
                                        </span>
                                      ) : null}
                                      <Avatar src={Judge?.imageURL} alt="img" />
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    {/* {Judge?.verified && (
                                      <Avatar
                                        src={
                                          "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1681843182047_linkedinin.svg"
                                        }
                                        alt="img"
                                      />
                                    )} */}
                                    {Judge?.portfolio_link ? (
                                      <span
                                        onClick={() =>
                                          window.open(
                                            `${Judge?.portfolio_link}`,
                                            "_blank"
                                          )
                                        }
                                        className="tick-icon"
                                      >
                                        <ArrowUpIcon />
                                      </span>
                                    ) : null}
                                    <AppNameAvater
                                      user={{
                                        firstName: Judge?.firstName,
                                        lastName: Judge?.lastName,
                                      }}
                                    />
                                  </>
                                )}
                                {Judge?.verified && (
                                  <CheckCircleIcon className="verified-icon" />
                                  // <Avatar
                                  //   className="likedin-icon"
                                  //   src={
                                  //     "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1681843182047_linkedinin.svg"
                                  //   }
                                  //   alt="img"
                                  // />
                                )}
                                {`${Judge?.firstName} 
                                ${Judge?.lastName ? Judge?.lastName : ""}`}
                              </Typography.Text>
                              {role !== "CREW"
                                ? (!participantSection ||
                                    competition?.preferences?.roundScores) && (
                                    <Typography.Text className="roundStatsPoints">
                                      {totalJudgePoints !== 0
                                        ? `${Number(totalJudgePoints).toFixed(
                                            3
                                          )} pts`
                                        : "N/A"}
                                    </Typography.Text>
                                  )
                                : manageScoring
                                ? (!participantSection ||
                                    competition?.preferences?.roundScores) && (
                                    <Typography.Text className="roundStatsPoints">
                                      {totalJudgePoints !== 0
                                        ? `${Number(totalJudgePoints).toFixed(
                                            3
                                          )} pts`
                                        : "N/A"}
                                    </Typography.Text>
                                  )
                                : null}

                              {Judge?.description ? (
                                <div className="card-description">
                                  {Judge?.description}
                                </div>
                              ) : null}
                            </>
                          }
                        >
                          <RoundScoreDetails
                            assessment={assessment}
                            feedback={feedback}
                            notes={notes}
                            participantSection={participantSection}
                            roundCritera={roundCritera}
                            screen={"desktop"}
                            Judge={Judge}
                            users={users}
                          />
                        </Tabs.TabPane>
                      );
                  }
                )}
            </Tabs>
          </>
        ) : (
          <div className="participantDashboardScoresAccordion">
            <div className="participantDashboardScoresAccordionTotal">
              <div className="mobile-weighted-score">
                {competition?.preferences?.roundScores && <WeightedScore />}
              </div>
            </div>
            {/* <Collapse defaultActiveKey={0}> */}

            <Collapse>
              {roundScore &&
                roundScore.length &&
                roundScore.map(
                  (
                    {
                      Judge,
                      judgeCode,
                      submit,
                      users,
                      feedback,
                      assessment,
                      notes,
                    },
                    i
                  ) => {
                    let totalJudgePoints = 0;
                    assessment.forEach(
                      ({ points }) => (totalJudgePoints += points)
                    );

                    if (!submit || !assessment.find((v) => v.points !== null))
                      return null;
                    else if (!users?.length)
                      return (
                        <Panel
                          key={i}
                          header={
                            <>
                              <Typography.Text className="roundStatsName">
                                <div className="avata-image-holder">
                                  {Judge?.imageURL ? (
                                    <Avatar src={Judge?.imageURL} />
                                  ) : (
                                    <AppNameAvater
                                      user={{
                                        firstName: Judge?.firstName,
                                        lastName: Judge?.lastName,
                                      }}
                                    />
                                  )}
                                  {Judge?.portfolio_link ? (
                                    <span
                                      onClick={() =>
                                        window.open(
                                          `${Judge?.portfolio_link}`,
                                          "_blank"
                                        )
                                      }
                                      className="tick-icon"
                                    >
                                      <ArrowUpIcon />
                                    </span>
                                  ) : null}
                                </div>
                                <div className="roundStatsTextbox">
                                  <span className="roundStatsNameTitle">
                                    {Judge?.verified && (
                                      <CheckCircleIcon className="verified-icon" />
                                      // <Avatar
                                      //   className="likedin-icon"
                                      //   src={
                                      //     "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1681843182047_linkedinin.svg"
                                      //   }
                                      //   alt="img"
                                      // />
                                    )}{" "}
                                    {`${Judge?.firstName} ${
                                      Judge?.lastName ? Judge?.lastName : ""
                                    }`}
                                  </span>
                                  {role !== "CREW"
                                    ? (!participantSection ||
                                        competition?.preferences
                                          ?.roundScores) && (
                                        <Typography.Text className="roundStatsPoints">
                                          {totalJudgePoints} pts
                                        </Typography.Text>
                                      )
                                    : manageScoring
                                    ? (!participantSection ||
                                        competition?.preferences
                                          ?.roundScores) && (
                                        <Typography.Text className="roundStatsPoints">
                                          {totalJudgePoints} pts
                                        </Typography.Text>
                                      )
                                    : null}
                                </div>
                              </Typography.Text>
                              <div className="hiddenMobile">
                                {role !== "CREW"
                                  ? (!participantSection ||
                                      competition?.preferences
                                        ?.roundScores) && (
                                      <Typography.Text className="roundStatsPoints">
                                        {totalJudgePoints} pts
                                      </Typography.Text>
                                    )
                                  : manageScoring
                                  ? (!participantSection ||
                                      competition?.preferences
                                        ?.roundScores) && (
                                      <Typography.Text className="roundStatsPoints">
                                        {totalJudgePoints} pts
                                      </Typography.Text>
                                    )
                                  : null}
                              </div>
                            </>
                          }
                        >
                          <RoundScoreDetails
                            assessment={assessment}
                            feedback={feedback}
                            notes={notes}
                            participantSection={participantSection}
                            roundCritera={roundCritera}
                            screen={"mobile"}
                          />
                        </Panel>
                      );
                    else
                      return (
                        <Panel
                          key={i}
                          header={
                            <>
                              <Typography.Text className="roundStatsName">
                                <div className="avata-image-holder">
                                  {Judge?.imageURL ? (
                                    <Avatar src={Judge?.imageURL} />
                                  ) : (
                                    <AppNameAvater
                                      user={{
                                        firstName: Judge?.firstName,
                                        lastName: Judge?.lastName,
                                      }}
                                    />
                                  )}
                                  {Judge?.portfolio_link ? (
                                    <span
                                      onClick={() =>
                                        window.open(
                                          `${Judge?.portfolio_link}`,
                                          "_blank"
                                        )
                                      }
                                      className="tick-icon"
                                    >
                                      <ArrowUpIcon />
                                    </span>
                                  ) : null}
                                </div>
                                <div className="roundStatsTextbox">
                                  <span className="roundStatsNameTitle">
                                    {Judge?.verified ? (
                                      <Avatar
                                        className="likedin-icon"
                                        src={
                                          "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1684869022533_Vector.svg"
                                        }
                                        alt="img"
                                      />
                                    ) : null}
                                    {`${Judge?.firstName} ${
                                      Judge?.lastName ? Judge?.lastName : ""
                                    }`}
                                  </span>
                                  {role !== "CREW"
                                    ? (!participantSection ||
                                        competition?.preferences
                                          ?.roundScores) && (
                                        <Typography.Text className="roundStatsPoints">
                                          {totalJudgePoints} pts
                                        </Typography.Text>
                                      )
                                    : manageScoring
                                    ? (!participantSection ||
                                        competition?.preferences
                                          ?.roundScores) && (
                                        <Typography.Text className="roundStatsPoints">
                                          {totalJudgePoints} pts
                                        </Typography.Text>
                                      )
                                    : null}
                                </div>
                              </Typography.Text>
                              <div className="hiddenMobile">
                                {role !== "CREW"
                                  ? (!participantSection ||
                                      competition?.preferences
                                        ?.roundScores) && (
                                      <Typography.Text className="roundStatsPoints">
                                        {totalJudgePoints} pts
                                      </Typography.Text>
                                    )
                                  : manageScoring
                                  ? (!participantSection ||
                                      competition?.preferences
                                        ?.roundScores) && (
                                      <Typography.Text className="roundStatsPoints">
                                        {totalJudgePoints} pts
                                      </Typography.Text>
                                    )
                                  : null}
                              </div>
                            </>
                          }
                        >
                          {/* {users?.map((user, j) => {
                            return (
                              <div>
                                <Panel
                                  key={j}
                                  header={
                                    <>
                                      <Typography.Text className="roundStatsName">
                                       
                                        <AppNameAvater
                                          user={{
                                            firstName: user?.firstName,
                                            lastName: user?.lastName,
                                          }}
                                        />
                                        <div className="roundStatsTextbox">
                                          <span className="roundStatsNameTitle">
                                            {`${user?.firstName} ${
                                              user?.lastName
                                                ? user?.lastName
                                                : ""
                                            }`}
                                          </span>
                                          {role !== "CREW"
                                            ? (!participantSection ||
                                                competition?.preferences
                                                  ?.roundScores) && (
                                                <Typography.Text className="roundStatsPoints">
                                                  {totalJudgePoints} pts
                                                </Typography.Text>
                                              )
                                            : manageScoring
                                            ? (!participantSection ||
                                                competition?.preferences
                                                  ?.roundScores) && (
                                                <Typography.Text className="roundStatsPoints">
                                                  {totalJudgePoints} pts
                                                </Typography.Text>
                                              )
                                            : null}
                                        </div>
                                      </Typography.Text>
                                      <div className="hiddenMobile">
                                        {role !== "CREW"
                                          ? (!participantSection ||
                                              competition?.preferences
                                                ?.roundScores) && (
                                              <Typography.Text className="roundStatsPoints">
                                                {totalJudgePoints} pts
                                              </Typography.Text>
                                            )
                                          : manageScoring
                                          ? (!participantSection ||
                                              competition?.preferences
                                                ?.roundScores) && (
                                              <Typography.Text className="roundStatsPoints">
                                                {totalJudgePoints} pts
                                              </Typography.Text>
                                            )
                                          : null}
                                      </div>
                                    </>
                                  }
                                >
                                  <RoundScoreDetails
                                    assessment={user?.assessment}
                                    feedback={user?.feedback}
                                    notes={notes}
                                    participantSection={participantSection}
                                    roundCritera={roundCritera}
                                    screen={"mobile"}
                                  />
                                </Panel>
                              </div>
                            );
                          })} */}
                          <RoundScoreDetails
                            assessment={assessment}
                            feedback={feedback}
                            notes={notes}
                            participantSection={participantSection}
                            roundCritera={roundCritera}
                            screen={"mobile"}
                            users={users}
                          />
                        </Panel>
                      );
                  }
                )}
            </Collapse>
          </div>
        )
      ) : null}
    </Card>
  );
};

export default JudgesFeedbackModule;
