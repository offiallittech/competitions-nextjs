import { Avatar, Button, Checkbox } from "antd";
import AppModal from "../../../AppModal";
import { useEffect, useState } from "react";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";
import { useSelector } from "react-redux";

const NewMeetingMemberSelection = ({
  isVisible,
  onCancel,
  round,
  judges,
  containers,
  handleNewMeeting,
}) => {
  const [allParticipants, setAllParticipants] = useState(false);
  const roomState = useSelector((state) => state.rooms);
  const [allJudges, setAllJudges] = useState(false);
  const [newGuests, setNewGuests] = useState([]);
  const [attendees, setAttendees] = useState([]);
  const capitalizeFirstLetter = (line) => {
    return line
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  useEffect(() => {
    let newUsers = [];
    containers?.forEach((cont) => {
      cont?.users?.forEach((u) => {
        newUsers.push({
          email: u?.email,
          status: u?.status,
          fullName: `${u?.firstName} ${u?.lastName ? u?.lastName : ""}`,
          imageURL: u?.imageURL,
          containerName: cont?.containerName,
          containerCode: cont?.containerCode,
          containerImage: cont?.imageURL ? cont?.imageURL : cont?.emojiObject,
        });
      });
    });
    setAttendees(newUsers);
  }, [containers]);
  const handleAllJudges = (e) => {
    setAllJudges(e.target.checked);
    if (e.target.checked) {
      setNewGuests(
        judges?.map((j) => ({
          fullName: `${capitalizeFirstLetter(j?.firstName)} ${
            j?.lastName ? capitalizeFirstLetter(j?.lastName) : ""
          }`,
          imageURL: j?.imageURL,
          email: j?.email,
          selected: true,
        }))
      );
    } else {
      setNewGuests([]);
    }
  };
  return (
    <AppModal className="newMeetingModal" isVisible={isVisible} onCancel={onCancel}>
      <div className="newMeetingModalContent">
        <div className="newMeetingModalImage">
          <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1707756519242_camera.png" />
        </div>
        <div className="newMeetingModalHead">
          <strong className="title">Start a new Meeting with</strong>
          <span className="textNote">Select attendees to start this meeting </span>
        </div>
        <div className="checkElement">
          <Checkbox checked={true} />
          <span className="textLabel">All participants within{" "}
          {roomState?.all?.find(
            (item) => item?.roomCode === round?.assignedRoomCode
          )?.roomName || "Qualified"}{" "}
          List</span>
        </div>
        <div className="newMeetingModalBody">
          <div className="checkElement">
            <Checkbox checked={allJudges} onChange={handleAllJudges} /> 
            <span className="textLabel">All Invited/Onboarded Judges within this round</span>
          </div>
          <div className="newMeetingUsers">
            <span className="subtext">Or Select From Invited/Onboarded Judges</span>
            <div>
              {!!judges?.length ? (
                <div className="form-row invitedJudgesRow">
                  <span className="subtext">Select from invited judges</span>
                  <div className="invitedJudgesholder">
                    {judges?.map((j, ix) => (
                      <div
                        className={`invitedJudgesBox ${
                          newGuests?.find((i, ix) => i?.email === j?.email)
                            ?.selected
                            ? "selected"
                            : ""
                        }`}
                        key={ix}
                        onClick={() => {
                          if (
                            newGuests?.find((i) => i?.email === j?.email)
                              ?.selected
                          ) {
                            setNewGuests((prev) =>
                              prev?.filter((d, id) => d?.email !== j?.email)
                            );
                            setAllJudges(false);
                          } else {
                            setNewGuests((prev) => [
                              ...prev,
                              {
                                fullName: `${capitalizeFirstLetter(
                                  j?.firstName
                                )} ${
                                  j?.lastName
                                    ? capitalizeFirstLetter(j?.lastName)
                                    : ""
                                }`,
                                imageURL: j?.imageURL,
                                email: j?.email,
                                selected: true,
                              },
                            ]);
                          }
                        }}
                      >
                        <div className="invitedJudgesBoxHolder">
                          <div className="invitedJudgesBoxAvatar">
                            {j?.imageURL ? (
                              <Avatar src={j?.imageURL} />
                            ) : (
                              <AppNameAvater user={j} />
                            )}
                          </div>
                          <div className="invitedJudgesBoxTextbox">
                            <div className="invitedJudgesBoxTitle">
                              {j?.firstName} {j?.lastName ? j?.lastName : ""}
                            </div>
                            <div className="invitedJudgesBoxEmail">
                              {j?.email}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
        <div>
          <Button
            className="buttonStartMeeting"
            type="primary"
            onClick={() => handleNewMeeting({ attendees, guests: newGuests })}
          >
            Start Meeting
          </Button>
        </div>
      </div>
    </AppModal>
  );
};

export default NewMeetingMemberSelection;
