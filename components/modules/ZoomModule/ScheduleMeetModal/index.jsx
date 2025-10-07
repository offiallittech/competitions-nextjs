import {
  Avatar,
  Button,
  Carousel,
  Checkbox,
  Collapse,
  DatePicker,
  Input,
  Popconfirm,
  TimePicker,
} from "antd";
import AppModal from "../../../AppModal";
import { useEffect, useState } from "react";
import moment from "moment";
import ZoomSelect from "../ZoomSelect";
import {
  AngelLeftIcon,
  ArrowBackIcon,
  ArrowDownIcon,
  AttachmentIcon,
  CrossIcon,
  CrossThickIcon,
} from "../../../../utility/iconsLibrary";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";
import AppCustomPicker from "../../../AppCustomPicker";
import { useRouter } from "next/router";
import {
  compareArrays,
  compareObjects,
  encodeBase64,
  isValidEmail,
  isValidURL,
} from "../../../../utility/common";
import Api from "../../../../services";
import momenttz from "moment-timezone";
import AppSelect from "../../../AppSelect";
import TimezoneSelect from "../timezoneSelect";
import { ZOOM_CLIENT_ID } from "../../../../utility/constants";
import axios from "axios";
import { useSelector } from "react-redux";
import ZoomPopConfirm from "../ZoomPopConfirm";

const SpecialGuestSection = ({
  data,
  idx,
  newGuests,
  setNewGuests,
  judges,
  disabledState,
  users,
  from,
}) => {
  const [error, setError] = useState(false);
  const [errMessage, setErrMessage] = useState("");
  const [validLink, setValidLink] = useState(true);

  const capitalizeFirstLetter = (line) => {
    return line
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="specialGuestsRow" key={idx}>
      <div className="form-row border-dashed">
        <strong className="subtitle p-0">Type</strong>
        <div className="advancedOptionsHolder">
          <div className="advancedOptionsWrap">
            <div className="radioWrap">
              <Checkbox
                checked={data?.type === "judge"}
                onChange={() => {
                  // if (data?.type !== "judge") {
                  //   setValidLink(true);
                  //   setError(false);
                  //   setErrMessage("");
                  // }
                  setNewGuests((prev) =>
                    prev?.map((item, i) =>
                      i === idx
                        ? {
                            ...item,
                            type: "judge",
                          }
                        : item
                    )
                  );
                }}
              />
              <span className="lblText">Judge</span>
            </div>
            <div className="radioWrap">
              <Checkbox
                checked={data?.type === "mentor"}
                onChange={() => {
                  // if (data?.type !== "mentor") {
                  //   setValidLink(true);
                  //   setError(false);
                  //   setErrMessage("");
                  // }
                  setNewGuests((prev) =>
                    prev?.map((item, i) =>
                      i === idx
                        ? {
                            ...item,
                            type: "mentor",
                          }
                        : item
                    )
                  );
                }}
              />
              <span className="lblText">Mentor</span>
            </div>
            <div className="radioWrap">
              <Checkbox
                checked={data?.type === "other"}
                onChange={() => {
                  // if (data?.type !== "other") {
                  //   setValidLink(true);
                  //   setError(false);
                  //   setErrMessage("");
                  // }
                  setNewGuests((prev) =>
                    prev?.map((item, i) =>
                      i === idx
                        ? {
                            ...item,
                            type: "other",
                          }
                        : item
                    )
                  );
                }}
              />

              <span className="lblText">Other</span>
            </div>
          </div>
        </div>
        {!!idx ? (
          <div
            className="deleteRowButton"
            onClick={() =>
              setNewGuests((prev) => prev?.filter((item, i) => i !== idx))
            }
          >
            <CrossIcon />
          </div>
        ) : null}
      </div>
      {!!judges?.length && data?.type === "judge" ? (
        <div className="form-row invitedJudgesRow">
          <span className="subheading">Select from invited judges</span>
          {/* <Carousel
          autoplay={false}
          slidesPerRow={3}
          customButtonGroup={<ButtonGroup />}
        > */}
          <div className="invitedJudgesholder">
            {judges?.map((j, ix) => (
              <div
                className={`invitedJudgesBox ${
                  newGuests?.find((i, ix) => ix == idx && i?.email === j?.email)
                    ?.selected && !error
                    ? "selected"
                    : ""
                } ${
                  newGuests?.find((i, ix) => ix != idx && i?.email === j?.email)
                    ?.selected
                    ? "greyedOut"
                    : ""
                }`}
                key={ix}
                onClick={() => {
                  setError(false);
                  disabledState(false);
                  if (
                    !newGuests?.find(
                      (i, ix) => ix != idx && i?.email === j?.email
                    )?.selected
                  )
                    if (
                      newGuests?.find(
                        (i, ix) => ix == idx && i?.email === j?.email
                      )?.selected
                    ) {
                      setNewGuests((prev) =>
                        prev?.map((item, i) =>
                          i === idx
                            ? {
                                ...item,
                                fullName: "",
                                imageURL: "",
                                email: "",
                                selected: false,
                              }
                            : item
                        )
                      );
                    } else {
                      setNewGuests((prev) =>
                        prev?.map((item, i) =>
                          i === idx
                            ? {
                                ...item,
                                fullName: `${capitalizeFirstLetter(
                                  j?.firstName
                                )} ${
                                  j?.lastName
                                    ? capitalizeFirstLetter(j?.lastName)
                                    : ""
                                }`,
                                imageURL: {
                                  url: j?.imageURL,
                                  type: j?.imageURL ? "LINK" : "",
                                },
                                email: j?.email,
                                selected: true,
                              }
                            : item
                        )
                      );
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
                    <div className="invitedJudgesBoxEmail">{j?.email}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* </Carousel> */}
        </div>
      ) : null}
      <div className="form-row">
        <span className="subtitle">Email</span>
        <Input
          placeholder="Eg: johndoe@gmail.com"
          value={data?.email}
          onChange={(e) => {
            if (!isValidEmail(e.target.value)) {
              setErrMessage("Please enter an valid email!");
              setError(true);
              disabledState(true);
            } else {
              if (newGuests?.find((item) => item?.email === e.target.value)) {
                setErrMessage(
                  "This email has already been added to the special guest list"
                );
                setError(true);
                disabledState(true);
              } else if (
                users?.find((item) => item?.value === e.target.value)
              ) {
                setErrMessage(
                  "This email has already been added in the attendees list"
                );
                setError(true);
                disabledState(true);
              } else {
                setError(false);
                disabledState(false);
              }
            }
            setNewGuests((prev) =>
              prev?.map((item, i) =>
                i === idx ? { ...item, email: e.target.value } : item
              )
            );
          }}
        />
        {/* This email has already been added to the special guest list */}
        {error ? (
          <div className="errorMessage" style={{ color: "red" }}>
            {errMessage}
          </div>
        ) : null}
      </div>
      <div className="form-row">
        <div className="attachmentInput">
          <AttachmentIcon />
          <Input
            placeholder="Attach Link to Profile"
            value={data?.link}
            onChange={async (e) => {
              if (isValidURL(e.target.value)) {
                setValidLink(true);
              } else {
                setValidLink(false);
              }
              setNewGuests((prev) =>
                prev?.map((item, i) =>
                  i === idx ? { ...item, link: e.target.value } : item
                )
              );
            }}
            onBlur={(e) => {}}
            // onBlur={async (e) => {
            //   const res = await axios
            //     .get(e.target.value)
            //     .then((res) => {
            //       if (
            //         res?.status &&
            //         res?.data &&
            //         !JSON.stringify(res?.data).includes("html")
            //       ) {
            //         setValidLink(true);
            //         setNewGuests((prev) =>
            //           prev?.map((item, i) =>
            //             i === idx
            //               ? {
            //                   ...item,
            //                   imageURL: { type: "LINK", url: e.target.value },
            //                 }
            //               : item
            //           )
            //         );
            //       }
            //     })
            //     .catch((er) => {
            //       setValidLink(false);
            //       setNewGuests((prev) =>
            //         prev?.map((item, i) =>
            //           i === idx
            //             ? {
            //                 ...item,
            //                 imageURL: { type: "LINK", url: "" },
            //               }
            //             : item
            //         )
            //       );
            //     });
            // }}
          />
        </div>
        {!validLink && data?.link ? (
          <div className="errorMessage" style={{ color: "red" }}>
            URL is invalid
          </div>
        ) : null}
      </div>
      <div className="form-row personalDetails">
        <span className="subtitle">Personal Details</span>
        <div className="personalDetailsRow">
          <div className="personalDetailsAvatarField">
            <div className="personalDetailsAvatar">
              <AppCustomPicker
                defaultValue={data?.imageURL}
                onImageSelected={(e) => {
                  setNewGuests((prev) =>
                    prev?.map((item, i) =>
                      i === idx ? { ...item, imageURL: e } : item
                    )
                  );
                }}
                showClearButton={false}
                imageOnly={true}
              />
            </div>
            <div className="personalDetailsInput">
              <Input
                placeholder="Full Name"
                value={data?.fullName}
                onChange={(e) =>
                  setNewGuests((prev) =>
                    prev?.map((item, i) =>
                      i === idx
                        ? {
                            ...item,
                            fullName: capitalizeFirstLetter(e.target.value),
                          }
                        : item
                    )
                  )
                }
              />
            </div>
          </div>
          <div className="personalDetailsTextarea">
            <textarea
              className="ant-input"
              placeholder="Add Description"
              value={data?.description}
              onChange={(e) =>
                setNewGuests((prev) =>
                  prev?.map((item, i) =>
                    i === idx ? { ...item, description: e.target.value } : item
                  )
                )
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const ScheduleMeetModal = ({
  from = "NEW",
  meetDetails = {},
  isvisible,
  closeHandler,
  submitHandler,
  round,
  containers,
  // judges,
}) => {
  const getUniqueJudges = (judges) => {
    const uniqueJudgesMap = judges.reduce((map, judge) => {
      // Using email as the unique key
      map[judge.email.toLowerCase()] = judge;
      return map;
    }, {});

    // Extracting values from the map to get unique judges
    const uniqueJudges = Object.values(uniqueJudgesMap);
    return uniqueJudges;
  };
  const rounds = useSelector((state) => state.competition.allRounds);
  let judges = !!rounds.flatMap((rnd) => rnd.Judges)?.filter((item) => item)
    ?.length
    ? getUniqueJudges(rounds.flatMap((rnd) => rnd.Judges))
    : [];
  const router = useRouter();
  const [addGuest, setAddGuest] = useState(false);
  const [users, setUsers] = useState([]);
  const [timezones, setTimezones] = useState([]);
  const [selectedTimeZone, setSelectedTimeZone] = useState("Asia/Kolkata");
  const [isDisable, setDisable] = useState(false);
  const [details, setDetails] = useState({
    meetingName: "",
    startDate: "",
    startTime: "",
    endDate: "",
    endTime: "",
    attendees: [],
    guests: [],
    settings: {
      join_before_host: false,
      mute_upon_entry: false,
      auto_recording: true,
      waiting_room: true,
      host_video: false,
      participant_video: false,
      audio: true,
    },
  });
  const [newGuests, setNewGuests] = useState([
    {
      type: "judge",
      email: "",
      link: "",
      imageURL: "",
      fullName: "",
      description: "",
      selected: false,
    },
  ]);

  useEffect(() => {
    if (from === "UPDATE") {
      if (meetDetails?.timezone) setSelectedTimeZone(meetDetails?.timezone);
      setDetails({
        meetingName: meetDetails?.meetingName,
        startDate: meetDetails?.startDate,
        startTime: meetDetails?.startTime,
        endDate: meetDetails?.endDate,
        endTime: meetDetails?.endTime,
        guests: meetDetails?.guests?.map((item) => ({
          ...item,
          selected: true,
        })),
        attendees: meetDetails?.attendees?.map((item) => item?.email),
        settings: {
          auto_recording:
            meetDetails?.settings?.auto_recording === "none" ? false : true,
          audio: meetDetails?.settings?.audio === "both" ? true : false,
          host_video: meetDetails?.settings?.host_video,
          join_before_host: meetDetails?.settings?.join_before_host,
          mute_upon_entry: meetDetails?.settings?.mute_upon_entry,
          participant_video: meetDetails?.settings?.participant_video,
          waiting_room: meetDetails?.settings?.waiting_room,
        },
      });

      setNewGuests(
        !!meetDetails?.guests?.length
          ? meetDetails?.guests?.map((item) => ({
              ...item,
              selected: true,
              imageURL: { type: "LINK", url: item?.imageURL },
            }))
          : [
              {
                type: "judge",
                email: "",
                link: "",
                imageURL: "",
                fullName: "",
                description: "",
                selected: false,
              },
            ]
      );
    }
  }, [from, meetDetails, isvisible]);

  useEffect(() => {
    let newUsers = [];
    containers?.forEach((cont) => {
      cont?.users?.forEach((u) => {
        newUsers.push({
          value: u?.email,
          status: u?.status,
          label: `${u?.firstName} ${u?.lastName ? u?.lastName : ""}`,
          imageURL: u?.imageURL,
          containerName: cont?.containerName,
          containerCode: cont?.containerCode,
          containerImage: cont?.imageURL ? cont?.imageURL : cont?.emojiObject,
        });
      });
    });
    setUsers(newUsers);
    if (!details?.attendees?.length)
      setDetails((prev) => ({
        ...prev,
        attendees: newUsers?.map((item) => item?.value),
      }));
  }, [containers]);

  useEffect(() => {
    const fetchTimezones = async () => {
      const timezones = moment.tz.names().map((name) => {
        const offset = moment.tz(name).format("Z");
        return { name, offset };
      });
      // const timezones = momenttz.tz.names();
      setTimezones(timezones);
    };
    fetchTimezones();
  }, []);

  // Calculate default start date and time
  const now = moment().tz(selectedTimeZone);
  let defaultStartDate;
  if (now.minute() < 30) {
    defaultStartDate = now?.clone().startOf("hour").minutes(30);
  } else {
    defaultStartDate = now?.clone().startOf("hour").add(1, "hour").minutes(0);
  }
  const defaultStartTime = defaultStartDate?.clone();

  // Calculate default end date and time
  const defaultEndDate = defaultStartDate
    .clone()
    .add(1, "hour")
    .minutes(defaultStartDate.minutes());

  const handleSchedule = async () => {
    let payload = { ...details, meetingDate: "", meetingTime: "" };
    if (!payload.startDate) {
      payload.startDate = moment(defaultStartDate).tz(selectedTimeZone);
      payload.meetingDate = moment(defaultStartDate)
        .tz(selectedTimeZone)
        .format("YYYY/MM/DD");
    } else {
      payload.startDate = moment(payload.startDate).tz(selectedTimeZone);
      payload.meetingDate = moment(payload.startDate)
        .tz(selectedTimeZone)
        .format("YYYY/MM/DD");
    }
    if (!payload.startTime) {
      payload.startTime = moment(defaultStartTime).tz(selectedTimeZone);
      payload.meetingTime = moment(defaultStartTime)
        .tz(selectedTimeZone)
        .format("hh:mm A");
    } else {
      payload.startTime = moment(payload.startTime).tz(selectedTimeZone);
      payload.meetingTime = moment(payload.startTime)
        .tz(selectedTimeZone)
        .format("hh:mm A");
    }
    if (!payload.endDate) {
      payload.endDate = moment(defaultEndDate).tz(selectedTimeZone);
    } else {
      payload.endDate = moment(payload.endDate).tz(selectedTimeZone);
    }
    if (!payload.endTime) {
      payload.endTime = moment(defaultEndDate).tz(selectedTimeZone);
    } else {
      payload.endTime = moment(payload.endTime).tz(selectedTimeZone);
    }
    if (!payload.competitionRoundCode) {
      payload.competitionRoundCode = round?.competitionRoundCode;
    }
    if (!payload?.competitionCode) {
      payload.competitionCode = round?.competitionCode;
    }
    if (!payload?.meetingName) {
      payload.meetingName = payload.meetingName;
    }

    if (payload.settings.auto_recording)
      payload.settings.auto_recording = "cloud";
    else payload.settings.auto_recording = "none";

    if (payload.settings.audio) payload.settings.audio = "both";
    else payload.settings.audio = "telephony";

    if (selectedTimeZone) {
      payload.timezone = selectedTimeZone;
    } else {
      payload.timezone = "Asia/Kolkata";
    }

    const att = payload?.attendees?.map((a) =>
      users?.find((i) => i?.value === a)
    );

    payload.attendees = att?.map((i) => ({
      ...i,
      email: i?.value,
      firstName: i?.label?.split(" ")?.[0],
      lastName: i?.label?.split(" ")?.[1],
    }));

    payload.guests = payload?.guests?.map((item) => ({
      ...item,
      imageURL:
        typeof item?.imageURL === "string" && item?.imageURL
          ? item?.imageURL
          : item?.imageURL?.url,
    }));

    if (from == "NEW") {
      const encodedPayload = encodeBase64(payload);
      const competitionCode = round?.competitionCode;
      const redirectUri = encodeURIComponent(
        `${process.env.NEXT_PUBLIC_NEXT_URL}/auth/competitions/o/${competitionCode}?content=round&compRoundCode=${round?.competitionRoundCode}&payloadForMeet=${encodedPayload}`
      );

      router.replace(
        `https://zoom.us/oauth/authorize?client_id=${ZOOM_CLIENT_ID}&response_type=code&redirect_uri=${redirectUri}&scope=meeting:write`
      );
    } else if (from === "UPDATE") {
      const encodedPayload = encodeBase64({
        ...payload,
        zoomMeetingId: meetDetails?.zoomMeetingId,
      });
      const competitionCode = round?.competitionCode;
      const redirectUri = encodeURIComponent(
        `${process.env.NEXT_PUBLIC_NEXT_URL}/auth/competitions/o/${competitionCode}?content=round&compRoundCode=${round?.competitionRoundCode}&payloadForMeet=${encodedPayload}&update=true`
      );

      router.replace(
        `https://zoom.us/oauth/authorize?client_id=${ZOOM_CLIENT_ID}&response_type=code&redirect_uri=${redirectUri}&scope=meeting:write`
      );
    }
  };

  const handleCancelMeeting = () => {
    const payload = {
      zoomMeetingId: meetDetails?.zoomMeetingId,
      competitionCode: round?.competitionCode,
      competitionRoundCode: round?.competitionRoundCode,
    };
    const encodedPayload = encodeBase64(payload);
    const redirectUri = encodeURIComponent(
      `${process.env.NEXT_PUBLIC_NEXT_URL}/auth/competitions/o/${round?.competitionCode}?content=round&compRoundCode=${round?.competitionRoundCode}&payloadForMeet=${encodedPayload}&cancelMeeting=true`
    );

    router.replace(
      `https://zoom.us/oauth/authorize?client_id=${ZOOM_CLIENT_ID}&response_type=code&redirect_uri=${redirectUri}&scope=meeting:write`
    );
  };

  const handleAllSelectAttendee = () => {
    setDetails((prev) => ({
      ...prev,
      attendees: users.map((item) => item?.value),
    }));
  };

  const disabledState = (val) => {
    setDisable(val);
  };

  const onCancel = () => {
    setDetails({
      meetingName: "",
      startDate: "",
      startTime: "",
      endDate: "",
      endTime: "",
      attendees: users?.map((item) => item?.value),
      guests: [],
      settings: {
        join_before_host: false,
        mute_upon_entry: false,
        auto_recording: true,
        waiting_room: true,
        host_video: false,
        participant_video: false,
        audio: "both",
      },
    });
    setNewGuests([
      {
        type: "judge",
        email: "",
        link: "",
        imageURL: "",
        fullName: "",
        description: "",
        selected: false,
      },
    ]);
    setAddGuest(false);
    closeHandler();
  };

  const disabledTime = () => {
    const currentHour = moment().hour();
    const currentMinute = moment().minute();
    const currentSecond = moment().second();

    return {
      disabledHours: () => {
        const hours = [];
        for (let i = 0; i < currentHour; i++) {
          hours.push(i);
        }
        return hours;
      },
      disabledMinutes: (selectedHour) => {
        if (selectedHour === currentHour) {
          const minutes = [];
          for (let i = 0; i < currentMinute; i++) {
            minutes.push(i);
          }
          return minutes;
        }
      },
      disabledSeconds: (selectedHour, selectedMinute) => {
        if (selectedHour === currentHour && selectedMinute === currentMinute) {
          const seconds = [];
          for (let i = 0; i < currentSecond; i++) {
            seconds.push(i);
          }
          return seconds;
        }
      },
    };
  };
  const disabledEndTime = () => {
    const currentHour = !details?.startTime
      ? moment().add(2, "hour").hour()
      : moment(details?.startTime).add(1, "hour")?.hour();
    const currentMinute = !details?.startTime
      ? moment().minute()
      : moment(details?.startTime)?.minute();
    const currentSecond = !details?.startTime
      ? moment().second()
      : moment(details?.startTime)?.second();

    return {
      disabledHours: () => {
        const hours = [];
        for (let i = 0; i < currentHour; i++) {
          hours.push(i);
        }
        return hours;
      },
      disabledMinutes: (selectedHour) => {
        if (selectedHour === currentHour) {
          const minutes = [];
          for (let i = 0; i < currentMinute; i++) {
            minutes.push(i);
          }
          return minutes;
        }
      },
      disabledSeconds: (selectedHour, selectedMinute) => {
        if (selectedHour === currentHour && selectedMinute === currentMinute) {
          const seconds = [];
          for (let i = 0; i < currentSecond; i++) {
            seconds.push(i);
          }
          return seconds;
        }
      },
    };
  };

  const [disable, setDisability] = useState(true);
  useEffect(() => {
    const { settings, attendees, guests, ...rest } = details;
    setDisability(
      !compareObjects(
        {
          meetingName: meetDetails?.meetingName ? meetDetails?.meetingName : "",
          startDate: meetDetails?.startDate ? meetDetails?.startDate : "",
          startTime: meetDetails?.startTime ? meetDetails?.startTime : "",
          endDate: meetDetails?.endDate ? meetDetails?.endDate : "",
          endTime: meetDetails?.endTime ? meetDetails?.endTime : "",
        },
        rest
      ) ||
        !compareArrays(
          meetDetails?.attendees?.map((i) => i?.email),
          details?.attendees
        ) ||
        !compareArrays(
          meetDetails?.guests?.map((item) => ({ ...item, selected: true })),
          details?.guests
        ) ||
        !compareObjects(
          {
            auto_recording:
              meetDetails?.settings?.auto_recording === "none" ? false : true,
            audio: meetDetails?.settings?.audio === "both" ? true : false,
            host_video: meetDetails?.settings?.host_video,
            join_before_host: meetDetails?.settings?.join_before_host,
            mute_upon_entry: meetDetails?.settings?.mute_upon_entry,
            participant_video: meetDetails?.settings?.participant_video,
            waiting_room: meetDetails?.settings?.waiting_room,
          },
          details?.settings
        )
    );
  }, [meetDetails, details]);

  return (
    <AppModal
      className="zoomMeetingScheduleModal"
      isVisible={isvisible}
      onCancel={onCancel}
      onOk={submitHandler}
    >
      {!addGuest ? (
        <div className="zoomMeetingScheduleModalContent">
          <strong className="heading">
            {from === "NEW" ? "Schedule" : "Update"} Meeting
          </strong>
          <div className="form-row">
            <span className="subtitle">
              Topic <span style={{ color: "red" }}>*</span>
            </span>
            <Input
              value={details.meetingName}
              onChange={(e) =>
                setDetails((prev) => ({ ...prev, meetingName: e.target.value }))
              }
            />
          </div>
          <div className="form-row">
            <div className="subhead">
              <span className="subtitle">
                Date and Time <span style={{ color: "red" }}>*</span>
              </span>
              <div className="timeZone">
                <span className="subtext">TimeZone:</span>
                <TimezoneSelect
                  className="timeZoneSelect"
                  option={timezones?.map((tz) => ({
                    label: `${tz?.name} (GMT${tz?.offset})`,
                    value: tz?.name,
                  }))}
                  onChange={(e) => setSelectedTimeZone(e)}
                  value={selectedTimeZone}
                  showSearch={true}
                />
                {/* TimeZone: <span className="textHighlight">Mumbai</span>{" "}
                <span className="textZone">(GMT+5:30)</span> */}
              </div>
            </div>
            <div className="form-row-date">
              <DatePicker
                value={
                  details.startDate
                    ? moment(details.startDate)
                    : moment(defaultStartDate).tz(selectedTimeZone)
                }
                onChange={(e) =>
                  setDetails((prev) => ({ ...prev, startDate: e, endDate: e }))
                }
                suffixIcon={<ArrowDownIcon />}
                placeholder="DD/MM/YY"
                format={"DD/MM/YYYY"}
                disabledDate={(current) =>
                  current &&
                  current <
                    moment()
                      .subtract(1, "day")
                      .endOf("day")
                      .tz(selectedTimeZone)
                }
              />
              <TimePicker
                className="timePicker"
                value={
                  details?.startTime
                    ? moment(details?.startTime)
                    : moment(defaultStartTime).tz(selectedTimeZone)
                }
                disabledTime={disabledTime}
                format={"hh:mm A"}
                placeholder="HH:MM"
                suffixIcon={<ArrowDownIcon />}
                onChange={(e) =>
                  setDetails((prev) => ({
                    ...prev,
                    startTime: e,
                    endTime: e
                      ? e
                          .clone()
                          .startOf("hour")
                          .add(1, "hour")
                          .minutes(e.minutes())
                      : prev?.endTime,
                  }))
                }
              />
              <span className="textSperator">to</span>

              <TimePicker
                className="timePicker"
                value={
                  details?.endTime
                    ? moment(details?.endTime)
                    : moment(defaultEndDate).tz(selectedTimeZone)
                }
                disabledTime={disabledEndTime}
                suffixIcon={<ArrowDownIcon />}
                format={"hh:mm A"}
                placeholder="HH:MM"
                onChange={(e) =>
                  setDetails((prev) => ({ ...prev, endTime: e }))
                }
              />
              <DatePicker
                value={
                  details.endDate
                    ? moment(details.endDate)
                    : moment(defaultEndDate).tz(selectedTimeZone)
                }
                onChange={(e) =>
                  setDetails((prev) => ({ ...prev, endDate: e }))
                }
                suffixIcon={<ArrowDownIcon />}
                placeholder="DD/MM/YY"
                format={"DD/MM/YYYY"}
                disabledDate={(current) =>
                  !details.startDate
                    ? current < moment().startOf("day").tz(selectedTimeZone)
                    : details.startDate &&
                      current <
                        moment(details.startDate)
                          .startOf("day")
                          .tz(selectedTimeZone)
                }
              />
            </div>
          </div>
          <div className="form-row border-dashed">
            <span className="subtitle">
              Attendees <span style={{ color: "red" }}>*</span>
            </span>
            <div className="form-elements">
              <div className="multiSelectWrap">
                {/* {compareArrays(
                  details?.attendees,
                  users?.map((item) => item?.value)
                ) ? (
                  <div className="multiSelectTitleOverlap">
                    <div
                      className="multiSelectTitle"
                      // onClick={handleAllSelectAttendee}
                    >
                      All Invited/Onboarded Participants within the Qualified
                      list{" "}
                    </div>
                  </div>
                ) : null} */}
                <ZoomSelect
                  className={"allSelected"}
                  option={users}
                  // defaultValue={users?.map((item) => item?.email)}
                  value={details.attendees}
                  placeholder="All Invited/Onboarded Participants within the Qualified
                  list"
                  onChange={(e) =>
                    setDetails((prev) => ({ ...prev, attendees: e }))
                  }
                  // dropdownRender={(menu) => (
                  //   <div>
                  //     <div
                  //       className="multiSelectTitle"
                  //       // onClick={handleAllSelectAttendee}
                  //     >
                  //       All Invited/Onboarded Participants within the Qualified
                  //       list{" "}
                  //     </div>
                  //     {menu}
                  //   </div>
                  // )}
                />
              </div>
              <div className="checkItem">
                <Checkbox
                  checked={details.settings.join_before_host}
                  onChange={(e) =>
                    setDetails((prev) => ({
                      ...prev,
                      settings: {
                        ...prev.settings,
                        join_before_host: e.target.checked,
                      },
                    }))
                  }
                />{" "}
                <span className="checkItemLabel">
                  Allow participants to join any time
                </span>
              </div>
              <div className="checkItem">
                <Checkbox
                  checked={details.settings.mute_upon_entry}
                  onChange={(e) =>
                    setDetails((prev) => ({
                      ...prev,
                      settings: {
                        ...prev.settings,
                        mute_upon_entry: e.target.checked,
                      },
                    }))
                  }
                />{" "}
                <span className="checkItemLabel">
                  Mute participants upon entry
                </span>
              </div>
              <div className="checkItem">
                <Checkbox
                  checked={details.settings.auto_recording}
                  onChange={(e) =>
                    setDetails((prev) => ({
                      ...prev,
                      settings: {
                        ...prev.settings,
                        auto_recording: e.target.checked,
                      },
                    }))
                  }
                />{" "}
                <span className="checkItemLabel">
                  Automatically record this meeting
                </span>
              </div>
              <div className="checkItem">
                <Checkbox
                  checked={details.settings.waiting_room}
                  onChange={(e) =>
                    setDetails((prev) => ({
                      ...prev,
                      settings: {
                        ...prev.settings,
                        waiting_room: e.target.checked,
                      },
                    }))
                  }
                />{" "}
                <span className="checkItemLabel">
                  Waiting Room
                  <span className="subtext">
                    Only users admitted by the host can join the meeting
                  </span>
                </span>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="specialGuestsHolder">
              <div className="specialGuestsBlock">
                <div className="specialGuestsBlockLeft">
                  <strong className="title">Special Guests</strong>
                  <span className="subtext">
                    Add Judes/Mentors to your meeting
                  </span>
                </div>
                <div className="specialGuestsBlockRight">
                  <Button
                    onClick={() => {
                      setAddGuest(true);
                      if (
                        !!details?.guests?.filter((item) => item?.email)?.length
                      ) {
                        setNewGuests(
                          details?.guests?.map((item) =>
                            typeof item?.imageURL === "string"
                              ? {
                                  ...item,
                                  imageURL: {
                                    type: "LINK",
                                    url: item?.imageURL,
                                  },
                                }
                              : item
                          )
                        );
                      }
                    }}
                  >
                    + Add
                  </Button>
                </div>
              </div>
              <div className="addedSpecialGuests">
                {details?.guests?.map((item, i) => (
                  <div className="addedSpecialGuestItem" key={i}>
                    <div className="addedSpecialGuestItemAvatar">
                      {item?.type === "judge" ? (
                        <Avatar
                          className="judgeIcon"
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1708100270253_judge.png"
                        />
                      ) : item?.type === "mentor" ? (
                        <Avatar
                          className="mentoricon"
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1708100293452_mentor.png"
                        />
                      ) : null}
                      {typeof item?.imageURL === "string" && item?.imageURL ? (
                        <Avatar src={item?.imageURL} />
                      ) : item?.imageURL?.type === "LINK" &&
                        item?.imageURL?.url ? (
                        <Avatar src={item?.imageURL?.url} />
                      ) : (
                        <AppNameAvater
                          user={{
                            firstName: item?.fullName?.split(" ")?.[0],
                            lastName: item?.fullName?.split(" ")?.[1],
                          }}
                        />
                      )}
                    </div>
                    <div className="addedSpecialGuestItemTextbox">
                      <strong className="addedSpecialGuestName">
                        {item?.fullName}
                      </strong>
                      <span className="addedSpecialGuestEmail">
                        {item?.email}
                      </span>
                    </div>
                    <button
                      className="buttonDelete"
                      onClick={() => {
                        setDetails((prev) => ({
                          ...prev,
                          guests: prev?.guests?.filter(
                            (i) => i?.email !== item?.email
                          ),
                        }));
                        setNewGuests((prev) =>
                          !!prev?.filter((i) => i?.email !== item?.email)
                            ?.length
                            ? prev?.filter((i) => i?.email !== item?.email)
                            : [
                                {
                                  type: "judge",
                                  email: "",
                                  link: "",
                                  imageURL: "",
                                  fullName: "",
                                  description: "",
                                  selected: false,
                                },
                              ]
                        );
                      }}
                    >
                      <CrossThickIcon />
                    </button>
                  </div>
                ))}
              </div>
              <div className="specialGuestsAddedButton">
                <Button
                  onClick={() => {
                    setAddGuest(true);
                    if (
                      !!details?.guests?.filter((item) => item?.email)?.length
                    ) {
                      setNewGuests(
                        details?.guests?.map((item) =>
                          typeof item?.imageURL === "string"
                            ? {
                                ...item,
                                imageURL: { type: "LINK", url: item?.imageURL },
                              }
                            : item
                        )
                      );
                    }
                  }}
                >
                  + Add
                </Button>
              </div>
            </div>
          </div>
          <Collapse className="advancedOptionsCollapse">
            <Collapse.Panel header={<div>Advanced Options</div>}>
              <div>
                <div className="form-row">
                  <strong className="subtitle">Video</strong>
                  <div className="advancedOptionsHolder">
                    <div className="advancedOptionsWrap">
                      <strong className="subtitle">Host:</strong>
                      <div className="radioWrap">
                        <Checkbox
                          checked={details.settings.host_video}
                          onChange={() => {
                            setDetails((prev) => ({
                              ...prev,
                              settings: { ...prev.settings, host_video: true },
                            }));
                          }}
                        />
                        <span className="lblText">On</span>
                      </div>
                      <div className="radioWrap">
                        <Checkbox
                          checked={!details.settings.host_video}
                          onChange={() => {
                            setDetails((prev) => ({
                              ...prev,
                              settings: { ...prev.settings, host_video: false },
                            }));
                          }}
                        />
                        <span className="lblText">Off</span>
                      </div>
                    </div>
                    <div className="advancedOptionsWrap">
                      <strong className="subtitle">Participant:</strong>
                      <div className="radioWrap">
                        <Checkbox
                          checked={details.settings.participant_video}
                          onChange={() =>
                            setDetails((prev) => ({
                              ...prev,
                              settings: {
                                ...prev.settings,
                                participant_video: true,
                              },
                            }))
                          }
                        />
                        <span className="lblText">On</span>
                      </div>
                      <div className="radioWrap">
                        <Checkbox
                          checked={!details.settings.participant_video}
                          onChange={() =>
                            setDetails((prev) => ({
                              ...prev,
                              settings: {
                                ...prev.settings,
                                participant_video: false,
                              },
                            }))
                          }
                        />
                        <span className="lblText">Off</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-row">
                  <strong className="subtitle">Audio</strong>
                  <div className="advancedOptionsHolder">
                    <div className="advancedOptionsWrap">
                      <div className="radioWrap">
                        <Checkbox
                          checked={details.settings.audio}
                          onChange={(e) =>
                            setDetails((prev) => ({
                              ...prev,
                              settings: {
                                ...prev.settings,
                                audio: e.target.checked,
                              },
                            }))
                          }
                        />
                        <span className="lblText">Device Audio</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-row visibleMobile">
                  <strong className="subtitle">Calendar</strong>
                  <div className="advancedOptionsHolder">
                    <div className="advancedOptionsWrap">
                      <div className="radioWrap">
                        <Checkbox />
                        <span className="lblText">Google Calendar</span>
                      </div>
                      {/* <div className="radioWrap">
                        <Checkbox />
                        <span className="lblText">Other Calendars</span>
                      </div> */}
                    </div>
                  </div>
                </div>
              </div>
            </Collapse.Panel>
          </Collapse>
          <div className="zoomMeetingScheduleModalFooter">
            <div className="zoomMeetingScheduleModalFooterLeft">
              <Button type="secondary" onClick={onCancel}>
                Cancel
              </Button>

              <Button
                type="primary"
                onClick={handleSchedule}
                disabled={
                  from === "NEW"
                    ? !details?.meetingName?.trim(" ") ||
                      !details?.attendees?.length
                    : !disable
                }
              >
                {from === "NEW" ? "Schedule" : "Update"}
              </Button>
            </div>
            <div className="zoomMeetingScheduleModalFooterRight">
              {from === "UPDATE" ? (
                <ZoomPopConfirm
                  showCancel={false}
                  okText="Cancel Meeting"
                  okType="button"
                  onConfirm={handleCancelMeeting}
                  title={
                    <span>
                      Are you sure you would like to cancel this meeting. {}
                      <br />
                      This will make the meeting link permanently inaccessible
                    </span>
                  }
                >
                  <Button type="secondary">Cancel Meeting</Button>
                </ZoomPopConfirm>
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <div className="zoomMeetingScheduleModalContent specialGuestsContent">
          <div className="specialGuestsContentHeader">
            <span className="buttonBack" onClick={() => setAddGuest(false)}>
              <ArrowBackIcon />
            </span>
            <strong className="heading">Special Attendees</strong>
          </div>
          {newGuests?.map((data, idx) => {
            return (
              <SpecialGuestSection
                data={data}
                idx={idx}
                judges={judges}
                newGuests={newGuests}
                setNewGuests={setNewGuests}
                disabledState={disabledState}
                users={users}
                from={from}
              />
            );
          })}
          <div className="zoomMeetingScheduleModalFooter">
            <Button
              type="secondary"
              disabled={
                !newGuests[newGuests.length - 1]?.email ||
                !newGuests[newGuests.length - 1]?.fullName ||
                isDisable
              }
              onClick={() =>
                setNewGuests((prev) => [
                  ...prev,
                  {
                    type: "judge",
                    email: "",
                    link: "",
                    imageURL: "",
                    fullName: "",
                    description: "",
                  },
                ])
              }
            >
              + Add Another
            </Button>
            <Button
              type="primary"
              // disabled={
              //   !newGuests[newGuests.length - 1]?.email ||
              //   !newGuests[newGuests.length - 1]?.fullName ||
              //   isDisable ||
              //   compareArrays(newGuests, details?.guests)
              // }
              onClick={() => {
                setDetails((prev) => ({
                  ...prev,
                  guests: newGuests?.filter(
                    (item) => item?.email && item?.fullName
                  ),
                }));
                setAddGuest(false);
              }}
            >
              Add to Meeting
            </Button>
          </div>
        </div>
      )}
    </AppModal>
  );
};

export default ScheduleMeetModal;
