import { Avatar, Button, Typography, Image } from "antd";
import OngoingMeetCard from "../OngoingMeetCard";
import UpcomingMeetCard from "../UpcomingMeetCard";
import PreviousMeetCard from "../PreviousMeetCard";
import { useState } from "react";
import ScheduleMeetModal from "../ScheduleMeetModal";
import { encodeBase64 } from "../../../../utility/common";
import { ZOOM_CLIENT_ID } from "../../../../utility/constants";
import NewMeetingMemberSelection from "../NewMeetingMemberSelection";
import { useRouter } from "next/router";
import ZoomDropdown from "../ZoomDropdown";

const ZoomTabModule = ({
  from = "ORGANISER",
  competition,
  meetings,
  containers,
  judges,
  round,
}) => {
  const upcomings = meetings?.filter((item) => item?.status === "UPCOMING");
  const ongoings = meetings?.filter(
    (item) =>
      item?.status === "ONGOING" &&
      (!competition || competition?.status === "ACTIVE")
  );
  const previous = meetings?.filter(
    (item) =>
      item?.status === "PREVIOUS" &&
      (!competition || competition?.status === "ACTIVE")
  );
  const router = useRouter();
  const [isZoomModal, setZoomModal] = useState(false);
  const [newMeetingMemberModal, setNewMeetingMemberModal] = useState(false);
  const newMeetingController = () => {
    if (!!judges?.length) setNewMeetingMemberModal(true);
    else handleNewMeeting({ attendees: [], guests: [] });
  };
  const handleNewMeeting = (payload) => {
    const encodedPayload = encodeBase64(payload);
    const redirectUri = encodeURIComponent(
      `${process.env.NEXT_PUBLIC_NEXT_URL}/auth/competitions/o/${round?.competitionCode}?content=round&compRoundCode=${round?.competitionRoundCode}&meeting=new&payloadForMeet=${encodedPayload}`
    );
    router.replace(
      `https://zoom.us/oauth/authorize?client_id=${ZOOM_CLIENT_ID}&response_type=code&redirect_uri=${redirectUri}&scope=meeting:write`
    );
  };

  const zoomOptions = [
    {
      className: meetings?.filter((item) => item?.status === "ONGOING")?.length
        ? "disable"
        : "",
      value: "newMeet",
      label: "New Meeting",
      image:
        "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1707757162257_newmeeting.png",
    },
    {
      value: "schedule",
      label: "Schedule",
      image:
        "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1707757184889_schedule.png",
    },
  ];

  const zoomHandler = (e) => {
    if (Number(e.key) === 1) {
      setZoomModal(true);
    } else if (
      Number(e.key) === 0 &&
      !meetings?.filter((item) => item?.status === "ONGOING")?.length
    ) {
      if (!!judges?.length) setNewMeetingMemberModal(true);
      else handleNewMeeting({ attendees: [], guests: [] });
    }
  };

  return (
    <div className="zoomMeetingWidgetBlock">
      <div className="meetingPlaceholderBlockWrap">
        {!previous?.length && !ongoings?.length && !upcomings?.length ? (
          <>
            <div className="meetingButtonsMobile meetingPlaceholderBlock">
              <div className="meetingButtonsMobileHolder">
                <div className="tasksContentPlaceholder">
                  <div className="tasksContentPlaceholderInner">
                    <div className="tasksContentPlaceholderImage">
                      {/* <Image src="https://rethink-competitions.s3.amazonaws.com/1715280743421_image_408.png" /> */}
                      <Image
                        src="https://rethink-competitions.s3.amazonaws.com/1721287295630_image_342.png"
                        alt="Meetings"
                      />
                    </div>
                    <span className="tasksContentPlaceholderText">
                      {/* All your meetings will show here */}
                      Setup zoom meetings with your participants,
                      <br /> Judges and Mentors
                    </span>
                  </div>
                </div>
                <div className="meetingButtonsMobile">
                  <Button
                    className="buttonMetting"
                    onClick={() => setZoomModal(true)}
                  >
                    <Image
                      preview={false}
                      alt="Schedule"
                      src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1707757184889_schedule.png"
                    />
                    Schedule
                  </Button>
                  <Button
                    className="buttonMetting newMeeting"
                    onClick={newMeetingController}
                  >
                    <Image
                      preview={false}
                      alt="New Meeting"
                      src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1707757162257_newmeeting.png"
                    />
                    New Meeting
                  </Button>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>
      {from === "ORGANISER" ? (
        <>
          {!previous?.length &&
          !ongoings?.length &&
          !upcomings?.length ? null : (
            <div className="zoomDropdownOpenerBlock">
              <ZoomDropdown
                disabled={competition?.status === "CONCLUDED"}
                className="zoomDropdownOpener"
                label={"+ Meet"}
                menu={zoomOptions}
                onClick={zoomHandler}
              />
            </div>
          )}
          <div className="meetingButtonsMobile">
            <Button
              className="buttonMetting"
              onClick={() => setZoomModal(true)}
            >
              <Image
                preview={false}
                alt="Schedule"
                src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1707757184889_schedule.png"
              />
              Schedule
            </Button>
            <Button
              className="buttonMetting newMeeting"
              onClick={newMeetingController}
            >
              <Image
                preview={false}
                alt="New Meeting"
                src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1707757162257_newmeeting.png"
              />
              New Meeting
            </Button>
          </div>
        </>
      ) : null}
      {!!ongoings?.length ? (
        <div className="zoomMeetingWidgetRow">
          {ongoings?.map((meeting) => (
            <OngoingMeetCard from={from} meeting={meeting} />
          ))}
        </div>
      ) : null}
      {!!upcomings?.length ? (
        <div className="zoomMeetingWidgetRow">
          <strong className="zoomMeetingWidgetRowTitle">
            Upcoming Meetings
          </strong>
          {upcomings?.map((meeting) => (
            <UpcomingMeetCard
              from={from}
              containers={containers}
              meeting={meeting}
              judges={judges}
              round={round}
            />
          ))}
        </div>
      ) : null}
      {!!previous?.length ? (
        <div className="zoomMeetingWidgetRow">
          <strong className="zoomMeetingWidgetRowTitle">
            Previous Meetings
          </strong>
          {/* <Typography.Text className="w-[80%] draftTextInfo">
            You will be able to access this meeting recording in 10 minutes
          </Typography.Text> */}
          <div className="zoomWidgetPreviousMeetings">
            {previous?.map((meeting) => (
              <PreviousMeetCard from={from} meeting={meeting} />
            ))}
          </div>
        </div>
      ) : null}
      <ScheduleMeetModal
        isvisible={isZoomModal}
        closeHandler={() => setZoomModal(false)}
        submitHandler={() => setZoomModal(false)}
        round={round}
        containers={containers}
        judges={round?.Judges}
      />
      <NewMeetingMemberSelection
        isVisible={newMeetingMemberModal}
        onCancel={() => setNewMeetingMemberModal(false)}
        round={round}
        judges={judges}
        containers={containers}
        handleNewMeeting={handleNewMeeting}
      />
    </div>
  );
};

export default ZoomTabModule;
