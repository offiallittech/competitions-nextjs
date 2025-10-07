import { Avatar, Button, Tooltip } from "antd";
import moment from "moment";
import {
  competitionsMenu,
  routeGenerator,
  routes,
} from "../../../../utility/config";
import Api from "../../../../services";
import { notify } from "../../../../Redux/Actions";
import { useDispatch } from "react-redux";
import AppDropDown from "../../../AppDropdown";
import { EllipsisOutlined } from "@ant-design/icons";
import { ArrowLinkIcon, DotsIcon } from "../../../../utility/iconsLibrary";
import { useRouter } from "next/router";

const CompetitionCard = ({ comp, user }) => {
  const router = useRouter();

  const dispatch = useDispatch();
  const url = routeGenerator(routes.competitionOrganised, {
    competitionCode: comp.competitionCode,
  });

  const participatedUser = comp?.users?.find(
    (usr) =>
      usr.email === user.email &&
      usr.status !== "ONBOARDED" &&
      comp.containerCode
  );
  const crewUser = comp?.crew?.find((crew) => crew?.email === user?.email);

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
      : "";

  const handleUpdateCrewStatus = async (email, status, comp) => {
    const body = { email, status };
    try {
      const response = await Api.update(
        `/settings/crewSettings/${comp?.competitionCode}`,
        body
      );
      if (response?.result && response?.code) {
        dispatch(
          notify({
            type: "success",
            message: "Crew status updated successfully",
          })
        );
        // setUpdateCrew(!updateCrew);
      } else {
        dispatch(notify({ type: "error", message: "Something went wrong" }));
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className="competitionCard"
      onClick={() =>
        router.push(`/auth/competitions/o/${comp?.competitionCode}`)
      }
    >
      <div className="competitionCardBox">
        {
          !crewUser ?
            <AppDropDown
              // onClick={(e) => e.stopPropagation()}
              label={<DotsIcon />}
              iconShow={false}
              menu={competitionsMenu(url, "ORGANIZED", comp?.competitionType)}
            />
            : null
        }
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
              {comp?.competitionName?.length > 25 ? (
                <Tooltip title={comp?.competitionName}>
                  {comp?.competitionName?.slice(0, 25)} ...
                </Tooltip>
              ) : (
                comp?.competitionName
              )}
            </strong>
            <ul className="competitionCardMeta">
              <li>{moment(comp?.createdAt)?.format("DD MMM, YY")}</li>
              <li>{comp?.competitionType}</li>
            </ul>
          </div>
        </div>
        <div
          className={`competitionCardStatusHolder ${comp?.status === "ACTIVE"
            ? "ongoing"
            : comp?.status === "CONCLUDED"
              ? "concluded"
              : ""
            }`}
        >
          <div className="competitionCardCategory">
            <Avatar
              className="competitionCardCategoryIcon"
              src={comp?.category?.[0]?.imageUrl}
            />
            <strong className="competitionCardCategoryTitle">
              {comp?.category?.[0]?.categoryName}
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
        <div
          className={`competitionCardUserType ${comp?.isEpic && comp?.agency ? "epicCardType" : ""} ${crewUser?.status === "DENIED" ? "shadowAdded" : ""
            }`}
        >
          <div className="competitionCardUser agencyCardUser">
            <div className="agencyCardUserLeft">
              <div className="competitionCardUserIcon">
                {comp?.createdBy === user?.userCode ? (
                  <img
                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1695837207152_iconadmin.svg"
                    alt=""
                  />
                ) : (
                  <img
                    src="https://rethink-competitions.s3.amazonaws.com/1695755755451_crewicon.svg"
                    alt=""
                  />
                )}
              </div>
              <div className="competitionCardUserName">
                {comp?.createdBy === user?.userCode ? "Admin" : "Crew"}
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
          {crewUser ? (
            <div className="competitionCardButtons">
              {crewUser?.status === "ONBOARDED" ||
                crewUser?.status === "DENIED" ? null : (
                <div className="competitionCardButtonHolder">
                  <Button
                    className="buttonApprove"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUpdateCrewStatus(
                        crewUser?.email,
                        "ONBOARDED",
                        comp
                      );
                    }}
                  >
                    Approve
                  </Button>
                  <Button
                    className="buttonDeny"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUpdateCrewStatus(crewUser?.email, "DENIED", comp);
                    }}
                  >
                    Deny
                  </Button>
                </div>
              )}
            </div>
          ) : (
            null
          )}
        </div>
      </div>
    </div>
  );
};

export default CompetitionCard;
