import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllContainers,
  getAllRounds,
  getQualifiedContainers,
  judgeSignup,
  notify,
  setRoundStatus,
  updateMeetingsByRoundCode,
  updateRound,
} from "../../../../Redux/Actions";
import Api from "../../../../services";
import {
  decodeBase64,
  encodeBase64,
  weightedScoreCalculator,
} from "../../../../utility/common";
import { roundStatus } from "../../../../utility/config";
import EmptyContentSection from "../emptyContentSection";
import DraftRound from "./draftRoundModule";
import LiveRound from "./liveRoundModule";
import { useRouter } from "next/router";
import { getRound } from "../../../../requests/round";
import moment from "moment";

const Rounds = ({
  readOnlyState,
  tabActive,
  detailsOpen,
  setDetailsOpen,
  pusher,
  competitionRoundCode,
  setCompetitionRoundCode,
}) => {
  const router = useRouter();
  const competition = useSelector((state) => state.competition);
  const { all } = useSelector((state) => state.containers);
  const [containers, setContainers] = React.useState([]);
  const user = useSelector((state) => state.auth.user);

  const rooms = useSelector((state) => state.rooms);
  const dispatch = useDispatch();

  useEffect(() => {
    if (competition.round.details) {
      getContainers();
    }
  }, [competition.round.details, all]);

  useEffect(() => {
    if (competition.round.details && !competitionRoundCode) {
      setCompetitionRoundCode(
        competition?.round?.details?.competitionRoundCode
      );
    }
  }, [competition.round.details]);

  const getContainers = async () => {
    const response = await Api.get(
      `/container/${competition.round.details.competitionCode}-${competition.round.details.assignedRoomCode}`
    );
    if (response.code && response?.result) {
      response.result.forEach((container, idx) => {
        container.index = container.index || idx + 1;

        if (container.roundData && container.roundData.length) {
          container.roundScores = {};
          container.points = 0;
          container.adjusted = 0;

          container.roundData.forEach((round) => {
            if (round.roundScore && round.roundScore.length) {
              container.points += parseFloat(
                weightedScoreCalculator(
                  round.roundScore.filter(({ submit }) => submit),
                  round.Round.roundWeightage
                )
              );
            }
          });
        }
      });

      // dispatch(setContainerList(response?.result));
      setContainers(response?.result);
    }
  };

  const updateRoundDetails = (payload) => {
    dispatch(
      updateRound({
        ...payload,
        // competitionRoundCode: router?.query?.compRoundCode,
        competitionRoundCode: payload?.competitionRoundCode,
      })
    );
  };

  // useEffect(() => {
  //   dispatch(getAllRounds());
  // }, []);

  useEffect(() => {
    if (competition.rounds)
      setRoundLiveOrDraft(competition.round.details?.isLive);
  }, [competition.rounds]);

  // useEffect(() => {
  //   if (judge && judge.judgeCode) {
  //     const urlBody = encodeBase64({
  //       judgeCode: judge.judgeCode,
  //       competitionRoundCode: judge.competitionRoundCode,
  //       type: "JUDGE",
  //     });

  //     window.open(
  //       `${process.env.NEXT_PUBLIC_NEXT_URL}/login/judge/${urlBody}`,
  //       "_blank"
  //     );
  //   }
  // }, [judge]);

  const handleJudgeThisRound = (competitionRoundCode) => {
    dispatch(
      judgeSignup({
        firstName: user.fName,
        lastName: user.lName,
        email: user.email,
        competitionRoundCode,
        loginType: "SELF",
      })
    );
  };

  const setRoundLiveOrDraft = (status) => {
    const { competitionRoundCode } = competition.round.details;
    dispatch(
      setRoundStatus({ status: status ? roundStatus.LIVE : roundStatus.DRAFT })
    );
    dispatch(
      updateRound({
        isLive: Boolean(status),
        competitionRoundCode,
      })
    );
  };

  const _deleteRound = async (round) => {
    try {
      const response = await Api.get(
        `round/delete/${round.competitionRoundCode}`
      );
      if (response?.code) {
        dispatch(
          notify({ message: "Round deleted successfully!", type: "success" })
        );
        dispatch(getAllRounds({ cCode: round.competitionCode, initial: true }));
        dispatch(getAllContainers());
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      dispatch(notify({ message: error.message, type: "error" }));
    }
  };

  // Zoom Integration
  useEffect(() => {
    const scheduleMeeting = async (code, payload, encoded) => {
      const response = await Api.post(`/zoom?code=${code}`, {
        ...payload,
        callbackUri:
          `${process.env.NEXT_PUBLIC_NEXT_URL}/auth/competitions/o/${payload?.competitionCode}
          ?content=round&compRoundCode=${payload?.competitionRoundCode}&payloadForMeet=${encoded}
          `.replace(/\s+/g, ""),
      });
      if (response?.code && response?.result) {
        const { pathname, query } = router;
        const { payloadForMeet, code, ...rest } = query; // Destructure the query object and remove the specific parameter
        const queryString = new URLSearchParams(rest).toString(); // Convert the remaining query parameters back to a string
        const newUrl = queryString ? `${pathname}?${queryString}` : pathname; // Reconstruct the URL without the specific parameter
        dispatch(updateMeetingsByRoundCode(payload?.competitionRoundCode));
        router.replace(newUrl);
      } else {
        const { pathname, query } = router;
        const { payloadForMeet, code, ...rest } = query; // Destructure the query object and remove the specific parameter
        const queryString = new URLSearchParams(rest).toString(); // Convert the remaining query parameters back to a string
        const newUrl = queryString ? `${pathname}?${queryString}` : pathname; // Reconstruct the URL without the specific parameter

        router.replace(newUrl);
        dispatch(
          notify({
            type: "error",
            message: response?.message,
          })
        );
      }
    };
    const updateMeeting = async (code, payload, encoded) => {
      const res = await Api.update(`/zoom/update-meeting?code=${code}`, {
        ...payload,
        callbackUri:
          `${process.env.NEXT_PUBLIC_NEXT_URL}/auth/competitions/o/${payload?.competitionCode}
          ?content=round&compRoundCode=${payload?.competitionRoundCode}&payloadForMeet=${encoded}&update=true
          `.replace(/\s+/g, ""),
      });
      if (res?.code && res?.result) {
        const { pathname, query } = router;
        const { payloadForMeet, code, update, ...rest } = query; // Destructure the query object and remove the specific parameter
        const queryString = new URLSearchParams(rest).toString(); // Convert the remaining query parameters back to a string
        const newUrl = queryString ? `${pathname}?${queryString}` : pathname; // Reconstruct the URL without the specific parameter
        dispatch(updateMeetingsByRoundCode(payload?.competitionRoundCode));
        router.replace(newUrl);
      } else {
        const { pathname, query } = router;
        const { payloadForMeet, code, update, ...rest } = query; // Destructure the query object and remove the specific parameter
        const queryString = new URLSearchParams(rest).toString(); // Convert the remaining query parameters back to a string
        const newUrl = queryString ? `${pathname}?${queryString}` : pathname; // Reconstruct the URL without the specific parameter

        router.replace(newUrl);
        dispatch(
          notify({
            type: "error",
            message: response?.message,
          })
        );
      }
    };
    const cancelMeeting = async (code, payload, encoded) => {
      const callbackUri =
        `${process.env.NEXT_PUBLIC_NEXT_URL}/auth/competitions/o/${payload?.competitionCode}
          ?content=round&compRoundCode=${payload?.competitionRoundCode}&payloadForMeet=${encoded}&cancelMeeting=true
          `.replace(/\s+/g, "");

      const response = await Api.post(
        `/zoom/delete-meeting/${payload?.zoomMeetingId}`,
        {
          code,
          callbackUri,
        }
      );
      if (response?.code && response?.result) {
        const { pathname, query } = router;
        const { cancelMeeting, code, payloadForMeet, ...rest } = query; // Destructure the query object and remove the specific parameter
        const queryString = new URLSearchParams(rest).toString(); // Convert the remaining query parameters back to a string
        const newUrl = queryString ? `${pathname}?${queryString}` : pathname; // Reconstruct the URL without the specific parameter

        dispatch(updateMeetingsByRoundCode(competitionRoundCode));

        router.replace(newUrl);
      } else {
        const { pathname, query } = router;
        const { cancelMeeting, code, payloadForMeet, ...rest } = query; // Destructure the query object and remove the specific parameter
        const queryString = new URLSearchParams(rest).toString(); // Convert the remaining query parameters back to a string
        const newUrl = queryString ? `${pathname}?${queryString}` : pathname; // Reconstruct the URL without the specific parameter

        router.replace(newUrl);
        dispatch(
          notify({
            type: "error",
            message: response?.message,
          })
        );
      }
    };
    const startNewMeeting = async (
      code,
      competitionCode,
      competitionRoundCode,
      payload,
      encoded
    ) => {
      const response = await Api.post(`/zoom/new?code=${code}`, {
        competitionCode: competitionCode,
        competitionRoundCode: competitionRoundCode,
        attendees: payload?.attendees,
        guests: payload?.guests,
        meetingDate: moment().format("DD/MM/YYYY"),
        meetingTime: moment().format("hh:mm A"),
        callbackUri:
          `${process.env.NEXT_PUBLIC_NEXT_URL}/auth/competitions/o/${competitionCode}
        ?content=round&compRoundCode=${competitionRoundCode}&meeting=new&payloadForMeet=${encoded}
        `.replace(/\s+/g, ""),
      });
      if (response?.code && response?.result) {
        const { pathname, query } = router;
        const { meeting, code, payloadForMeet, ...rest } = query; // Destructure the query object and remove the specific parameter
        const queryString = new URLSearchParams(rest).toString(); // Convert the remaining query parameters back to a string
        const newUrl = queryString ? `${pathname}?${queryString}` : pathname; // Reconstruct the URL without the specific parameter

        dispatch(updateMeetingsByRoundCode(competitionRoundCode));

        router.replace(newUrl);
        // let a = document.createElement("a");
        // a.target = "_blank";
        // a.href = response?.result?.meetingLink;
        // a.click();
        // window.open(response?.result?.meetingLink, "_blank");
        const newWindow = window.open(
          response?.result?.meetingLink,
          "_blank",
          "width=1000,height=1000"
        );
        if (newWindow) {
          newWindow.focus();
        }
      } else {
        const { pathname, query } = router;
        const { meeting, code, payloadForMeet, ...rest } = query; // Destructure the query object and remove the specific parameter
        const queryString = new URLSearchParams(rest).toString(); // Convert the remaining query parameters back to a string
        const newUrl = queryString ? `${pathname}?${queryString}` : pathname; // Reconstruct the URL without the specific parameter

        router.replace(newUrl);
        dispatch(
          notify({
            type: "error",
            message: response?.message,
          })
        );
      }
    };

    if (
      router?.query?.code &&
      router?.query?.payloadForMeet &&
      router?.query?.meeting !== "new" &&
      !router?.query?.cancelMeeting
    ) {
      if (!router.query.update) {
        const payload = decodeBase64(router?.query?.payloadForMeet);
        if (payload) {
          scheduleMeeting(
            router?.query?.code,
            payload,
            router?.query?.payloadForMeet
          );
        }
      } else {
        const payload = decodeBase64(router?.query?.payloadForMeet);
        if (payload) {
          updateMeeting(
            router?.query?.code,
            payload,
            router?.query?.payloadForMeet
          );
        }
      }
    } else if (
      router?.query?.code &&
      router?.query?.payloadForMeet &&
      router?.query?.meeting === "new"
    ) {
      const payload = decodeBase64(router?.query?.payloadForMeet);
      startNewMeeting(
        router?.query?.code,
        router?.query?.competitionCode,
        router?.query?.compRoundCode,
        payload,
        router?.query?.payloadForMeet
      );
    } else if (router?.query?.code && router?.query?.cancelMeeting) {
      const payload = decodeBase64(router?.query?.payloadForMeet);
      cancelMeeting(
        router?.query?.code,
        payload,
        router?.query?.payloadForMeet
      );
    }
  }, [router.query]);

  if (!Boolean(competition.round.details)) {
    return <EmptyContentSection tabActive={tabActive} />;
  }
  return (
    <div className={`${detailsOpen ? "block" : "hidden"} tablet:block`}>
      {competition.round.status === roundStatus.LIVE ? (
        <LiveRound
          readOnlyState={readOnlyState}
          pusher={pusher}
          setRoundLiveOrDraft={setRoundLiveOrDraft}
          data={competition.round.details}
          competition={competition.current}
          rooms={rooms}
          handleJudgeThisRound={handleJudgeThisRound}
          containers={containers}
          setContainers={setContainers}
          deleteRound={_deleteRound}
        />
      ) : (
        <DraftRound
          readOnlyState={readOnlyState}
          updateRoundImage={(image) => {
            console.log(competitionRoundCode);
            updateRoundDetails({
              imageURL: image.url,
              emojiObject: image.emoji,
              competitionRoundCode:
                competition.round.details?.competitionRoundCode,
            });
          }}
          setRoundLiveOrDraft={setRoundLiveOrDraft}
          data={competition.round.details}
          rooms={rooms}
          competition={competition.current}
          containers={containers}
          getContainers={getContainers}
          deleteRound={_deleteRound}
          pusher={pusher}
          competitionRoundCode={competitionRoundCode}
        />
      )}
    </div>
  );
};

export default Rounds;
