import { Avatar, Button, Image } from "antd";
import moment from "moment";
import { notify } from "../../../../Redux/Actions";
import { useDispatch } from "react-redux";
import Api from "../../../../services";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";
import { SettingsIcon } from "../../../../utility/iconsLibrary";
import { useState } from "react";
import ScheduleMeetModal from "../ScheduleMeetModal";

const UpcomingMeetCard = ({ from, meeting, containers, judges, round }) => {
  const dispatch = useDispatch();
  const [scheduleModal, setScheduleModal] = useState(false);
  const resendEmail = async () => {
    const response = await Api.post("/zoom/resendemail", {
      _id: meeting?._id,
    });
    if (response) {
      dispatch(
        notify({
          type: "success",
          message: "Emails has been sent successfully.",
        })
      );
    }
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

          {from === "ORGANISER" ||
          meeting?.settings?.join_before_host ||
          meeting?.meetingStartTime ? (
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
          ) : null}
          {from === "ORGANISER" ? (
            <Button onClick={resendEmail}>Resend Email</Button>
          ) : null}
          {from === "ORGANISER" ? (
            <Button
              className="buttonSettings"
              onClick={() => setScheduleModal(true)}
            >
              <SettingsIcon />
            </Button>
          ) : null}
        </div>
      </div>
      {!!meeting?.guests?.length ? (
        <div className="zoomMeetingWidgetBoxBody">
          {/* <div className="zoomMeetingJoinedUsersHolder">
            {!!meeting?.attendees?.length ? (
              <div className="zoomMeetingJoinedUsers">
                {meeting?.attendees?.map((u) =>
                  u?.imageURL ? (
                    <Avatar src={u?.imageURL} />
                  ) : (
                    <AppNameAvater user={u} />
                  )
                )}{" "}
                <span className="zoomMeetingMembersCounter">
                  {meeting?.attendees?.length}
                  people are in this meeting
                </span>
              </div>
            ) : null}
          </div> */}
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
        </div>
      ) : null}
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

        {from === "ORGANISER" ||
        meeting?.settings?.join_before_host ||
        meeting?.meetingStartTime ? (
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
        ) : null}
        {from === "ORGANISER" ? (
          <Button onClick={resendEmail}>Resend Email</Button>
        ) : null}
        {from === "ORGANISER" ? (
          <Button
            className="buttonSettings"
            onClick={() => setScheduleModal(true)}
          >
            <SettingsIcon />
          </Button>
        ) : null}
      </div>
      <ScheduleMeetModal
        isvisible={scheduleModal}
        closeHandler={() => setScheduleModal(false)}
        submitHandler={() => setScheduleModal(false)}
        round={round}
        containers={containers}
        judges={judges}
        from="UPDATE"
        meetDetails={meeting}
      />
    </div>
  );
};

export default UpcomingMeetCard;
