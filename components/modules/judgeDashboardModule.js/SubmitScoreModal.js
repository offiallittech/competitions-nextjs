import { ArrowUpOutlined } from "@ant-design/icons";
import {
  Avatar,
  Button,
  Col,
  Collapse,
  Divider,
  Image,
  Input,
  Modal,
  Row,
  Typography,
} from "antd";
import React, { useEffect, useState } from "react";
import {
  ArrowBackIcon,
  CrossIcon,
  LikeSVGIcon,
  RevertIcon,
} from "../../../utility/iconsLibrary";
import {
  container,
  forgetImage,
  iconLoading,
} from "../../../utility/imageConfig";
import AppNameAvater from "../../AppAvatar/AppNameAvater";
import { list } from "postcss";

let participantsOrTeams = "participants";
let notScoredConstant = null;
let maxScoreConstant = 999999999999;

const isAbandon = (str) => str && str.toUpperCase() === "ABANDON";
const isRelease = (str) => str && str.toUpperCase() === "RELEASE";

const NotScoredModal = ({
  containers,
  handleContainerClick,
  setIsReleaseScoresVisible,
  hideModal,
  setReleaseScreen,
}) => {
  useEffect(() => {
    setReleaseScreen(0);
  }, []);
  const numContainers = containers.length;
  let containersList = "";
  let headingText = "";
  let subHeadingText = "";

  if (numContainers === 1) {
    const container = containers[0];
    const notScoredCriterias = container.assessment.filter(
      (criteria) => criteria.points === notScoredConstant
    );

    if (notScoredCriterias.length === 1) {
      const notScoredCriteria = notScoredCriterias[0];
      headingText = `${container.containerName} has not been scored for criteria ${notScoredCriteria.label}.`;
      subHeadingText = `Scores for this criteria will be considered as 0pts.`;
    } else {
      headingText = `${container.containerName} has not been scored.`;
      subHeadingText = `Scores will be considered as 0 pts for criteria that have not been marked if you choose to Submit Scores.`;
    }
  } else if (numContainers <= 3) {
    headingText = `Hey looks like you forgot to score few of the ${participantsOrTeams}.`;
    subHeadingText = `These ${participantsOrTeams} will be given 0 pts for criteria that have not been marked if you choose to Submit Scores.`;
  } else {
    headingText = `Hey looks like you forgot to score ${numContainers} ${participantsOrTeams}.`;
    subHeadingText = `These ${participantsOrTeams} will be given 0 pts for criteria that have not been marked if you choose to Submit Scores`;
  }

  if (numContainers <= 3) {
    containersList = containers.map((container, index) => (
      <>
        <Col
          className="mx-0 competitionScoringItem"
          span={24}
          style={{
            cursor: "pointer",
          }}
          key={container.containerCode}
          onClick={() => handleContainerClick(container.containerCode)}
        >
          <div className="competitionScoringItemHolder">
            {container.emojiObject ? (
              <p
                className="competitionScoringItemEmoji"
                style={{ fontSize: "1.5rem" }}
              >
                {container.emojiObject.emoji}
              </p>
            ) : (
              <Image
                src={container.imageURL}
                preview={false}
                width={50}
                heigth={50}
                alt="img"
              />
            )}
            <Typography.Text
              className="teamName"
              style={{ marginLeft: ".5rem" }}
            >
              {container.containerName}
            </Typography.Text>
          </div>
        </Col>
        {index !== numContainers - 1 && (
          <Divider className="competitionScoringItemSeprator" />
        )}
      </>
    ));
  } else {
    containersList = (
      <Col className="mx-0 forgotScoreModalImageGroup" span={24}>
        <Avatar.Group
          maxCount={3}
          size="large"
          maxStyle={{ color: "#000", backgroundColor: "#fff" }}
        >
          {containers.map((container) => (
            <Avatar
              src={
                container.emojiObject
                  ? container.emojiObject.emoji
                  : container.imageURL
              }
              key={container.containerCode}
            />
          ))}
        </Avatar.Group>
      </Col>
    );
  }

  return (
    <Row justify="left">
      <Col className="mx-0" span={24}>
        <div className="forgotScoreModalImage">
          <Image preview={false} src={forgetImage} alt="notScored" />
        </div>
        <Typography.Title>{headingText}</Typography.Title>
      </Col>
      <Col className="mx-0" span={24}>
        <Typography.Text className="forgotScoreModalText">
          {subHeadingText}
        </Typography.Text>
      </Col>
      {containersList}
      <Col
        className="forgotScoreModalFooterButton w-100"
        // xs={{ offset: 6 }}
        // md={{ offset: 8 }}
      >
        <Button type="primary" onClick={hideModal}>
          Continue Judging
        </Button>
      </Col>
      <Col
        className="forgotScoreModalFooterButton w-100"
        // xs={{ offset: 6 }}
        // md={{ offset: 8 }}
      >
        <Button
          type="primary"
          className="outline"
          onClick={() => setIsReleaseScoresVisible(true)}
        >
          Next
        </Button>
      </Col>
    </Row>
  );
};

const ReleaseScoresModal = ({
  containers,
  abandon,
  onSubmit,
  sessionTimer,
  maxPoints,
  withinTopThreeRank,
  hideModal,
  setReleaseScreen,
}) => {
  useEffect(() => {
    setReleaseScreen(0);
  }, []);
  const [value, setValue] = useState("");
  const [isRankListVisible, setIsRankListVisible] = useState(false);
  const releaseText = <span style={{ color: "#6808FE" }}>RELEASE</span>;
  function removeDuplicates(arr) {
    const seen = new Set();
    return arr.filter((obj) => {
      if (seen.has(obj.rank)) {
        return false;
      }
      seen.add(obj.rank);
      return true;
    });
  }

  // Remove duplicates based on the "rank" property
  const uniqueData = removeDuplicates(containers);
  const numContainers = uniqueData.length;

  if (isRankListVisible)
    return (
      <Row className="releaseModalScoresBlock" justify="left">
        <Col className="mx-0 releaseModalScoreHeader" span={24}>
          <ArrowBackIcon
            className="releaseModalScoresBack"
            onClick={() => setIsRankListVisible(false)}
          />
        </Col>
        <Col className="mx-0 releaseModalScoresBlockSubhead" span={24}>
          <Typography.Title>{`Rankings`}</Typography.Title>
          <Typography.Text className="forgotScoreModalText">
            {`These ranking have been allotted based on the ${participantsOrTeams} scores given by you.`}
          </Typography.Text>
        </Col>

        <div className="forgotScoreModalRanksBlock">
          {containers
            ?.sort((a, b) => a?.rank - b?.rank)
            .map((container, index) => (
              <>
                {index !== 0 && (
                  <Divider
                    className="competitionScoringItemSeprator full"
                    style={{
                      borderTop: `${
                        container.rank > withinTopThreeRank &&
                        containers[index - 1].rank <= withinTopThreeRank
                          ? "1px solid black"
                          : ""
                      }`,
                      background: `${
                        container.rank > withinTopThreeRank &&
                        containers[index - 1].rank <= withinTopThreeRank
                          ? "black"
                          : ""
                      }`,
                    }}
                  />
                )}
                <Col
                  className="competitionScoringItem"
                  key={container.containerCode}
                >
                  <div className="competitionScoringItemHolder">
                    <strong
                      className="competitionScoringItemRank"
                      style={{
                        color: `${
                          container.rank <= withinTopThreeRank ? "#6808FE" : ""
                        }`,
                      }}
                    >{`#${container.rank}`}</strong>

                    {container.emojiObject ? (
                      <p
                        className="competitionScoringItemEmoji"
                        style={{ fontSize: "2rem" }}
                      >
                        {container.emojiObject.emoji}
                      </p>
                    ) : (
                      <Image
                        src={container.imageURL}
                        preview={false}
                        width={100}
                        heigth={100}
                        alt="img"
                      />
                    )}
                    <div className="competitionScoringItemTextbox">
                      <strong className="teamName">
                        {container.containerName}
                      </strong>
                      <p className="points">
                        <strong>{container?.scoredPoints}</strong>
                        {` /  ${maxPoints}`}
                      </p>
                    </div>
                  </div>
                </Col>
              </>
            ))}
        </div>
      </Row>
    );

  const calculatePoint = (container) => {
    let totalPoints = 0;

    container?.roundData.forEach((obj) => {
      const roundScores = obj.roundScore;

      // Iterate over each roundScore array
      roundScores.forEach((roundScore) => {
        const assessmentArray = roundScore.assessment;

        // Iterate over each assessment object
        assessmentArray.forEach((assessment) => {
          totalPoints += assessment.points;
        });
      });
    });

    const totalRoundScore = container?.mockRoundData.reduce(
      (accumulator, currentValue) => accumulator + currentValue.roundScore,
      0
    );
    return Number(totalPoints) + Number(totalRoundScore);
  };

  return (
    <Row className="releaseModalScoresBlock" justify="left">
      <div className="releaseModalScoreHeader">
        <Col className="mx-0">
          <ArrowBackIcon
            className="releaseModalScoresBack"
            onClick={hideModal}
          />
        </Col>

        <Col className="completedScoringTimer">
          <div className="loaderIcon">
            <Image preview={false} src={iconLoading} alt="session timer" />
          </div>
          <strong className="timeDuration">{sessionTimer}</strong>
        </Col>
      </div>
      <Col className="mx-0" span={24}>
        <Typography.Text className="forgotScoreModalText">
          {`Hurray! You have completed scoring.`}
        </Typography.Text>
      </Col>

      <Col className="mx-0" span={24}>
        <Typography.Title>
          {`Type`} {releaseText} {`to release scores to Organiser`}
        </Typography.Title>
      </Col>
      <Col className="forgotScoreModalFooterField">
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value.trim())}
          style={{ height: "2.5rem" }}
          size="small"
          placeholder="RELEASE"
          suffix={
            <Button
              className={
                isRelease(value)
                  ? "judgeSubmit"
                  : isAbandon(value)
                  ? "judgeAbandon"
                  : ""
              }
              type="primary"
              disabled={!(isRelease(value) || isAbandon(value))}
              onClick={() => {
                isAbandon(value) ? abandon() : onSubmit();
              }}
            >
              {isAbandon(value) ? <CrossIcon /> : <ArrowUpOutlined />}
            </Button>
          }
        />
      </Col>
      <Col className="forgotScoreModalFooterLabel">
        <Typography.Text className="textAbandon">
          To abandon the session, type <strong> ABANDON </strong>
        </Typography.Text>
      </Col>

      <div className="forgotScoreModalRanksBlock">
        <div className="forgotScoreModalRanksRow">
          {containers
            .filter((container) => container.rank <= 3)
            ?.sort((a, b) => a?.rank - b?.rank)
            .map((container, index) => (
              <>
                <Col
                  className="ant-row competitionScoringItem"
                  key={container.containerCode}
                >
                  <div className="competitionScoringItemHolder">
                    <strong
                      className="competitionScoringItemRank"
                      style={{ color: "#6808FE" }}
                    >{`#${container.rank}`}</strong>

                    {container.emojiObject ? (
                      <p
                        className="competitionScoringItemEmoji"
                        style={{ fontSize: "2rem" }}
                      >
                        {container.emojiObject.emoji}
                      </p>
                    ) : (
                      <Image
                        src={container.imageURL}
                        preview={false}
                        width={100}
                        heigth={100}
                        alt="img"
                      />
                    )}
                    <div className="competitionScoringItemTextbox">
                      <strong className="teamName">
                        {container.containerName}
                      </strong>

                      <p className="points">
                        <strong>{container?.scoredPoints}</strong>
                        {` /  ${maxPoints}`}
                      </p>
                    </div>
                  </div>
                </Col>
                {true && <Divider className="competitionScoringItemSeprator" />}
              </>
            ))}
        </div>
      </div>
      {numContainers > 3 && (
        <Col
          className="forgotScoreModalFooterButton"
          // xs={{ offset: 6 }}
          // md={{ offset: 8 }}
        >
          <Typography.Link
            className="viewAllLink"
            onClick={() => setIsRankListVisible(true)}
            // style={{ textDecoration: "underline" }}
          >{`View all`}</Typography.Link>
        </Col>
      )}
    </Row>
  );
};

const TiedScoresModal = ({
  tiedPairs,
  setIsReleaseScoresVisible,
  handleContainerClick,
  hideModal,
  setReleaseScreen,
}) => {
  useEffect(() => {
    setReleaseScreen(0);
  }, []);
  let headingText = "";
  if (tiedPairs.length === 1 && tiedPairs[0].length === 2)
    headingText = `${tiedPairs[0][0].containerName} & ${tiedPairs[0][1].containerName} have been alloted the same Scores `;
  else headingText = `Multiple teams have been alloted the same Scores.`;

  const calculatePoint = (container) => {
    let totalPoints = 0;

    container?.roundData.forEach((obj) => {
      const roundScores = obj.roundScore;

      // Iterate over each roundScore array
      roundScores.forEach((roundScore) => {
        const assessmentArray = roundScore.assessment;

        // Iterate over each assessment object
        assessmentArray.forEach((assessment) => {
          totalPoints += assessment.points;
        });
      });
    });

    const totalRoundScore = container?.mockRoundData.reduce(
      (accumulator, currentValue) => accumulator + currentValue.roundScore,
      0
    );
    return Number(totalPoints) + Number(totalRoundScore);
  };
  return (
    <Row justify="left">
      <Col className="mx-0" span={24}>
        <div className="forgotScoreModalImage">
          <Image preview={false} src={forgetImage} alt="notScored" />
        </div>
        <Typography.Title>{headingText}</Typography.Title>
      </Col>
      <Col className="mx-0" span={24}>
        <Typography.Text className="forgotScoreModalText">
          {`Continue Judging to update scores.`}
        </Typography.Text>
      </Col>
      <Col
        className="forgotScoreModalFooterButton w-100"
        // xs={{ offset: 6 }}
        // md={{ offset: 8 }}
      >
        <Button type="primary" onClick={hideModal}>
          Continue Judging
        </Button>
      </Col>
      <Col
        className="forgotScoreModalFooterButton w-100"
        // xs={{ offset: 6 }}
        // md={{ offset: 8 }}
      >
        <Button
          type="primary"
          className="outline"
          onClick={() => setIsReleaseScoresVisible(true)}
        >
          Next
        </Button>
      </Col>

      <Col className="my-2 mx-0 forgotScoreModalRanksBlock" span={24}>
        <Typography.Text className="forgotScoreModalText">
          {tiedPairs.map((containers, idx2) => (
            <>
              <Row className="forgotScoreModalRanksRow" key={idx2}>
                {containers.map((container, index) => (
                  <>
                    <Col
                      style={{
                        cursor: "pointer",
                      }}
                      className="competitionScoringItem"
                      span={24}
                      key={container.containerCode}
                      onClick={() =>
                        handleContainerClick(container.containerCode)
                      }
                    >
                      <div className="competitionScoringItemHolder">
                        <strong
                          className="competitionScoringItemRank"
                          style={{ color: "#6808FE" }}
                        >{`#${container.rank}`}</strong>

                        {container.emojiObject ? (
                          <p
                            className="competitionScoringItemEmoji"
                            style={{ fontSize: "1.5rem" }}
                          >
                            {container.emojiObject.emoji}
                          </p>
                        ) : (
                          <Image
                            src={container.imageURL}
                            preview={false}
                            width={50}
                            heigth={50}
                            alt="img"
                          />
                        )}
                        <div className="competitionScoringItemTextbox">
                          <strong className="teamName">
                            {container.containerName}
                          </strong>
                          <p className="points">
                            {container?.scoredPoints}
                            <span>pts</span>
                          </p>
                        </div>
                      </div>
                    </Col>
                    {index !== containers.length - 1 && (
                      <Divider className="competitionScoringItemSeprator" />
                    )}
                  </>
                ))}
                {/* <Typography.Text className="teamName"></Typography.Text> */}
              </Row>
              {idx2 !== tiedPairs.length - 1 && (
                <Divider
                  className="speratorBlackRanks"
                  style={{
                    borderTop: "1px solid #000",
                    background: "#000",
                  }}
                />
              )}
            </>
          ))}
        </Typography.Text>
      </Col>
    </Row>
  );
};
const IndividualEndorseModal = ({
  competition,
  assessmentCriteria,
  containers,
  onIndividualEndorse,
  setEndorseLevel,
  onHideEndorse,
  setReleaseScreen,
  setEndorseExit,
}) => {
  useEffect(() => {
    setReleaseScreen(1);
    const users = [];
    assessmentCriteria?.forEach((criteria) => {
      containers?.forEach((cont, i) => {
        const assessment = cont?.assessment?.find(
          (cs) => cs?.label === criteria?.label
        );
        cont?.users?.forEach((user) => {
          const userAssessment = user?.assessment?.find(
            (cs) => cs?.label === assessment?.label
          );

          if (
            (userAssessment?.points / criteria?.points) * 100 >= 80 &&
            !criteria?.isCustom
          ) {
            users?.push(user);
          }
        });
      });
    });

    if (!users?.length) setEndorseExit(true);
    else setEndorseExit(false);
  }, [assessmentCriteria, containers]);
  return (
    <div className="considerEndorsingModalContent">
      <div className="considerEndorsingModalContentScroller">
        <div className="considerEndorsingModalHeader">
          <ArrowBackIcon
            className="releaseModalScoresBack"
            onClick={onHideEndorse}
          />
          <div className="considerEndorsingModalHeaderImage">
            <Image
              className="considerEndorsingModalHeaderImage"
              src={
                "https://rethink-competitions.s3.amazonaws.com/1702659256151_img.png"
              }
              preview={false}
              alt="img"
            />
          </div>
          <strong className="considerEndorsingModalHeaderTitle">
            Consider Endorsing these Teams for their performance
          </strong>
          <div className="considerEndorsingModalHeaderSubtext">
            You have given these teams high scores on the following skills.
          </div>
          <div className="considerEndorsingModalHeaderNotification">
            <div className="considerEndorsingModalHeaderNotificationIcon">
              <Image
                src={
                  "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1702661589673_shield.png"
                }
                preview={false}
                alt="img"
              />
            </div>
            <div className="considerEndorsingModalHeaderNotificationIconText">
              Endorsements help participants build their Profile!
            </div>
          </div>
        </div>

        <div className="considerEndorsingModalContentCollapse">
          {assessmentCriteria?.map((criteria, id) => {
            let asses = 0;
            containers?.forEach((cont, i) => {
              const assessment = cont?.assessment?.find(
                (cs) => cs?.label === criteria?.label
              );
              cont?.users?.forEach((user) => {
                const userAssessment = user?.assessment?.find(
                  (cs) => cs?.label === assessment?.label
                );

                if ((userAssessment?.points / criteria?.points) * 100 >= 80) {
                  asses = asses + 1;
                }
              });
            });
            if (!!asses && !criteria?.isCustom)
              return (
                <div className="considerEndorsingModalContentCollapseRow">
                  <Collapse
                    className="teamScoringAccordion"
                    defaultActiveKey={1}
                  >
                    <Collapse.Panel
                      key={id + 1}
                      header={
                        <div className="teamScoringAccordionHeader">
                          <div className="teamScoringAccordionPrimaryHeader">
                            <Typography.Text className="teamScoringTitle">
                              {criteria?.label}
                            </Typography.Text>
                          </div>
                          <div className="roundAssessmentJudgeDescription">
                            {criteria?.description}
                          </div>
                        </div>
                      }
                    >
                      {containers?.map((cont, i) => {
                        const assessment = cont?.assessment?.find(
                          (cs) => cs?.label === criteria?.label
                        );
                        return cont?.users?.map((user) => {
                          const userAssessment = user?.assessment?.find(
                            (cs) => cs?.label === assessment?.label
                          );

                          if (
                            (userAssessment?.points / criteria?.points) * 100 >=
                            80
                          ) {
                            return (
                              <div
                                className="considerEndorsingModalParticipant"
                                // key={id + i}
                              >
                                <div className="considerEndorsingModalParticipantLeft">
                                  <div className="considerEndorsingModalParticipantAvatar">
                                    {cont?.imageURL ? (
                                      <Avatar src={cont?.imageURL} />
                                    ) : (
                                      cont?.emojiObject?.emoji
                                    )}
                                  </div>
                                  <div className="considerEndorsingModalParticipantInfoText">
                                    <div className="considerEndorsingModalParticipantName">
                                      {`${user?.firstName} ${user?.lastName}`}
                                    </div>
                                    <div className="considerEndorsingModalParticipantPoints">
                                      <Image
                                        className="considerEndorsingModalHeaderImage"
                                        src={
                                          "https://rethink-competitions.s3.amazonaws.com/1702666255509_image_164.png"
                                        }
                                        preview={false}
                                        alt="img"
                                      />
                                      <div className="considerEndorsingModalParticipantPointsCount">
                                        {userAssessment?.points}/
                                        {criteria?.points}{" "}
                                        <span className="sperator">|</span>{" "}
                                        {cont?.containerName}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="considerEndorsingModalParticipantRight">
                                  <Button
                                    className="buttonEndorse"
                                    onClick={() =>
                                      onIndividualEndorse(
                                        assessment?.label,
                                        cont?.containerCode,
                                        user?.email
                                      )
                                    }
                                    style={{
                                      color: `${
                                        userAssessment?.endorse
                                          ? "#0066FF"
                                          : "#C4C4C4"
                                      }`,
                                      border: "none",
                                    }}
                                  >
                                    <LikeSVGIcon />
                                  </Button>
                                </div>
                              </div>
                            );
                          }
                        });
                      })}
                    </Collapse.Panel>
                  </Collapse>
                </div>
              );
          })}
        </div>
      </div>
      <div className="considerEndorsingModalFooter">
        {competition?.competitionType === "SOLO" ? (
          <div className="considerEndorsingModalFooterButtons">
            <Button type="primary" onClick={() => setEndorseLevel(true)}>
              Release Scores
            </Button>
          </div>
        ) : (
          <div className="considerEndorsingModalFooterButtons">
            <Button type="secondary" onClick={() => setEndorseLevel(true)}>
              Skip
            </Button>
            <Button type="primary" onClick={() => setEndorseLevel(true)}>
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
const EndorseModal = ({
  competition,
  assessmentCriteria,
  containers,
  onEndorse,
  setEndorseLevel,
  onHideEndorse,
  setReleaseScreen,
  setEndorseExit,
}) => {
  useEffect(() => {
    setReleaseScreen(1);
  }, []);
  const [assessments, setAssessments] = useState([]);
  useEffect(() => {
    const assess = [];
    assessmentCriteria?.forEach((criteria) => {
      containers?.forEach((cont, i) => {
        const assessment = cont?.assessment?.find(
          (cs) => cs?.label === criteria?.label
        );

        if ((assessment?.points / criteria?.points) * 100 >= 80) {
          assess.push(criteria);
        }
      });
    });
    const uniAssess = assess?.filter(
      (value, index, self) => self.indexOf(value) === index
    );
    if (!!uniAssess?.length) {
      setEndorseExit(false);
      setAssessments(uniAssess);
    } else setEndorseExit(true);
  }, [assessmentCriteria, containers]);
  return (
    <div className="considerEndorsingModalContent">
      <div className="considerEndorsingModalContentScroller">
        <div className="considerEndorsingModalHeader">
          <ArrowBackIcon
            className="releaseModalScoresBack"
            onClick={onHideEndorse}
          />
          <div className="considerEndorsingModalHeaderImage">
            <Image
              className="considerEndorsingModalHeaderImage"
              src={
                "https://rethink-competitions.s3.amazonaws.com/1702659256151_img.png"
              }
              preview={false}
              alt="img"
            />
          </div>
          <strong className="considerEndorsingModalHeaderTitle">
            Consider Endorsing these Teams for their performance
          </strong>
          <div className="considerEndorsingModalHeaderSubtext">
            You have given these teams high scores on the following skills.
          </div>
          <div className="considerEndorsingModalHeaderNotification">
            <div className="considerEndorsingModalHeaderNotificationIcon">
              <Image
                src={
                  "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1702661589673_shield.png"
                }
                preview={false}
                alt="img"
              />
            </div>
            <div className="considerEndorsingModalHeaderNotificationIconText">
              Endorsements help participants build their Profile!
            </div>
          </div>
        </div>
        <div className="considerEndorsingModalContentCollapse">
          {assessments?.map((criteria, id) => {
            if (!criteria?.isCustom)
              return (
                <div className="considerEndorsingModalContentCollapseRow">
                  <Collapse
                    className="teamScoringAccordion"
                    defaultActiveKey={1}
                  >
                    <Collapse.Panel
                      key={id + 1}
                      header={
                        <div className="teamScoringAccordionHeader">
                          <div className="teamScoringAccordionPrimaryHeader">
                            <Typography.Text className="teamScoringTitle">
                              {criteria?.label}
                            </Typography.Text>
                          </div>
                          <div className="roundAssessmentJudgeDescription">
                            {criteria?.description}
                          </div>
                        </div>
                      }
                    >
                      {containers?.map((cont, i) => {
                        const assessment = cont?.assessment?.find(
                          (cs) => cs?.label === criteria?.label
                        );

                        if (
                          (assessment?.points / criteria?.points) * 100 >=
                          80
                        ) {
                          return (
                            <div className="considerEndorsingModalParticipant">
                              <div className="considerEndorsingModalParticipantLeft">
                                <div className="considerEndorsingModalParticipantAvatar">
                                  {cont?.imageURL ? (
                                    <Avatar src={cont?.imageURL} />
                                  ) : (
                                    cont?.emojiObject?.emoji
                                  )}
                                </div>
                                <div className="considerEndorsingModalParticipantInfoText">
                                  <div className="considerEndorsingModalParticipantName">
                                    {cont?.containerName}
                                  </div>
                                  <div className="considerEndorsingModalParticipantPoints">
                                    <Image
                                      className="considerEndorsingModalHeaderImage"
                                      src={
                                        "https://rethink-competitions.s3.amazonaws.com/1702666255509_image_164.png"
                                      }
                                      preview={false}
                                      alt="img"
                                    />
                                    <div className="considerEndorsingModalParticipantPointsCount">
                                      {'5'}/{criteria?.points}
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="considerEndorsingModalParticipantRight">
                                <Button
                                  className="buttonEndorse"
                                  onClick={() =>
                                    onEndorse(
                                      assessment?.label,
                                      cont?.containerCode,
                                      true
                                    )
                                  }
                                  style={{
                                    color: `${
                                      assessment?.endorse
                                        ? "#0066FF"
                                        : "#C4C4C4"
                                    }`,
                                    border: "none",
                                  }}
                                >
                                  <LikeSVGIcon />
                                </Button>
                              </div>
                            </div>
                          );
                        }
                      })}
                    </Collapse.Panel>
                  </Collapse>
                </div>
              );
          })}
        </div>
      </div>
      <div className="considerEndorsingModalFooter">
        {competition?.competitionType === "SOLO" ? (
          <div className="considerEndorsingModalFooterButtons">
            <Button type="primary" onClick={() => setEndorseLevel(true)}>
              Release Scores
            </Button>
          </div>
        ) : (
          <div className="considerEndorsingModalFooterButtons">
            <Button type="secondary" onClick={() => setEndorseLevel(true)}>
              Skip
            </Button>
            <Button type="primary" onClick={() => setEndorseLevel(true)}>
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
const SynergyModal = ({
  competition,
  assessmentCriteria,
  containers,
  setSynergyLevel,
  onHideSynergy,
  onSynergizedContainer,
  setReleaseScreen,
  setSynergyExit,
}) => {
  const [newContainers, setNewContainers] = useState([]);
  useEffect(() => {
    setReleaseScreen(2);
  }, []);
  useEffect(() => {
    const newConts = containers?.filter((cont) => {
      if (cont?.assessment?.filter((as) => as?.endorse)?.length >= 2)
        return true;

      let rank = 0;
      assessmentCriteria?.forEach((criteria) => {
        cont?.assessment?.forEach((as) => {
          if (criteria?.label === as?.label) {
            if (
              ((as?.points / criteria?.points) * 100 >= 80 || as?.endorse) &&
              !criteria?.isCustom
            )
              rank = rank + 1;
          }
        });
      });
      if (rank >= 2) return true;
    });

    if (!!newConts?.length) setNewContainers(newConts);
    else setSynergyExit(true);
  }, [containers]);

  return (
    <div className="considerEndorsingModalContent">
      <div className="considerEndorsingModalContentScroller">
        <div className="considerEndorsingModalHeader">
          <ArrowBackIcon
            className="releaseModalScoresBack"
            onClick={onHideSynergy}
          />
          <div className="considerEndorsingModalHeaderImage">
            <Image
              className="considerEndorsingModalHeaderImage"
              src={
                "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1702667161619_image_407.png"
              }
              preview={false}
              alt="img"
            />
          </div>
          <div className="considerEndorsingModalHeaderTitle">
            Consider giving your insights on teams that synergised
          </div>
          <div className="considerEndorsingModalHeaderSubtext">
            Synergy Scores are given to teams that have scored well for
            complimentary skills.
          </div>
        </div>

        <div className="insightsSynergyBlock">
          {newContainers?.map((container, i) => (
            <div
              className={`insightsSynergyBox ${
                container?.synergized ? "activeState" : ""
              }`}
            >
              <div className="insightsSynergyBoxHeader">
                <div className="insightsSynergyBoxTeamAvatarsList singleItem">
                  <div className="insightsSynergyBoxTeamAvatarsListItem">
                    <Avatar src={container?.imageURL} />
                  </div>
                  <div
                    className="insightsSynergyIcon"
                    onClick={() =>
                      onSynergizedContainer(container?.containerCode)
                    }
                  >
                    <Image
                      className="considerEndorsingModalHeaderImage"
                      src={
                        "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1702669138323_Layer1.svg"
                      }
                      preview={false}
                      alt="img"
                    />
                  </div>
                </div>
                <div className="insightsSynergyBoxTeamName">
                  {container?.containerName}
                </div>
              </div>
              <div className="insightsSynergyBoxTeamDescription">
                <div
                    dangerouslySetInnerHTML={{
                      __html: !container?.synergized
                        ? "Seem to have built Synergy for the following skills.<br>Click on the synergy icon if you agree"
                        : "Built synergy for the following skills!",
                    }}
                  />
                {/* {!container?.synergized
                  ? "Seem to have built Synergy for the following skills. Click on the synergy icon if you agree"
                  : "Built synergy for the following skills!"} */}
              </div>
              <div className="insightsSynergyBoxFooter">
                {container?.assessment?.map((as) => {
                  const assessment = assessmentCriteria?.find(
                    (a) => a?.label === as?.label
                  );

                  if (
                    ((as?.points / assessment?.points) * 100 >= 80 ||
                      as?.endorse) &&
                    !assessment?.isCustom
                  )
                    return (
                      <div className="insightsSynergyBoxTag">
                        <div>{as?.label}</div>
                        {as?.endorse && <LikeSVGIcon className="endorseIcon" />}
                      </div>
                    );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="considerEndorsingModalFooter">
        <div className="considerEndorsingModalFooterButtons">
          <Button type="primary" onClick={() => setSynergyLevel(true)}>
            Release Scores
          </Button>
        </div>
      </div>
    </div>
  );
};
const IndividualSynergyModal = ({
  competition,
  assessmentCriteria,
  containers,
  setSynergyLevel,
  setEndorseLevel,
  onHideSynergy,
  onIndividualSynergy,
  setReleaseScreen,
  setSynergyExit,
}) => {
  const [newContainers, setNewContainers] = useState([]);
  useEffect(() => {
    setReleaseScreen(2);
  }, []);
  useEffect(() => {
    let eligibleContainers = containers;
    eligibleContainers = eligibleContainers?.map((container) => {
      let users = [];
      container?.users?.map((user) => {
        user?.assessment?.map((as) => {
          const assessment = assessmentCriteria?.find(
            (a) => a?.label === as?.label
          );
          if (
            ((as?.points / assessment?.points) * 100 >= 80 || as?.endorse) &&
            !assessment?.isCustom
          ) {
            users.push(user);
          }
        });
      });
      return {
        ...container,
        users: users.filter(
          (obj, index, self) =>
            index === self.findIndex((o) => o?.userCode === obj?.userCode)
        ),
      };
    });

    eligibleContainers = eligibleContainers?.filter(
      (c) => c?.users?.length >= 2
    );

    eligibleContainers = eligibleContainers?.map((container) => {
      return {
        ...container,
        users: container?.users?.map((user) => {
          let assessment = [];
          assessmentCriteria?.forEach((criteria) => {
            user?.assessment?.forEach((assess) => {
              if (assess?.label === criteria?.label) {
                if (
                  ((assess?.points / criteria?.points) * 100 >= 80 ||
                    assess?.endorse) &&
                  !criteria?.isCustom
                )
                  assessment.push(assess);
              }
            });
          });
          return { ...user, assessment };
        }),
      };
    });
    eligibleContainers?.forEach((item, idx) => {
      let synergies = [];
      item?.assessment?.forEach((asses) => {
        let assess = 0;
        let endorse = 0;
        item?.users?.forEach((u) => {
          u?.assessment?.forEach((a) => {
            if (a?.label === asses?.label && !asses?.isCustom) {
              assess = assess + 1;
              if (a?.endorse) endorse = endorse + 1;
            }
          });
        });

        if (assess >= 1) {
          let a = asses;
          if (endorse === item?.users?.length) asses.endorse = true;
          synergies.push(a);
        }
      });
      item.synergies = synergies;
      if (synergies?.length < 2)
        eligibleContainers = eligibleContainers?.filter(
          (c) => c?.containerCode !== item?.containerCode
        );
    });
    if (!eligibleContainers?.length) {
      setSynergyExit(true);
    } else {
      setSynergyExit(false);
      setNewContainers(eligibleContainers);
    }
  }, [containers]);

  return (
    <div className="considerEndorsingModalContent">
      <div className="considerEndorsingModalContentScroller">
        <div className="considerEndorsingModalHeader">
          <ArrowBackIcon
            className="releaseModalScoresBack"
            onClick={onHideSynergy}
          />
          <div className="considerEndorsingModalHeaderImage">
            <Image
              className="considerEndorsingModalHeaderImage"
              src={
                "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1702667161619_image_407.png"
              }
              preview={false}
              alt="img"
            />
          </div>
          <div className="considerEndorsingModalHeaderTitle">
            Consider giving your insights on teams that synergised
          </div>
          <div className="considerEndorsingModalHeaderSubtext">
            Synergy Scores are given to teams that have scored well for
            complimentary skills.
          </div>
        </div>

        <div className="insightsSynergyBlock">
          {newContainers?.map((container, i) => {
            let assess = [];
            container?.users?.map((u) =>
              u?.assessment?.map((a) => assess.push(a?.label))
            );

            assess = assess?.filter(
              (a, index, self) => index === self.findIndex((o) => o === a)
            );

            return (
              <div
                className={`insightsSynergyBox ${container?.synergized ? "activeState" : ""}`}
              >
                <div className="insightsSynergyBoxPriHead">
                  <div className="insightsSynergyBoxWholeTeam">
                    <Image
                      src={
                        "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1702925898213_img.png"
                      }
                      preview={false}
                      alt="img"
                    />
                    <span className="teamName">{container?.containerName}</span>
                  </div>
                  <div
                    className="insightsSynergyBoxRevertIconWrap"
                    onClick={() =>
                      onIndividualSynergy(
                        container?.containerCode,
                        false,
                        container?.synergies
                      )
                    }
                  >
                    <div className="insightsSynergyBoxRevertIcon">
                      <RevertIcon />
                    </div>
                  </div>
                </div>
                <div className="insightsSynergyBoxHeader">
                  <div className={`insightsSynergyBoxTeamAvatarsList multipulItems 
                    ${
                      container?.users?.length === 2
                        ? "twoUsersSynergy"
                        : container?.users?.length === 3
                        ? "threeUsersSynergy"
                        : container?.users?.length === 4
                        ? "fourUsersSynergy"
                        : container?.users?.length === 5
                        ? "fiveUsersSynergy"
                        : null
                    }`}
                  >
                    {container?.users?.map((user, idx) => (
                      <>
                        <div
                          className="insightsSynergyBoxTeamAvatarsListItem"
                          key={idx + 1}
                        >
                          <div className="insightsSynergyBoxItemHolder">
                            {user?.imageURL ? (
                              <Avatar src={user?.imageURL} />
                            ) : (
                              <AppNameAvater user={user} />
                            )}
                            <div className="insightsSynergyBoxTeamName">
                              {user?.firstName} {user?.lastName}
                            </div>
                          </div>
                        </div>
                      </>
                    ))}
                    <div
                      className="insightsSynergyIcon">
                      <Image
                        src={
                          "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1702669138323_Layer1.svg"
                        }
                        preview={false}
                        alt="img"
                      />
                    </div>
                  </div>
                  {container?.synergized ? (
                    <div className="insightsSynergyBoxUserNames">
                      {container?.users?.map((user, i) => (
                        <div className="insightsSynergyBoxTeamName">
                          {`${user?.firstName} ${user?.lastName} ${
                            container?.users?.length - 1 === i + 1
                              ? " & "
                              : container?.users?.length === i
                              ? ", "
                              : ""
                          }`}
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div className="insightsSynergyIconWrap"
                      onClick={() =>
                        !container?.synergized &&
                        onIndividualSynergy(
                          container?.containerCode,
                          true,
                          container?.synergies
                        )
                      }
                    >
                </div>
                <div className="insightsSynergyBoxTeamDescription">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: !container?.synergized
                        ? "Seem to have built Synergy for the following skills.<br>Click on the synergy icon if you agree"
                        : "Built synergy for the following skills!",
                    }}
                  />
                </div>
                <div className="insightsSynergyBoxFooter">
                  {container?.synergies?.map((assessment) => (
                    <div className="insightsSynergyBoxTag">
                      <div>{assessment?.label}</div>
                      {assessment?.endorse && (
                        <LikeSVGIcon className="endorseIcon" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="considerEndorsingModalFooter">
        <div className="considerEndorsingModalFooterButtons">
          <Button type="primary" onClick={() => setSynergyLevel(true)}>
            Release Scores
          </Button>
        </div>
      </div>
    </div>
  );
};

const SubmitScoreModal = ({
  competition,
  round,
  sessionTimer,
  openSelectedContainerModal,
  isModalVisible,
  setIsSubmitModalVisible,
  hideModal,
  onSubmit,
  containers,
  maxPoints,
  judge,
  abandon,
  assessmentCriteria,
  onEndorse,
  onIndividualEndorse,
  onSynergizedContainer,
  onIndividualSynergy,
  releaseScreen,
  setReleaseScreen,
}) => {
  const [isReleaseScoresVisible, setIsReleaseScoresVisible] = useState(false);
  const [endorseLevel, setEndorseLevel] = useState(false);
  const [synergyLevel, setSynergyLevel] = useState(false);
  const [synergyExit, setSynergyExit] = useState(false);
  const [endorseExit, setEndorseExit] = useState(false);

  let inProgressContainers = containers.filter((c) => !c.scored);
  let scoredContainers = containers.filter((container) => container.scored);

  const isInProgress = inProgressContainers && inProgressContainers.length;
  const sortedScored = scoredContainers.sort(
    (c1, c2) => c2.scoredPoints - c1.scoredPoints
  );

  const lastContainer = {
    rank: 0,
    scoredPoints: maxScoreConstant,
  };
  let withinTopThreeRank = 1;

  sortedScored.forEach((container, i) => {
    if (container.scoredPoints < lastContainer.scoredPoints) {
      lastContainer.rank += 1;
      lastContainer.scoredPoints = container.scoredPoints;
    }

    container.rank = lastContainer.rank;
    if (i < 3) withinTopThreeRank = lastContainer.rank;
  });

  let isDrawn = false;
  const scoreTies = {};
  sortedScored.forEach((container) => {
    const { scoredPoints } = container;
    if (!scoreTies.hasOwnProperty(scoredPoints)) scoreTies[scoredPoints] = [];
    scoreTies[scoredPoints].push(container);
    if (scoreTies[scoredPoints].length > 1) isDrawn = true;
  });

  let tiedPairs = "";
  if (isDrawn) {
    tiedPairs = Object.values(scoreTies).filter((containers) => {
      return containers.length > 1;
    });

    tiedPairs.sort((t1, t2) => t2[0].scoredPoints - t1[0].scoredPoints);
  }

  const hideSubmitModal = () => {
    setEndorseLevel(false);
    setSynergyLevel(false);
    hideModal();
    setIsReleaseScoresVisible(false);
  };

  const CloseSubmitModal = () => {
    if (!isInProgress && !isDrawn) {
      //dont close modal when nothing is progress and no draw instead show endorsment screen
      if (synergyLevel) setSynergyLevel(false);
      else setEndorseLevel(false);
      //when nothing is open close the release score modal
      if (!synergyLevel && !endorseLevel) hideModal();
    } else {
      if (!judge?.verified && !synergyLevel && !endorseLevel)
        setIsReleaseScoresVisible(false);
      if (synergyLevel) setSynergyLevel(false);
      else if (endorseLevel) setEndorseLevel(false);
      setIsSubmitModalVisible(true);
    }
  };

  const handleContainerClick = (containerCode) => {
    hideModal();
    openSelectedContainerModal(containerCode);
  };

  const onHideEndorse = () => {
    if (!isInProgress && !isDrawn) hideModal();
    else setIsReleaseScoresVisible(false);
  };

  const onHideSynergy = () => {
    if (judge?.verified) {
      if (endorseLevel) setEndorseLevel(false);
      else if (!isInProgress && !isDrawn) hideModal();
      else setIsReleaseScoresVisible(false);
    } else {
      setSynergyLevel(false);
      setEndorseLevel(false);
      if (!isInProgress && !isDrawn) hideModal();
      else setIsReleaseScoresVisible(false);
    }
  };

  useEffect(() => {
    if (isModalVisible) {
      setSynergyExit(false);
      setEndorseExit(false);
    }
  }, [isModalVisible]);

  return (
    <Modal
      className={`forgotScoreModal ${
        releaseScreen === 1 && !endorseLevel
          ? "considerEndorsingModal"
          : releaseScreen === 2 && !synergyLevel
          ? "considerSynergyModal"
          : ""
      }`}
      closable={false}
      visible={isModalVisible}
      onOk={hideSubmitModal}
      onCancel={hideSubmitModal}
      footer={false}
      style={{ borderRadius: "20px" }}
    >
      {isReleaseScoresVisible || !(isInProgress || isDrawn) ? (
        <>
          {endorseLevel || endorseExit || !judge?.verified ? (
            competition?.competitionType !== "TEAM" ||
            synergyLevel ||
            synergyExit ||
            !judge?.verified ? (
              <ReleaseScoresModal
                maxPoints={maxPoints}
                sessionTimer={sessionTimer}
                abandon={abandon}
                onSubmit={onSubmit}
                containers={containers}
                withinTopThreeRank={withinTopThreeRank}
                hideModal={CloseSubmitModal}
                setIsSubmitModalVisible={setIsSubmitModalVisible}
                setReleaseScreen={setReleaseScreen}
              />
            ) : !round?.individualScores ? (
              <SynergyModal
                competition={competition}
                assessmentCriteria={assessmentCriteria}
                containers={containers}
                setSynergyLevel={setSynergyLevel}
                onHideSynergy={onHideSynergy}
                onSynergizedContainer={onSynergizedContainer}
                setReleaseScreen={setReleaseScreen}
                setSynergyExit={setSynergyExit}
              />
            ) : (
              <IndividualSynergyModal
                competition={competition}
                assessmentCriteria={assessmentCriteria}
                containers={containers}
                setSynergyLevel={setSynergyLevel}
                setEndorseLevel={setEndorseLevel}
                onHideSynergy={onHideSynergy}
                onIndividualSynergy={onIndividualSynergy}
                setReleaseScreen={setReleaseScreen}
                setSynergyExit={setSynergyExit}
              />
            )
          ) : !round?.individualScores ? (
            <EndorseModal
              competition={competition}
              assessmentCriteria={assessmentCriteria}
              containers={containers}
              onEndorse={onEndorse}
              setEndorseLevel={setEndorseLevel}
              onHideEndorse={onHideEndorse}
              setReleaseScreen={setReleaseScreen}
              setEndorseExit={setEndorseExit}
            />
          ) : (
            <IndividualEndorseModal
              competition={competition}
              assessmentCriteria={assessmentCriteria}
              containers={containers}
              onIndividualEndorse={onIndividualEndorse}
              setEndorseLevel={setEndorseLevel}
              onHideEndorse={onHideEndorse}
              setReleaseScreen={setReleaseScreen}
              setEndorseExit={setEndorseExit}
            />
          )}
        </>
      ) : isInProgress ? (
        <NotScoredModal
          setIsReleaseScoresVisible={setIsReleaseScoresVisible}
          containers={inProgressContainers}
          handleContainerClick={handleContainerClick}
          hideModal={hideSubmitModal}
          setReleaseScreen={setReleaseScreen}
        />
      ) : isDrawn ? (
        <TiedScoresModal
          tiedPairs={tiedPairs}
          setIsReleaseScoresVisible={setIsReleaseScoresVisible}
          handleContainerClick={handleContainerClick}
          hideModal={hideSubmitModal}
          setReleaseScreen={setReleaseScreen}
        />
      ) : (
        <></>
      )}
    </Modal>
  );
};

export default SubmitScoreModal;
