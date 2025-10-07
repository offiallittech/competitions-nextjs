import { Avatar, Button, Tooltip, Typography } from "antd";
import moment from "moment";
import {
  getAllCompetitionsParticipated,
  notify,
  verifyUserInContainer,
} from "../../../../Redux/Actions";
import { rejectInvitation } from "../../../../requests/container";
import { useRouter } from "next/router";
import {
  competitionsMenu,
  routeGenerator,
  routes,
} from "../../../../utility/config";
import AppDropDown from "../../../AppDropdown";
import { EllipsisOutlined } from "@ant-design/icons";
import { ArrowLinkIcon, DotsIcon } from "../../../../utility/iconsLibrary";
import { useDispatch } from "react-redux";
import { useState } from "react";
import AppModal from "../../../AppModal";

const CompetitionCard = ({ comp, user }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [isVisible, setIsVisible] = useState(false);
  const participatedUser = comp?.users?.find(
    (usr) =>
      usr.email === user.email &&
      usr.status !== "ONBOARDED" &&
      comp.containerCode
  );

  const url = routeGenerator(routes.competitionParticipated, {
    competitionCode: comp.competitionCode,
  });
  const formsLinkEncodedValue = {
    competitionCode: comp.competitionCode,
    containerCode: comp?.users && comp.containerCode,
    email: comp?.users && comp?.users?.length && comp.users[0].email,
    user: comp?.users && comp?.users?.length && comp.users[0],
    type: "PARTICIPANT",
    verifiedFlag: true,
  };

  const formsLink =
    comp?.users && comp?.users?.length === 1
      ? routeGenerator(routes.authRegistrations, formsLinkEncodedValue, true)
      : user?.phoneNumber?.code &&
        user?.phoneNumber?.number &&
        user?.isPhoneVerified
      ? null
      : routeGenerator(routes.authRegistrations, formsLinkEncodedValue, true);

  const handleAcceptInvitation = async ({ containerCode }, url) => {
    // setLoading(true);
    const response = await verifyUserInContainer(containerCode);
    if (response) {
      router.push(url);
    } else {
      dispatch(
        notify({ message: "Failed to accept invitation!", type: "error" })
      );
    }
    // setLoading(false);
  };

  const handleRejectInvitation = async ({ containerCode }, email) => {
    // setLoading(true);
    const response = await rejectInvitation(containerCode, email);
    if (!response) {
      dispatch(
        notify({ message: "Failed to reject invitation!", type: "error" })
      );
    }
    dispatch(getAllCompetitionsParticipated());
    // setLoading(false);
  };

  const [loader, setLoader] = useState(false);

  return (
    <>
      <div
        className="competitionCard"
        onClick={() => {
          if (
            !(
              participatedUser &&
              participatedUser.status !== "ONBOARDED" &&
              comp.status === "ACTIVE"
            )
          ) {
            router.push(`/auth/competitions/p/${comp?.competitionCode}`);
          }
        }}
      >
        <div className="competitionCardBox">
          <div className="competitionCardHead">
            <div className="competitionCardAvatar">
              {comp?.imageURL ? (
                <Avatar src={comp?.imageURL} />
              ) : (
                comp?.emojiObject?.emoji
              )}
            </div>
            <div className="competitionCardHeadInfo">
              <strong className="competitionCardTitle">
                {comp?.competitionName}
              </strong>
              <ul className="competitionCardMeta">
                <li>{moment(comp?.createdAt)?.format("DD MMM, YYYY")}</li>
                <li>{comp?.competitionType}</li>
              </ul>
            </div>
          </div>
          <div
            className={`competitionCardStatusHolder ${
              comp?.status === "ACTIVE"
                ? "ongoing"
                : comp?.status === "CONCLUDED"
                ? "concluded"
                : ""
            }`}
          >
            <div className="competitionCardCategory">
              <Avatar
                className="competitionCardCategoryIcon"
                src={comp?.category?.imageUrl}
              />
              <strong className="competitionCardCategoryTitle">
                {comp?.category?.categoryName}
              </strong>
            </div>
            <div className="competitionCardStatus">
              <span className="competitionCardStatusIcon">
                {comp?.status === "ACTIVE" ? (
                  <img
                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1695757301298_iconactive.svg"
                    alt=""
                  />
                ) : comp?.status === "CONCLUDED" ? (
                  <img
                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1695836745324_iconconcluded.svg"
                    alt=""
                  />
                ) : (
                  <img
                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1695836685029_iconbandoned.svg"
                    alt=""
                  />
                )}
              </span>
              {comp?.status === "ACTIVE"
                ? "Ongoing"
                : comp?.status === "CONCLUDED"
                ? "Concluded"
                : "Abandoned"}
            </div>
          </div>
          {participatedUser &&
          participatedUser.status !== "ONBOARDED" &&
          comp.status === "ACTIVE" ? (
            <div className="competitionCardUserType shadowAdded">
              <div className="competitionCardUser">
                <div className="competitionCardUserIcon">
                  <img
                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1695834671101_iconinvite.svg"
                    alt=""
                  />
                </div>
                <div className="competitionCardUserName">
                  Competition Invite
                </div>
              </div>
              <div className="competitionCardButtons">
                <div className="competitionCardButtonHolder">
                  <Button
                    className="buttonApprove"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLoader(true);
                      formsLink
                        ? router.push(formsLink)
                        : handleAcceptInvitation(comp, url);
                      // router.push(formsLink);
                    }}

                    // disabled={isLoading}
                  >
                    {formsLink ? "Onboard" : "Approve"}
                    {loader && <div className="loader-icon" />}
                  </Button>
                  <Button
                    className="buttonDeny"
                    onClick={(e) => {
                      e.stopPropagation();
                      // handleRejectInvitation(comp, participatedUser.email);
                      setIsVisible(true);
                    }}
                    // disabled={isLoading}
                  >
                    Deny
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <AppDropDown
              ropDown
              label={<DotsIcon />}
              iconShow={false}
              menu={competitionsMenu(
                url,
                "Participated",
                comp?.competitionType
              )}
            />
          )}
          {
            !participatedUser ? (
              <div className={`competitionCardUserType ${comp?.isEpic && comp?.agency ? "epicCardType" : ""}`}>
                <div className="competitionCardUser agencyCardUser">
                  <div className="agencyCardUserLeft">
                    <div className="competitionCardUserIcon imgFull">
                      {comp?.container?.imageURL ? (
                        <Avatar src={comp?.container?.imageURL} />
                      ) : (
                        comp?.container?.emojiObject?.emoji
                      )}
                    </div>
                    <div className="competitionCardUserName">
                      <strong className="">{comp?.container?.containerName}</strong>
                    </div>
                  </div>
                  {comp?.isEpic ?
                    <div className="competitionCardStatus epic">EPIC</div> : null
                  }
                </div>
                {comp?.agency ? (
                  <div className="competitionCardUser agencyCardUser animateRight">
                    <div className="agencyCardUserLeft">
                      <Tooltip title={comp?.agency?.description} placement="bottom">
                        <div className="competitionCardUserIcon imgFull">
                          {comp?.agency?.logo ? (
                            <Avatar src={comp?.agency?.logo} />
                          ) : null}
                        </div>
                      </Tooltip>
                      {comp?.agency?.url ? (
                        <span
                          className="competitionCardUserLink"
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(`${comp?.agency?.url}`, "_blank");
                          }}
                        >
                          <ArrowLinkIcon />
                        </span>
                      ) : null}
                      <div className="competitionCardUserName">
                        <strong className="">{comp?.agency?.name}</strong>
                      </div>
                    </div>
                    <div className="competitionCardStatus">EPIC Partner</div>
                  </div>
              ) : null}
              </div>
            ) : null
          }
          
        </div>
      </div>
      <AppModal
        className="competitionInviteModal"
        isVisible={isVisible}
        onCancel={() => setIsVisible(false)}
      >
        <>
          <Typography className="competitionInviteModalTitle">
            Are you sure?
          </Typography>
          <div className="competitionCardButtons">
            <div className="competitionCardButtonHolder">
              <Button
                className="buttonApprove"
                onClick={(e) => {
                  e.stopPropagation();
                  setLoader(true);
                  formsLink
                    ? router.push(formsLink)
                    : handleAcceptInvitation(comp, url);
                  // router.push(formsLink);
                }}

                // disabled={isLoading}
              >
                Accept Invite
                {loader && <div className="loader-icon" />}
              </Button>
              <Button
                className="buttonDeny"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRejectInvitation(comp, participatedUser.email);
                  setIsVisible(false);
                  window.location.reload();
                }}
                // disabled={isLoading}
              >
                Delete Request
              </Button>
            </div>
          </div>
        </>
      </AppModal>
    </>
  );
};

export default CompetitionCard;
