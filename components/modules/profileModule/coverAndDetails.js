import { Avatar, Button, Image, Progress, Skeleton, Typography } from "antd";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  CrossIcon,
  EditPencilIcon,
  HatIcon,
  LinkIcon,
  UserInfoIcon,
} from "../../../utility/iconsLibrary";
import BannerOrProfileImage from "./bannerOrProfileImage";
import SocialHandlerModule from "../SocialHandlerModule";
import { notify, updateUserDetails } from "../../../Redux/Actions";

const CoverAndDetails = ({
  loading,
  readOnly,
  editable,
  setEditable,
  setBasicInfoOpen,
  basicInfoOpen,
  setUpdateUser,
  form,
  user,
  onSubmit,
  onCancel,
}) => {
  const dispatch = useDispatch();
  const [isSocialModal, setSocialModal] = useState(false);
  const [editData, setEditData] = useState(false);

  const imageProps = {
    editable: editable,
    basicInfoOpen: basicInfoOpen,
    setBasicInfoOpen: setBasicInfoOpen,
    user: user,
    setUpdateUser: setUpdateUser,
  };

  const handleSubmit = (links) => {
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
    if (links?.length) obj.socialLinks = links;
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
    dispatch(updateUserDetails(obj));
    setSocialModal(false);
  };

  return (
    <div className="profileCoverBlock">
    {loading ? (
      <div className="profileCoverBanner">
        <div className="profileCoverImage">
          <img src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1716315921910_bannercover.jpg" alt="Banner Image"/>
        </div>
      </div>) :
      (<BannerOrProfileImage {...imageProps} type="banner" />)}
      <div className="profilePageContainer">
        <div
          className={`profileUserInfoBlock ${
            basicInfoOpen ? "myAccountFull" : ""
          }`}
        >
          <div className="profileUserInfoLeft">
            {loading ? (
              <div className="profileUserAvatar">
                <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1672162177885_profile_image.png" alt="Profile Picture"/>
              </div>) :
            (<BannerOrProfileImage type="profile" {...imageProps} />)}
            {!basicInfoOpen && (
              <>
                <div className="profileUserTextbox">
                  {loading ? (<Skeleton paragraph={false} loading={true} active/>) : 
                  (<div className="profileUserName">
                    <span className="userName">
                      {user?.fName} {user?.lName}{" "}
                    </span>
                    <span className="profileUserLocation">
                      <HatIcon className="locationIcon" />{" "}
                      <span
                        className="profileUserLocationText"
                        title={user?.institute_name}
                      >
                        {user?.institute_name}
                      </span>
                    </span>
                    {!user?.socialLinks?.filter((it) => it?.link)?.length ? (
                      !readOnly ? (
                        <span
                          className="profileUserLocation socialHandles"
                          onClick={() => setSocialModal(true)}
                        >
                          <LinkIcon className="locationIcon" /> Social Handles
                        </span>
                      ) : null
                    ) : (
                      <div className="profileSocialNetworks">
                        {user?.socialLinks
                          ?.filter((item) => item?.img && item?.link)
                          ?.map((link) => (
                            <div
                              className="profileSocialIcon"
                              onClick={() =>
                                window.open(
                                  link?.link.startsWith("http")
                                    ? link.link
                                    : `https://${link.link}`,
                                  "_blank"
                                )
                              }
                            >
                              <Image src={link?.img} preview={false} />
                            </div>
                          ))}
                        {!readOnly ? (
                          <span
                            className="profileSocialEdit"
                            onClick={() => {
                              setEditData(true);
                              setSocialModal(true);
                            }}
                          >
                            <EditPencilIcon />
                          </span>
                        ) : null}
                      </div>
                    )}
                  </div>)}
                  {/* <Typography.Text className="profileUserLocation">
                    <HatIcon className="locationIcon" /> {user?.institute_name}
                  </Typography.Text> */}
                </div>
                <div className="visibleMobile profileUserInfoMobile">
                  <Button className="buttonLink btnBio hiddenMobile">
                    + Add Bio
                  </Button>
                  <div className="accountInfoBox hiddenMobile">
                    <div className="accountInfoBoxProgress">
                      {/* <img src="/progress-circle.png" alt=""/> */}
                      <Progress type="circle" percent="80" width={46} />
                      <UserInfoIcon className="icoUser" />
                    </div>
                    <div className="accountInfoBoxText">
                      <strong className="accountInfoBoxTitle">
                        Acount Info
                      </strong>
                      <span className="accountInfoBoxSubtext">
                        Complete adding your details
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
          {!readOnly ? (
            <div className="profileUserInfoRight">
              {editable ? (
                <div className="flex items-center">
                  <Typography.Title
                    level={5}
                    underline={true}
                    onClick={onCancel}
                    className="buttonCancle"
                  >
                    Cancel
                  </Typography.Title>
                  {/* <Typography.Title
                    className="buttonLink linkPreview"
                    level={5}
                    underline={true}
                  >
                    <EyeIcon />
                    Preview
                  </Typography.Title> */}
                  <Button
                    onClick={onSubmit}
                    disabled={false}
                    className="buttonProfileDone"
                  >
                    Save
                  </Button>
                </div>
              ) : (
                <Button
                  className="buttonLink"
                  icon={<EditPencilIcon />}
                  onClick={() => setEditable(true)}
                >
                  {basicInfoOpen ? "Edit Profile" : "Edit Profile"}
                </Button>
              )}
            </div>
          ) : null}
        </div>
      </div>
      <SocialHandlerModule
        key={isSocialModal}
        userLinks={user?.socialLinks}
        isVisible={isSocialModal}
        editData={editData}
        onClose={() => setSocialModal(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default CoverAndDetails;
