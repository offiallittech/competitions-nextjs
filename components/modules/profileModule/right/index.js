import { Button, Typography } from "antd";
import React from "react";
import Endorsements from "./endorsements";
import MyInterests from "./myInterests";
import TopSkill from "./topSkill";
import Synergies from "../synergies";
import { routes } from "../../../../utility/config";
import { useRouter } from "next/router";
import useMediaQuery from "../../../../hooks/useMediaQuery";
import axios from "axios";
import Api from "../../../../services";
import { useEffect } from "react";
import { useState } from "react";

const RightSide = ({
  userId,
  editable,
  details,
  isShowingProfile,
  fetchEndorsements,
  isUserLoggedIn,
  loading,
}) => {
  const router = useRouter();
  const isMobile = useMediaQuery("(max-width: 767px)");

  const [topSkills, setTopSkills] = useState();
  const [topSkillLoading, setTopSkillLoading] = useState(false);
  const [synergies, setSynergies] = useState();
  const [synergyLoading, setSynergyLoading] = useState(false);

  const getTopSkills = async (userId) => {
    setTopSkillLoading(true);
    const res = await Api.get(`/container/topskill?userCode=${userId}`);
    if (res?.code && !!res?.result?.length) {
      setTopSkills(res?.result);
    }
    setTopSkillLoading(false);
  };
  const getAllSynergies = async (userId) => {
    setSynergyLoading(true);
    const res = await Api.get(`/container/synergy?userCode=${userId}`);
    if (res?.code && !!res?.result?.length) {
      setSynergies(res?.result);
    }
    setSynergyLoading(false);
  };
  useEffect(() => {
    if (userId) {
      getTopSkills(userId);
      getAllSynergies(userId);
    }
  }, [router, userId]);

  return (
    <>
      {/* Personalise Box */}

      {/* <MyInterests
        editable={false}
        interests={details?.user?.category}
        isUserLoggedIn={isUserLoggedIn}
      /> */}

      {!isMobile ? (
        <TopSkill
          topSkills={topSkills}
          isViewable={isShowingProfile}
          loading={topSkillLoading}
        />
      ) : null}

      {!isMobile && (
        <Endorsements
          data={details?.endorsements}
          editable={editable}
          isViewable={isShowingProfile}
          allEndorsementsCount={details?.counts?.endorsements}
          fetchEndorsements={fetchEndorsements}
          groupedEndorsementsCount={details?.counts?.groupedEndorsementsCount}
          loading={loading}
        />
      )}
      {!isMobile ? (
        <div className="asideSynergies">
          <Synergies
            allSynergies={synergies}
            editable={editable}
            isViewable={isShowingProfile}
            loading={synergyLoading}
          />
        </div>
      ) : null}
    </>
  );
};

export default RightSide;
