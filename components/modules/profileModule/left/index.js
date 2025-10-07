/* eslint-disable @next/next/no-img-element */
import { Button, Progress, Tabs, Tooltip, Typography } from "antd";
import React, { useEffect, useRef, useState } from "react";
import {
  AvatarInfoIcon,
  EditPencilIcon,
  InfoNewIcon,
} from "../../../../utility/iconsLibrary";
import Activities from "./activities";
import Competitions from "./competitions";
import Feedback from "./feedback";
import { routes } from "../../../../utility/config";
import { useRouter } from "next/router";
import useMediaQuery from "../../../../hooks/useMediaQuery";
import Endorsements from "../right/endorsements";
import MyInterests from "../right/myInterests";
import AppModal from "../../../AppModal";
import { AddUserCategoryModule } from "../../../../modules/sign-up";
import Highlights from "./Highlights";
import TopSkill from "../right/topSkill";
import Api from "../../../../services";
import Synergies from "../synergies";
import Epics from "./Epics";

const LeftSide = ({
  userId,
  editable,
  details,
  isShowingProfile,
  profileCompletionPercentage,
  setUpdateUser,
  interests = [],
  user,
  onRedirectToMyAccount,
  isUserLoggedIn,
  fetchFeedbacks,
  fetchCompetitions,
  fetchEpics,
  fetchEndorsements,
  fetchHighlights,
  getHighlights,
  showInterest,
  setShowInterest,
  loading,
}) => {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const router = useRouter();
  const isEmpty = !!interests.length;

  const [active, setActive] = useState(0);

  const [tabKey, setTabKey] = useState("1");

  const [topSkills, setTopSkills] = useState();
  const [synergies, setSynergies] = useState();
  const getTopSkills = async (userId) => {
    const res = await Api.get(`/container/topskill?userCode=${userId}`);
    if (res?.code && !!res?.result?.length) {
      setTopSkills(res?.result);
    }
  };
  const getAllSynergies = async (userId) => {
    const res = await Api.get(`/container/synergy?userCode=${userId}`);
    if (res?.code && !!res?.result?.length) {
      setSynergies(res?.result);
    }
  };

  useEffect(() => {
    if (userId) {
      if (isMobile) {
        getTopSkills(userId);
        getAllSynergies(userId);
      }
      fetchEpics();
    }
  }, [router, userId]);

  return (
    <div className="profileContentHolder">
      {/* Bio Empty state */}

      {/* <Typography.Text className="profileUserInfoText" editable={editable}>
        I’ve hosted and organised over 20 fests in 3 years of BBA at SJCC. As a
        student council member, I have planned and organised upskilling events
        for over 400 students.
      </Typography.Text> */}
      {/* Acount Info Empty State */}
      {!loading && profileCompletionPercentage !== 100 && isUserLoggedIn && (
        <div className="acountInfoEmptyBoxWrap">
          <div className="acountInfoEmptyBox row-reverse">
            <div className="acountInfoEmptyBoxRight">
              <strong className="accountInfoBoxTitle visibleMobile">
                Acount Info
              </strong>
              <Typography.Text>
                Complete adding Account Info to preview your profile
              </Typography.Text>
            </div>
            <div className="acountInfoEmptyBoxLeft">
              <Button
                type="primary"
                icon={<AvatarInfoIcon />}
                onClick={onRedirectToMyAccount}
              >
                Account Info
              </Button>
              <div className="acountInfoEmptyBoxProgress">
                <Progress
                  type="circle"
                  percent={profileCompletionPercentage}
                  width={46}
                />
              </div>
            </div>
          </div>
        </div>
      )}
      <Activities editable={editable} counts={details?.counts} />
      {/* {!isEmpty ? (
        <div className="personaliseProfileBlock visibleMobile">
          <Typography.Title level={4} className="personaliseProfileBlockTitle">
            Personalise your Profile
          </Typography.Title>
          <Typography.Text className="competitionPlaceholderText">
            Add your inerests to begin growing your profile and recieving
            recommendations
          </Typography.Text>
          <Button
            className="buttonAdd"
            // onClick={() => router.push(routes.addInterest)}
            onClick={() => setShowInterest(true)}
          >
            Add Interests
          </Button>
        </div>
      ) : (
        <div className="interestsBlock visibleMobile">
          <Typography.Title level={4} className="interestsBlockTitle">
            My Interests{" "}
            <EditPencilIcon
              className="editIcon"
              // onClick={() => router.push(routes.addInterest)}
              onClick={() => setShowInterest(true)}
            />
          </Typography.Title>
          <ul className="interestsList">
            {interests.map((item) => (
              <li key={JSON.stringify(item)}>
                <div className="interestsListItem">
                  <span className="interestsListItemIcon">
                    <img src={item?.imageUrl} />
                  </span>
                  <strong className="interestsListItemText">
                    {item?.subCategoryName}
                  </strong>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )} */}
      {/* <div className="profileMainBlock">
        <Gallery />
      </div> */}

      {isMobile ? (
        <>
          <ul className="settingsMobileTabs">
            <li>
              <a
                className={active === 0 ? "active" : "nonActive"}
                onClick={() => setActive(0)}
              >
                Competitions{" "}
                {details?.counts?.competitions
                  ? `(${
                      details?.counts?.competitions > 50
                        ? "50+"
                        : details?.counts?.competitions
                    })`
                  : ""}
              </a>
            </li>
            <li>
              <a
                className={active === 5 ? "active" : "nonActive"}
                onClick={() => setActive(5)}
              >
                Epics{" "}
                {details?.counts?.epics
                  ? `(${
                      details?.counts?.epics > 50
                        ? "50+"
                        : details?.counts?.epics
                    })`
                  : ""}
              </a>
            </li>
            <li>
              <a
                className={active === 1 ? "active" : "nonActive"}
                onClick={() => setActive(1)}
              >
                Highlights{" "}
                {details?.counts?.highlights
                  ? `(${details?.counts?.highlights})`
                  : ""}
              </a>
            </li>
            <li>
              <a
                className={active === 2 ? "active" : "nonActive"}
                onClick={() => setActive(2)}
              >
                Endorsements{" "}
                {details?.counts?.endorsements
                  ? `(${details?.counts?.endorsements})`
                  : ""}
              </a>
            </li>
            <li>
              <a
                className={active === 3 ? "active" : "nonActive"}
                onClick={() => setActive(3)}
              >
                Top Skills{" "}
              </a>
            </li>
            <li>
              <a
                className={active === 4 ? "active" : "nonActive"}
                onClick={() => setActive(4)}
              >
                Synergies
                {synergies?.length ? `(${synergies?.length})` : ""}
              </a>
            </li>
          </ul>
          {active === 0 && (
            <div className="profileMainBlock">
              <Competitions
                editable={editable}
                competitions={details?.competitions}
                isViewable={isShowingProfile}
                fetchCompetitions={fetchCompetitions}
                allCompetitionsCount={details?.counts?.competitions}
                loading={loading}
              />
            </div>
          )}
          {active === 5 && (
            <div className="profileMainBlock">
              <Epics
                editable={editable}
                competitions={details?.epics}
                isViewable={isShowingProfile}
                fetchCompetitions={fetchEpics}
                allCompetitionsCount={details?.counts?.epics}
                loading={loading}
              />
            </div>
          )}
          {active === 1 && (
            <div className="profileMainBlock">
              <Highlights
                highlights={details?.highlights}
                fetchHighlights={fetchHighlights}
                getHighlights={getHighlights}
                allHighlightCount={details?.counts?.highlights}
                isViewable={isShowingProfile}
                loading={loading}
              />
              {/* <Feedback
                feedbacks={details?.feedbacks}
                editable={editable}
                isViewable={isShowingProfile}
                fetchFeedbacks={fetchFeedbacks}
                allFeedbacksCount={details?.counts?.feedbacks}
              /> */}
            </div>
          )}
          {active === 2 && (
            <Endorsements
              data={details?.endorsements}
              editable={editable}
              isViewable={isShowingProfile}
              allEndorsementsCount={details?.counts?.endorsements}
              fetchEndorsements={fetchEndorsements}
              groupedEndorsementsCount={
                details?.counts?.groupedEndorsementsCount
              }
              isMobile={true}
              loading={loading}
            />
          )}
          {active === 3 ? (
            <TopSkill
              topSkills={topSkills}
              isViewable={isShowingProfile}
              loading={loading}
            />
          ) : null}
          {active === 4 ? (
            <Synergies
              allSynergies={synergies}
              editable={editable}
              isViewable={isShowingProfile}
              loading={loading}
            />
          ) : null}
        </>
      ) : (
        <>
          <div className="profileMainBlock">
            <div className="profileTabsListHolder">
              <div className="profiletooltipWrap">
                <Tooltip
                  title={"Participate and catalogue your Competitions"}
                >
                  <span className="tabs-tooltip">
                    <InfoNewIcon />
                  </span>
                  </Tooltip>
                </div>
              <Tabs
                className="profileEpicTabset"
                defaultActiveKey="1"
                activeKey={tabKey}
                onChange={(e) => setTabKey(e)}
              >
                <Tabs.TabPane
                  tab={`Epics (${
                    details?.counts?.epics ? details?.counts?.epics : 0
                  })`}
                  key={"1"}
                >
                  <Epics
                    editable={editable}
                    competitions={details?.epics}
                    isViewable={isShowingProfile}
                    fetchCompetitions={fetchEpics}
                    allCompetitionsCount={details?.counts?.epics}
                    loading={loading}
                  />
                </Tabs.TabPane>
                <Tabs.TabPane
                  tab={
                    <>
                      {`Competitions (${
                        details?.counts?.competitions
                          ? details?.counts?.competitions
                          : 0
                      })`}
                    </>
                  }
                  key={"2"}
                >
                  <Competitions
                    editable={editable}
                    competitions={details?.competitions}
                    isViewable={isShowingProfile}
                    fetchCompetitions={fetchCompetitions}
                    allCompetitionsCount={details?.counts?.competitions}
                    loading={loading}
                  />
                </Tabs.TabPane>
              </Tabs>
            </div>
          </div>
          <div className="profileMainBlock">
            <Highlights
              highlights={details?.highlights}
              fetchHighlights={fetchHighlights}
              getHighlights={getHighlights}
              allHighlightCount={details?.counts?.highlights}
              isViewable={isShowingProfile}
              loading={loading}
            />
            {/* <Feedback
              feedbacks={details?.feedbacks}
              editable={editable}
              isViewable={isShowingProfile}
              fetchFeedbacks={fetchFeedbacks}
              allFeedbacksCount={details?.counts?.feedbacks}
            /> */}
          </div>
        </>
      )}
    </div>
  );
};

export default LeftSide;
