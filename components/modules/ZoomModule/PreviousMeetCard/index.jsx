import { Avatar, Button, Image, Typography } from "antd";
import {
  CopyIcon,
  DotsIcon,
  DownloadNewSmallIcon,
  MessageNewIcon,
} from "../../../../utility/iconsLibrary";
import AppDropDown from "../../../AppDropdown";
import moment from "moment";
import ChatModalForMeet from "../ChatModalForMeet";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { notify } from "../../../../Redux/Actions";
import AppModal from "../../../AppModal";

const PreviousMeetCard = ({ from, meeting }) => {
  const dispatch = useDispatch();
  const [downloadModal, setDownloadModal] = useState(false);
  const downloadTheMeeting = (link) => {
    let a = document.createElement("a");
    a.target = "_blank";
    a.href = link;
    a.click();
  };
  const seeTheChat = (link) => {
    let a = document.createElement("a");
    a.target = "_blank";
    a.href = link;
    a.click();
  };

  function getDayWithPostfix(date) {
    const day = moment(date).format("DD");
    const month = moment(date).format("MMM");
    const year = moment(date).format("YYYY");
    const postfix = getPostfix(day);
    return `${day}${postfix} ${month}, ${year}`;
  }

  function getPostfix(day) {
    const lastDigit = day.slice(-1);
    if (day === "11" || day === "12" || day === "13") {
      return "th";
    } else if (lastDigit === "1") {
      return "st";
    } else if (lastDigit === "2") {
      return "nd";
    } else if (lastDigit === "3") {
      return "rd";
    } else {
      return "th";
    }
  }

  const startTime = meeting?.meetingStartTime;
  const endTime = meeting?.meetingEndTime;

  const duration = moment.duration(moment(endTime).diff(moment(startTime)));

  const hours =
    duration.asHours() >= 1
      ? String(Math.floor(duration.asHours().toFixed(0))).padStart(2, "0")
      : 0;
  const minutes =
    duration.minutes() >= 1
      ? String(duration.minutes().toFixed(0)).padStart(2, "0")
      : 0;
  const seconds =
    duration.seconds() >= 1
      ? String(duration.seconds().toFixed(0)).padStart(2, "0")
      : 0;

  return (
    <div className="zoomMeetingWidgetBox">
      <div className="zoomMeetingWidgetBoxHeader">
        <div className="zoomMeetingWidgetBoxHeaderLeft">
          <div className="zoomMeetingWidgetBoxMeetingImage">
            <Avatar
              className="imageBlue"
              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1707755432020_camera.png"
            />
            <Avatar
              className="imageWhite"
              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1707756519242_camera.png"
            />
          </div>
          <div className="zoomMeetingWidgetBoxHeaderUserInfo">
            <strong className="zoomMeetingWidgetBoxTitle">
              {meeting?.meetingName}
            </strong>
            <div className="zoomMeetingWidgetBoxHeaderText">
              <span className="callDate">
                <div className="zoomPreviousMeetingCardDate">
                  {`${
                    !!hours
                      ? `${hours} ${hours === "01" ? "hour" : "hours"}`
                      : ""
                  } ${
                    !!minutes
                      ? `${minutes} ${minutes === "01" ? "min" : "mins"}`
                      : ""
                  } ${
                    !!seconds
                      ? `${seconds} ${seconds === "01" ? "sec" : "secs"}`
                      : ""
                  }`}{" "}
                  <span className="zoomMeetingdate">
                    {getDayWithPostfix(
                      moment(meeting?.startDate)?.format("DD MMM, YYYY")
                    )}
                  </span>
                </div>
              </span>
              {from === "PARTICIPANT" ? (
                <div className="roundName">
                  <Avatar
                    src={
                      meeting?.round?.imageURL?.includes(
                        "https://avataaars.io/"
                      ) || !meeting?.round?.imageURL
                        ? "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                        : meeting?.round?.imageURL
                    }
                  />
                  {meeting?.round?.submissionsSettings?.brand?.logo ? (
                    <div className="brandLogo">
                      <Image
                        src={meeting?.round?.submissionsSettings?.brand?.logo}
                        alt="round"
                        height={50}
                        width={50}
                        preview={false}
                      />
                    </div>
                  ) : null}
                  {meeting?.round?.roundName}
                </div>
              ) : null}
            </div>
          </div>
        </div>
        {meeting?.recordedChat?.download_url ||
        meeting?.recordedVideo?.download_url ? (
          <div className="zoomMeetingWidgetBoxHeaderRight">
            {/* {meeting?.recordedVideo?.download_url ||
          meeting?.recordedChat?.download_url ? (
            <div
              className="zoomRecordedMeetingLink"
              onClick={(e) => {
                e.stopPropagation();
                navigator.clipboard
                  .writeText(meeting?.recordedVideo?.password)
                  .then(() =>
                    dispatch(
                      notify({
                        type: "success",
                        message: "Password copied...!",
                      })
                    )
                  );
              }}
            >
              <span className="zoomRecordedMeetingLinkIcon">
                <CopyIcon />
              </span>
              <div className="zoomRecordedMeetingLinkText">
                {meeting?.recordedVideo?.password}
              </div>
            </div>
          ) : null} */}
            {meeting?.recordedChat?.download_url ? (
              <Button
                className="buttonCircle"
                onClick={() => seeTheChat(meeting?.recordedVideo?.play_url)}
              >
                <MessageNewIcon />
              </Button>
            ) : null}
            {meeting?.recordedVideo?.download_url ? (
              <Button
                // className="buttonCircle"
                onClick={
                  () => setDownloadModal(true)
                  // downloadTheMeeting(meeting?.recordedVideo?.download_url)
                }
              >
                <DownloadNewSmallIcon /> Download Recording
              </Button>
            ) : null}
          </div>
        ) : (
          <div className="accessNotificationText">
            You will be able to access the recording for this meeting shortly.
          </div>
        )}
      </div>
      <AppModal
        className="downloadRecordingModal"
        isVisible={downloadModal}
        onCancel={() => setDownloadModal(false)}
      >
        <div className="downloadRecordingModalContent">
          <div className="downloadRecordingModalImage">
            <Image src="https://rethink-competitions.s3.amazonaws.com/1710740650743_Frame_239397.png" />
          </div>
          <strong className="title">
            Hey! You will require this passcode to download this meeting.
          </strong>
          <div className="copylinkWrap">
            <div
              className="zoomRecordedMeetingLink"
              onClick={(e) => {
                e.stopPropagation();
                navigator.clipboard
                  .writeText(meeting?.recordedVideo?.password)
                  .then(() =>
                    dispatch(
                      notify({
                        type: "success",
                        message: "Password copied...!",
                      })
                    )
                  );
              }}
            >
              <span className="zoomRecordedMeetingLinkIcon">
                <CopyIcon />
              </span>
              <div className="zoomRecordedMeetingLinkText">
                {meeting?.recordedVideo?.password}
              </div>
            </div>
          </div>
          <div>
            <Button
              className="buttonBownloadRecording"
              type="primary"
              onClick={() =>
                downloadTheMeeting(meeting?.recordedVideo?.download_url)
              }
            >
              Download Recording
            </Button>
          </div>
        </div>
      </AppModal>
    </div>
  );
};

export default PreviousMeetCard;

//Structured Changed

// <div className="zoomPreviousMeetingCard">
//   <div className="zoomPreviousMeetingCardHeader">
//     <div className="zoomPreviousMeetingCardHeaderleft">
//       <div className="zoomPreviousMeetingCardInfo">
//         <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1707756519242_camera.png" />
//         <strong className="zoomPreviousMeetingCardTitle">
//           {meeting?.meetingName}
//         </strong>
//       </div>
//       <div className="zoomPreviousMeetingCardDate">
//         {`${hours ? `${hours}:` : ""}${minutes}`} min{" "}
//         <span className="zoomMeetingdate">
//           {getDayWithPostfix(
//             moment(meeting?.startDate)?.format("DD MMM, YYYY")
//           )}
//         </span>
//       </div>
//     </div>
//     {meeting?.recordedVideo?.download_url ? (
//       <div className="zoomPreviousMeetingCardHeaderDrop">
//         <AppDropDown
//           label={<DotsIcon />}
//           menu={dotsMenu}
//           onClick={(e) =>
//             e.key == 0
//               ? downloadTheMeeting(meeting?.recordedVideo?.download_url)
//               : seeTheChat(meeting?.recordedVideo?.play_url)
//           }
//         />
//       </div>
//     ) : null}
//   </div>
//   {/* <div className="zoomPreviousMeetingCardBody">
//     <div
//       className="zoomPreviousMeetingCardImage"
//       onClick={() =>
//         meeting?.recordedVideo?.play_url
//           ? seeTheChat(meeting?.recordedVideo?.play_url)
//           : null
//       }
//     >
//       <img
//         src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1708108106842_image.jpg"
//         alt=""
//       />
//     </div>
//     {meeting?.recordedVideo?.password ? (
//       <div
//         className="zoomRecordedMeetingLink"
//         onClick={(e) => {
//           e.stopPropagation();
//           navigator.clipboard
//             .writeText(meeting?.recordedVideo?.password)
//             .then(() =>
//               dispatch(
//                 notify({
//                   type: "success",
//                   message: "Password copied...!",
//                 })
//               )
//             );
//         }}
//       >
//         <span className="zoomRecordedMeetingLinkIcon">
//           <CopyIcon />
//         </span>
//         <div className="zoomRecordedMeetingLinkText">
//           {meeting?.recordedVideo?.password}
//         </div>
//       </div>
//     ) : null}
//     {from === "PARTICIPANT" ? (
//       <div className="zoomMeetingUser">
//         <Avatar src={meeting?.round?.imageURL} />
//         <div className="zoomMeetingUserText">
//           {meeting?.round?.roundName}
//         </div>
//       </div>
//     ) : null}
//   </div> */}
// </div>
