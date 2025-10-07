import { Button, Image, Switch, Tabs, Typography } from "antd";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getSingleRound } from "../../../../../Redux/Actions";
import { addOrUpdateSubmissionSettings } from "../../../../../requests/round";
import {
  AudioWaveIcon,
  EditIcon,
  EditPencilIcon,
  FileNewIcon,
  LinkIcon,
  VideoNewIcon,
} from "../../../../../utility/iconsLibrary";
const TaskForProfile = ({ round, competition }) => {
  const CaseStudy = () => {
    return (
      <div className="taskTabsContent">
        <div className="taskTabsContentHeader">
          <span className="ant-tag taskTabsContentTag">Case Study</span>
        </div>
        <div className="tasksListBlock">
          <div
            className="caseStudyContent"
            dangerouslySetInnerHTML={{
              __html: round?.submissionsSettings?.caseStudy,
            }}
          />
        </div>
      </div>
    );
  };

  function unescapeHtml(value) {
    var div = document.createElement("div");
    div.innerHTML = value;
    return div.textContent;
  }

  const Tasks = () => {
    return (
      <div className="taskTabsContent">
        <div className="taskTabsContentHeader">
          <span className="ant-tag taskTabsContentTag">Task</span>
        </div>
        <div className="tasksListBlock">
          <ul className="list-disc tasksList">
            {round?.submissionsSettings?.tasks?.map((item, index) => (
              <li
                key={index}
                dangerouslySetInnerHTML={{
                  __html: unescapeHtml(item?.taskText),
                }}
              ></li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  const Guidelines = () => {
    const formats =
      round?.submissionsSettings?.guidelinesExtended &&
      Object.keys(
        round?.submissionsSettings?.guidelinesExtended?.acceptableFormat
      ).filter(
        (format) =>
          round?.submissionsSettings?.guidelinesExtended?.acceptableFormat[
            format
          ]
      );

    const getDisplayName = (format) => {
      switch (format) {
        case "pdf":
          return "PDF";
        case "excel":
          return "EXCEL Formats";
        case "doc":
          return "DOC Formats";
        case "ppt":
          return "PPT Formats";
        case "jpg":
          return "JPG";
        case "mov":
          return "MOV";
        case "png":
          return "PNG";
        case "mp4":
          return "MP4";
        case "tiff":
          return "TIFF";
        case "psd":
          return "PSD";
        case "epf":
          return "EPF";
        case "ai":
          return "AI";
        default:
          return "";
      }
    };
    const ExtendedGuidelines = () => {
      return (
        <>
          {round?.submissionsSettings?.guidelinesExtended
            .maxAllowedSubmissions ? (
            <li>
              {" "}
              {competition?.competitionType === "TEAM"
                ? "Your team has"
                : "You have"}{" "}
              been requested to upload upto{" "}
              <span className="textPrimary">
                {
                  round?.submissionsSettings?.guidelinesExtended
                    .maxAllowedSubmissions
                }
              </span>{" "}
              {round?.submissionsSettings?.guidelinesExtended
                .maxAllowedSubmissions < 2
                ? "submission"
                : "submissions"}
            </li>
          ) : null}
          {round?.submissionsSettings?.guidelinesExtended?.deadline && (
            <li>
              Submission deadline is on{" "}
              <span className="textPrimary">
                {moment(
                  round?.submissionsSettings?.guidelinesExtended?.deadline
                ).format("LL")}
              </span>{" "}
              at{" "}
              <span className="textPrimary">
                {moment(
                  round?.submissionsSettings?.guidelinesExtended?.deadline
                ).format("LT")}
              </span>
              .
            </li>
          )}
          {round?.submissionsSettings?.guidelinesExtended
            ?.lockParticipantWhenDeadlineCrossed ? (
            <li>
              Submissions will get locked for all{" "}
              {competition?.competitionType === "TEAM" ? "Team" : "Participant"}
              when deadline commences.
            </li>
          ) : null}
          {round?.submissionsSettings?.guidelinesExtended?.acceptableFormat
            .all && <li>Submissions will be accepted in all formats.</li>}
          {!round?.submissionsSettings?.guidelinesExtended?.acceptableFormat
            .all && formats.filter((item) => item !== "all").length ? (
            <li>
              Submissions will be accepted in the given formats:{" "}
              <span className="textPrimary">
                {formats
                  .filter((item) => item !== "all")
                  .map(
                    (item, index) =>
                      getDisplayName(item) +
                      `${
                        formats.filter((item) => item !== "all").length ==
                        index + 1
                          ? "."
                          : ","
                      }`
                  )}
              </span>
            </li>
          ) : (
            <></>
          )}
        </>
      );
    };
    return (
      <div className="taskTabsContent">
        <div className="taskTabsContentHeader">
          <span className="ant-tag taskTabsContentTag">
            Submission Guidelines
          </span>
        </div>
        <div className="tasksListBlock">
          <ul className="list-disc tasksList">
            {round?.submissionsSettings?.guidelinesExtended
              ?.preConfiguredGuidelines && <ExtendedGuidelines />}
            {round?.submissionsSettings?.guidelines.map((item, index) => (
              <li
                dangerouslySetInnerHTML={{
                  __html: unescapeHtml(item?.guidelineText),
                }}
                key={index}
              ></li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  const Resources = () => {
    return (
      <div className="taskTabsContent">
        <div className="taskTabsContentHeader">
          <span className="ant-tag taskTabsContentTag">Resources</span>
        </div>
        <div className="tasksTabsHolder">
          <div className="tasksTabResources">
            {round?.submissionsSettings?.resources.map((item, index) => (
              <div className="taskResourcesAttachment" key={index}>
                <span className="icon">
                  {item.type === "FILE" ? <FileNewIcon /> : item.type === "VIDEO" ? <VideoNewIcon /> : item.type === "AUDIO" ? <AudioWaveIcon /> : <LinkIcon />}{" "}
                </span>
                <a
                  className="ant-typography"
                  href={
                    item.type === "LINK"
                    ? item?.file?.url.includes("http://") || item?.file?.url.includes("https://")
                    ? item?.file?.url
                    : `http://${item?.file?.url}`
                    : item?.file?.location
                  }
                  target="_blank"
                  rel="noopener  noreferrer"
                >
                  {item.type === "LINK" ?
                   item?.file?.description || item?.file?.url : item?.file?.originalname || item?.file?.key
                  }
                </a>
                {/* <Typography.Text>124.4kb</Typography.Text> */}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="highlightsTasksModalWrapper">
      <div className="highlightsTasksModalHeader">
        <div className="roundImage">
          <Image
            src={
              round?.imageURL &&
              !round?.imageURL?.includes("https://avataaars.io/")
                ? round?.imageURL
                : "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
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
        <div className="header-text">
          <strong className="title">{round?.roundName}</strong>
          {competition?.status !== "CONCLUDED" && round?.isLive ? (
            <span className="status">Live</span>
          ) : (
            <span className={`status concludeIcon`}>Concluded</span>
          )}
        </div>
      </div>
      <div className="highlightsTasksModalContent">
        {round?.submissionsSettings?.tasks?.length ? <Tasks /> : null}
        {round?.submissionsSettings?.caseStudy?.length ? <CaseStudy /> : null}
        {round?.submissionsSettings?.guidelinesExtended ? <Guidelines /> : null}
        {round?.submissionsSettings?.resources?.length ? <Resources /> : null}
      </div>
    </div>
  );
};

export default TaskForProfile;
