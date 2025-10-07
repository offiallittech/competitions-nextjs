import { Button, Form, Skeleton, Typography } from "antd";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUserDetails } from "../../../Redux/Actions/authActions";
import { notify } from "../../../Redux/Actions/notificationActions";
import {
  getCompetitions,
  getEndorsements,
  getEpics,
  getFeedbacks,
  getHighlights,
  getProfileDetails,
} from "../../../requests/profile";
import { routes } from "../../../utility/config";
import { SOMETHING_WENT_WRONG } from "../../../utility/constants";
import BasicInfo from "./basicInfo";
import BrandingFooter from "./brandingFooter";
import CoverAndDetails from "./coverAndDetails";
import LeftSide from "./left";
import RightSide from "./right";
import MyInterests from "./right/myInterests";
import AppModal from "../../AppModal";
import { AddUserCategoryModule } from "../../../modules/sign-up";
import { EditPencilIcon } from "../../../utility/iconsLibrary";
import MyExperience from "../ExperienceModule";

const ProfileContent = ({ useOnlyBasicInfo = false, userDetails }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { slamittToken, user } = useSelector((state) => state.auth);
  const { userId } = router.query;
  const [editable, setEditable] = useState(false);
  const [form] = Form.useForm();
  const [, setBasicInfoOpen] = useState(false);
  const [profile, setProfile] = useState({ user: {} });
  const [experiences, setExperiences] = useState([]);
  const [isShowingProfile, setShowProfile] = useState(false);
  const [profileCompletionPercentage, setProfileCompletionPercentage] =
    useState(0);
  const [profileLoading, setProfileLoading] = useState(false);
  // useEffect(() => {
  //   if (user?._id === userId) {
  //     setBasicInfoOpen(true);
  //   } else setBasicInfoOpen(false);
  // }, [userId]);

  useEffect(() => {
    if (userId && !useOnlyBasicInfo) getProfileData();
  }, [userId]);

  const getProfileData = async () => {
    setProfileLoading(true);
    const profile = await getProfileDetails(userId);
    if (profile?.user) {
      calculateProfileCompletitionPercentage(profile.user);
      setProfile((state) => ({
        ...state,
        user: profile.user,
        competitions: profile.competition,
        feedbacks: profile.feedbacks,
        endorsements: profile.endorsements,
        counts: { ...state.counts, ...profile.counts },
        highlights: profile?.highlights,
      }));
      setExperiences(profile?.user?.experiences);
      setProfileLoading(false);
    } else {
      dispatch(notify({ type: "error", message: SOMETHING_WENT_WRONG }));
      setProfileLoading(false);
    }
  };

  const calculateProfileCompletitionPercentage = (user) => {
    if (
      user.fName &&
      user.lName &&
      user.email &&
      user.dob &&
      user.gender &&
      user.institute_name
    ) {
      setShowProfile(true);
    }
    let sum = 0;
    const totalCount = 6;
    if (user.fName) sum += 1;
    if (user.lName) sum += 1;
    if (user.email) sum += 1;
    if (user.dob) sum += 1;
    if (user.gender) sum += 1;
    if (user.institute_name) sum += 1;
    // if (user.about) sum += 1;
    sum = (sum * 100) / totalCount;
    setProfileCompletionPercentage(parseInt(sum));
  };

  const _updateUserDetails = (payload) => {
    dispatch(updateUserDetails(payload));
  };

  const fetchEndorsements = async (pageOffest) => {
    try {
      const endorsements = await getEndorsements(userId, pageOffest);
      if (endorsements) {
        setProfile((state) => ({
          ...profile,
          endorsements: [...state.endorsements, ...endorsements.endorsements],
        }));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchFeedbacks = async (pageOffest) => {
    try {
      const feedbacks = await getFeedbacks(userId, pageOffest);
      if (feedbacks) {
        setProfile((state) => ({
          ...profile,
          feedbacks: [...state.feedbacks, ...feedbacks.feedbacks],
        }));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchHighlights = async () => {
    try {
      const highlights = await getHighlights(userId);
      if (highlights) {
        setProfile((state) => ({
          ...profile,
          highlights: highlights?.highlights,
          counts: {
            ...state.counts,
            highlights: highlights?.count,
          },
        }));
      }
    } catch (error) {}
  };

  const getHighlight = async () => {
    setProfile((state) => ({
      ...state,
      highlights: state.highlights?.slice(0, 5),
    }));
  };

  const fetchCompetitions = async (pageOffest) => {
    try {
      const competitions = await getCompetitions(userId, pageOffest);
      if (competitions) {
        setProfile((state) => ({
          ...profile,
          competitions: [...state.competitions, ...competitions.competitions],
        }));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchEpics = async (pageOffest) => {
    try {
      const competitions = await getEpics(userId, pageOffest);
      if (competitions) {
        setProfile((state) => ({
          ...profile,
          epics: [...(state?.epics || []), ...competitions?.epic],
          counts: { ...state?.counts, epics: competitions?.count },
        }));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const textareaRef = useRef(null);

  const autoResize = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  };

  useEffect(() => {
    if (user.about || editable) autoResize();
  });

  useEffect(() => {
    if (user) setProfile((prev) => ({ ...prev, user }));
  }, [user]);

  const [showInterest, setShowInterest] = useState(false);

  return (
    <div
      className={`profilePageWrapper ${
        userId !== user?.userCode ? "no-header" : ""
      }`}
    >
      <div>
        <CoverAndDetails
          loading={profileLoading}
          readOnly={userId !== user?.userCode}
          setBasicInfoOpen={setBasicInfoOpen}
          editable={editable}
          setEditable={setEditable}
          basicInfoOpen={useOnlyBasicInfo}
          setUpdateUser={_updateUserDetails}
          form={form}
          user={useOnlyBasicInfo ? userDetails : profile.user}
          onCancel={() => {
            setEditable(false);
            setExperiences(profile?.user?.experiences);
            form.resetFields();
          }}
          onSubmit={() => {
            if (!useOnlyBasicInfo) {
              let user = profile?.user;
              user.experiences = experiences;

              _updateUserDetails(user);
            } else {
              const values = Object.values(form.getFieldsValue());
              const isAllEmpty = values.filter((value) => value);
              if (!isAllEmpty.length) {
                setEditable(false);
                form.resetFields();
              } else {
                const obj = {};
                const {
                  fName,
                  lName,
                  dob,
                  gender,
                  institute_name,
                  phoneCode,
                  phone,
                  isPhoneVerified,
                } = form.getFieldsValue();
                if (fName) obj.fName = fName;
                if (lName) obj.lName = lName;
                if (dob) obj.dob = dob;
                if (gender) obj.gender = gender;
                if (institute_name) obj.instituteName = institute_name;
                if (phoneCode && phone) {
                  if (isPhoneVerified) {
                    if (phoneCode) obj.phoneCode = phoneCode;
                    if (phone) obj.phone = phone;
                    if (isPhoneVerified) {
                      obj.isPhoneVerified = isPhoneVerified;
                    } else {
                      if (phone === user?.phoneNumber?.number) {
                        obj.phoneCode = user?.phoneNumber?.code;
                        obj.phone = phone;
                      } else {
                        dispatch(
                          notify({
                            type: "info",
                            message: "Verify your phone number.",
                          })
                        );
                        return false;
                      }
                    }
                  } else {
                    dispatch(
                      notify({
                        type: "info",
                        message: "Verify your phone number.",
                      })
                    );
                    return false;
                  }
                }
                if (!!experiences?.length) {
                  obj.experiences = experiences;
                }
                _updateUserDetails(obj);
                // setUpdateUser(user);
                form.resetFields();
                setEditable(false);
              }
            }
            setEditable(false);
          }}
        />
        <div class="profileUpdatedLayout">
          <div
            className={`profilePageContainer ${
              useOnlyBasicInfo ? "myAccountFull" : ""
            }`}
          >
            {user.about || editable ? (
              profileLoading ? (<Skeleton paragraph={false} title={false} loading={true} active/>) : 
              (<Typography.Text className="profileUserInfoText">
                <textarea
                  disabled={!editable}
                  ref={textareaRef}
                  onBlur={(e) =>
                    _updateUserDetails({ ...user, about: e.target.value })
                  }
                  onInput={autoResize}
                  defaultValue={profile.user.about}
                  className="ant-input"
                  placeholder="Add your bio here..."
                  maxLength="250"
                ></textarea>
              </Typography.Text>)
            ) : null}

            {!useOnlyBasicInfo &&
            (userId === user?.userCode || !!experiences?.length) ? (
              profileLoading ? (
                <Skeleton loading={true} avatar />
              ) : (
                <MyExperience
                  readOnly={userId !== user?.userCode}
                  experiences={experiences}
                  editable={editable}
                  onSubmit={(experiences) => {
                    setExperiences(experiences);
                    // _updateUserDetails({
                    //   ...user,
                    //   experiences: experiences,
                    // });
                  }}
                />
              )
            ) : null}

            {!useOnlyBasicInfo ? (
              profileLoading ? (
                <Skeleton loading={true} avatar />
              ) : (
                <MyInterests
                  readOnly={userId !== user?.userCode}
                  editable={editable}
                  interests={profile?.user?.category}
                  isUserLoggedIn={
                    Boolean(slamittToken) &&
                    profile.user.userCode === user.userCode
                  }
                  setShowInterest={setShowInterest}
                />
              )
            ) : null}

            {!profile?.user?.category?.length ? (
              !useOnlyBasicInfo && userId === user?.userCode ? (
                <div className="personaliseProfileBlock visibleMobile">
                  <Typography.Title
                    level={4}
                    className="personaliseProfileBlockTitle"
                  >
                    <img
                      src="https://rethink-competitions.s3.amazonaws.com/1714075679549_starinterests.png"
                      alt="Banner Image"
                    />
                    Personalise your Profile
                  </Typography.Title>
                  <Typography.Text className="competitionPlaceholderText">
                    Add your inerests to begin growing your profile and
                    recieving recommendations
                  </Typography.Text>
                  <Button
                    className="buttonAdd"
                    // onClick={() => router.push(routes.addInterest)}
                    onClick={() => setShowInterest(true)}
                  >
                    Add Interests
                  </Button>
                </div>
              ) : null
            ) : (
              <div className="interestsBlock visibleMobile">
                <Typography.Title level={4} className="interestsBlockTitle">
                  My Interests{" "}
                  {editable ? (
                    <EditPencilIcon
                      className="editIcon"
                      // onClick={() => router.push(routes.addInterest)}
                      onClick={() => setShowInterest(true)}
                    />
                  ) : null}
                </Typography.Title>
                <ul className="interestsList">
                  {profile?.user?.category.map((item) => (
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
            )}

            {useOnlyBasicInfo ? (
              <BasicInfo
                editable={editable}
                user={userDetails}
                setUpdateUser={_updateUserDetails}
                form={form}
              />
            ) : (
              <div className="profilePageContent">
                <div className="profilePageColumns">
                  <div className="profileContent">
                    <LeftSide
                      userId={userId}
                      interests={profile?.user?.category}
                      details={profile}
                      editable={editable}
                      isShowingProfile={isShowingProfile}
                      profileCompletionPercentage={profileCompletionPercentage}
                      setUpdateUser={_updateUserDetails}
                      user={profile.user}
                      onRedirectToMyAccount={() =>
                        (window.location.href = `${routes.accountInfo}/${profile?.user?.userCode}`)
                      }
                      isUserLoggedIn={
                        Boolean(slamittToken) &&
                        profile.user.userCode === user.userCode
                      }
                      fetchFeedbacks={fetchFeedbacks}
                      fetchCompetitions={fetchCompetitions}
                      fetchEpics={fetchEpics}
                      fetchEndorsements={fetchEndorsements}
                      fetchHighlights={fetchHighlights}
                      getHighlights={getHighlight}
                      loading={profileLoading}
                    />
                  </div>
                  {/* <div className="profileSidebar">
                  <RightSide
                    userId={userId}
                    details={profile}
                    editable={editable}
                    isShowingProfile={isShowingProfile}
                    fetchEndorsements={fetchEndorsements}
                    isUserLoggedIn={
                      Boolean(slamittToken) &&
                      profile.user?.userCode === user.userCode
                    }
                  />
                </div> */}
                </div>
                {/* <div className="profileMainBlock">
                <Synergies editable={editable} />
              </div> */}
                {/* <div className="profileMainBlock">
                <Gallery />
              </div> */}
              </div>
            )}
          </div>
          {!useOnlyBasicInfo ? (
            <div className="profileSidebar">
              <RightSide
                userId={userId}
                details={profile}
                editable={editable}
                isShowingProfile={isShowingProfile}
                fetchEndorsements={fetchEndorsements}
                isUserLoggedIn={
                  Boolean(slamittToken) &&
                  profile.user?.userCode === user.userCode
                }
                loading={profileLoading}
              />
            </div>
          ) : null}
        </div>
        <BrandingFooter />
      </div>
      <AppModal
        className="addUserCategoryModal"
        isVisible={showInterest}
        onCancel={() => setShowInterest(false)}
        onOk={() => setShowInterest(false)}
      >
        <AddUserCategoryModule
          to={""}
          participant={""}
          from="PROFILE"
          setShowInterest={setShowInterest}
        />
      </AppModal>
    </div>
  );
};

export default ProfileContent;
