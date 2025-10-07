import { Avatar, Button, Image } from "antd";
import moment from "moment";
import { useDispatch } from "react-redux";
import { notify } from "../../../../Redux/Actions";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";
import { useEffect, useState } from "react";

const OngoingMeetCard = ({ from, meeting }) => {
  const dispatch = useDispatch();
  const [timeElapsed, setTimeElapsed] = useState(moment.duration());

  useEffect(() => {
    const interval = setInterval(() => {
      const currentTime = moment();
      const elapsedTime = moment.duration(
        currentTime.diff(meeting?.meetingStartTime)
      );
      setTimeElapsed(elapsedTime);
    }, 1000);

    return () => clearInterval(interval);
  }, [meeting?.meetingStartTime]);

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

  const getUniqueElements = (dataArray) => {
    let uniqueIds = {};
    let uniqueArray = [];

    dataArray.forEach((item) => {
      if (!uniqueIds[item.user_id]) {
        uniqueIds[item.user_id] = true;
        uniqueArray.push(item);
      }
    });

    return uniqueArray;
  };

  const formatTime = (num) => String(num).padStart(2, "0");

  return (
    <div className="zoomMeetingWidgetBox currentMeeting">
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
              {meeting?.meetingStartTime ? (
                <span className="callDuration">
                  {formatTime(timeElapsed?.hours())}:
                  {formatTime(timeElapsed?.minutes())}:
                  {formatTime(timeElapsed?.seconds())}
                </span>
              ) : null}
              <span className="callDate">
                {moment(meeting?.startTime).format("hh:mm A")},{" "}
                {getDayWithPostfix(
                  moment(meeting?.startDate)?.format("DD MMM, YYYY")
                )}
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
        <div className="zoomMeetingWidgetBoxHeaderRight">
          <Button
            onClick={() => {
              navigator.clipboard.writeText(meeting?.meetingLink).then(() =>
                dispatch(
                  notify({
                    type: "success",
                    message: "Meeting Copied to clipboard",
                  })
                )
              );
            }}
          >
            Copy Invite Link
          </Button>
          <Button
            onClick={() => {
              // let a = document.createElement("a");
              // a.target = "_blank";
              // a.href = meeting?.meetingLink;
              // a.click();
              // window.open(meeting?.meetingLink, "_blank");
              const newWindow = window.open(
                meeting?.meetingLink,
                "_blank",
                "width=1000,height=1000"
              );
              if (newWindow) {
                newWindow.focus();
              }
            }}
          >
            Join Meeting
          </Button>
          {/* <Button className="buttonSettings">
            <SettingsIcon />
          </Button> */}
        </div>
      </div>
      <div className="zoomMeetingWidgetBoxBody">
        {!!meeting?.participant?.length ? (
          meeting?.participant?.length === 1 &&
          meeting?.participant?.[0]?.email ==
            "slamitt.rethink@gmail.com" ? null : (
            <div className="zoomMeetingJoinedUsersHolder">
              <div className="zoomMeetingJoinedUsers">
                {getUniqueElements(meeting?.participant)?.map((u) =>
                  meeting?.attendees?.find((it) => it?.email === u?.email)
                    ?.imageURL ? (
                    <Avatar
                      src={
                        meeting?.attendees?.find((it) => it?.email === u?.email)
                          ?.imageURL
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
                )}{" "}
                <span className="zoomMeetingMembersCounter">
                  {getUniqueElements(meeting?.participant)?.length}{" "}
                  {getUniqueElements(meeting?.participant)?.length > 1
                    ? "people are"
                    : "person is"}{" "}
                  in this meeting
                </span>
              </div>
            </div>
          )
        ) : null}
        {!!meeting?.guests?.length ? (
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
      <div className="zoomMeetingWidgetBoxMobileButtons">
        <Button
          onClick={() => {
            navigator.clipboard.writeText(meeting?.meetingLink).then(() =>
              dispatch(
                notify({
                  type: "success",
                  message: "Meeting Copied to clipboard",
                })
              )
            );
          }}
        >
          Copy Invite Link
        </Button>
        <Button
          onClick={() => {
            // let a = document.createElement("a");
            // a.target = "_blank";
            // a.href = meeting?.meetingLink;
            // a.click();
            // window.open(meeting?.meetingLink, "_blank");
            const newWindow = window.open(
              meeting?.meetingLink,
              "_blank",
              "width=1000,height=1000"
            );
            if (newWindow) {
              newWindow.focus();
            }
          }}
        >
          Join Meeting
        </Button>
        {/* <Button className="buttonSettings">
          <SettingsIcon />
        </Button> */}
      </div>
    </div>
  );
};

export default OngoingMeetCard;
