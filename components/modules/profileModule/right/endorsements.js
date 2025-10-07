import { Avatar, Button, Typography, Image, Tooltip, Skeleton } from "antd";
import React, { useRef, useState } from "react";
import {
  ArrowLinkIcon,
  ArrowViewIcon,
  EyeHideIcon,
  EyeIcon,
  LikeSVGIcon,
  CheckCircleIcon,
  InfoNewIcon,
  ArrowUpIcon,
} from "../../../../utility/iconsLibrary";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";
import EmptyProfileSection from "../emptyProfileSection";

const EndorsedCard = ({ endorsement }) => {
  return (
    <li>
      <div className="profileEndorsementItem">
        <div className="profileEndorsementItemUpper">
          <div className="profileEndorsementAvatar">
            {endorsement?.imageURL ? (
              <Avatar src={endorsement?.imageURL} />
            ) : (
              <AppNameAvater user={endorsement} />
            )}
            {endorsement?.portfolio_link ? (
              <div
                className="iconVerified"
                onClick={() =>
                  window.open(`${endorsement?.portfolio_link}`, "_blank")
                }
              >
                <ArrowUpIcon className="verified-icon" />
              </div>
            ) : null}
            {/* <LikeSVGIcon className="iconLike" /> */}
            {/* {editable && (
            <span className="profileEndorsementViewButton">
              <EyeIcon className="iconShow" />
              <EyeHideIcon className="iconHide" />
            </span>
          )} */}
          </div>
          <div className="profileEndorsementTextbox">
            <Typography.Title className="profileEndorsementTitle" level={5}>
              <CheckCircleIcon />
              {endorsement?.firstName} {endorsement?.lastName}
              {/* <ArrowLinkIcon /> */}
            </Typography.Title>
            {endorsement?.description ? (
              <Typography.Paragraph className="profileEndorsementText">
                {endorsement?.description}
              </Typography.Paragraph>
            ) : null}
          </div>
        </div>

        <div className="profileEndorsementItemBelow">
          {endorsement?.skills?.map((skill) => (
            <Button
              className="profileEndorsementButton"
              key={JSON.stringify(skill)}
            >
              {skill?.name}
              <LikeSVGIcon />
            </Button>
          ))}
        </div>
      </div>
    </li>
  );
};

const Endorsements = ({
  editable,
  data,
  isViewable,
  allEndorsementsCount,
  fetchEndorsements,
  groupedEndorsementsCount,
  isMobile = false,
  loading,
}) => {
  const pageOffest = useRef(1);
  const endorsements = data;
  return (
    <div className="profileEndorsementBox">
      <div className="profileSidebarHead">
        <Typography.Title className="heading" level={3}>
          <span className="visibleMobile">
            Endorsements{" "}
            {allEndorsementsCount ? `(${allEndorsementsCount})` : ""}
          </span>
          {!isMobile &&
            `Endorsements ${
              allEndorsementsCount ? `(${allEndorsementsCount})` : ""
            }`}
          <Tooltip
            title={
              "Get Endorsed by verified judges for skills you perform well in"
            }
          >
            <span className="infoIcon">
              <InfoNewIcon />
            </span>
          </Tooltip>
        </Typography.Title>
        {/* {editable && (
          <ul className="profileCompetitionsViews">
            <li>
              <EyeIcon />
              <Typography.Text className="viewCount">12</Typography.Text>
            </li>
            <li>
              <EyeHideIcon />
              <Typography.Text className="viewCount">06</Typography.Text>
            </li>
          </ul>
        )} */}
      </div>
      {loading ? (
        <Skeleton loading={true} avatar />
      ) : (
        <div className={`profileStatsHolder ${isViewable ? "" : "blurState"}`}>
          {/* Hidden Profile item state */}
          <div className="profileStatsPlaceholderText hiddenMobile">
            Finish setting up your account to access endorsements from your
            judges
          </div>
          <div className="profileStatsPlaceholderText visibleMobile">
            Complete adding Account Info to preview your profile
          </div>

          {endorsements && endorsements.length ? (
            <div className="profileEndorsementWrap">
              <ul className="profileEndorsementList">
                {endorsements.map((data, idx) => (
                  <EndorsedCard key={idx} endorsement={data} />
                ))}
              </ul>
              {/* {endorsements?.length < groupedEndorsementsCount ? (
              <Button
                type="text"
                className="profileSidebarLinkWrap"
                onClick={() => {
                  pageOffest.current += 1;
                  fetchEndorsements(pageOffest.current);
                }}
              >
                View All
              </Button>
            ) : (
              <div />
            )} */}
            </div>
          ) : (
            <EmptyProfileSection section={"ENDORSEMENTS"} />
          )}
        </div>
      )}
    </div>
  );
};

export default Endorsements;
