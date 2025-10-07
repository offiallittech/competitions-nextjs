import { Avatar, Button, Image, Tooltip, Typography } from "antd";
import { useState } from "react";
import { useSelector } from "react-redux";
import {
  EyeHideIcon,
  EyeIcon,
  LeaderBoardThunderBoltIcon,
  ArrowLinkIcon,
  RewardCoinImg,
  CheckedGreenIcon,
  DotsIcon,
  AwaySmallIcon,
  CheckedGreenSmallIcon,
} from "../../../utility/iconsLibrary";
import { useRouter } from "next/router";

const ScoreCard = ({
  container,
  onHideContainer,
  leaderboard,
  setActiveTabKey,
  showScore,
  from,
  showCoin,
}) => {
  const router = useRouter();
  const [isHidden, setIsHidden] = useState(container.isHidden);
  const user = useSelector((state) => state.auth.user);

  return (
    <div
      className={`leaderboardStatsCard ${
        !container?.relations?.[0]?.Container?.users?.length
          ? "unassegnedContainer"
          : ""
      } ${container.isHidden ? "bg-slate-700" : ""}`}
    >
      <div className="leaderboardStatsCardTeamInfo">
        {/* {user.userCode === leaderboard?.createdBy && (
          <Button
            className="buttonShowHide"
            type="text"
            icon={isHidden ? <EyeIcon /> : <EyeHideIcon />}
            onClick={() => {
              setIsHidden(!isHidden);
              onHideContainer(container, !isHidden);
            }}
          />
        )} */}
        {/* <Typography.Text className="textRank">
          <span className="hash">#</span>
          {container?.currentRank === 0
            ? container?.prevRank
            : container?.currentRank}
        </Typography.Text> */}
        <Typography.Text className="textRank">
          <span className="hash">#</span>
          {container?.rank}
        </Typography.Text>
        <div className="leaderboardStatsAvatar">
          {container?.emojiObject ? (
            <p style={{ fontSize: "2rem" }}>{container?.emojiObject?.emoji}</p>
          ) : (
            <Image
              src={container?.imageURL}
              preview={false}
              width={35}
              heigth={35}
              alt="img"
            />
          )}
          {!!container?.relations?.[0]?.Container?.users?.length ? (
            container?.relations?.[0]?.Container?.users?.every(
              (u) => u?.status === "ONBOARDED"
            ) ? (
              <CheckedGreenSmallIcon className="iconChecked" />
            ) : (
              <AwaySmallIcon className="iconInvited" />
            )
          ) : null}
        </div>
        <Typography.Paragraph className="teamName">
          {container?.containerName}{" "}
          <span className="unassignedText">
            {!container?.relations?.[0]?.Container?.users?.length
              ? "(unassigned)"
              : null}
          </span>
        </Typography.Paragraph>

        {/* {from == "ORGANISER" && (
          <div
            className="leaderboardArrowIcon"
            onClick={() =>
              router.push({
                pathname: router.asPath.split("?").shift(),
                query: `content=containers&containerCode=${container?.relations?.[0]?.containerCode}`,
              })
            }
          >
            <ArrowLinkIcon />
          </div>
        )} */}
      </div>
      {/* <div className="leaderboardStatsCardIcons">
        <Avatar.Group>
          {container?.relations?.slice(0, 3)?.map((relation, i) => (
            <Avatar
              className={`${
                relation?.Container?.roomCode === "disqualified" && "grayscale"
              } cursor-pointer`}
              alt={relation.Container?.Competition?.competitionName}
              src={
                <>
                  <Tooltip
                    color={"geekblue"}
                    placement="top"
                    title={relation.Container?.Competition?.competitionName}
                  >
                    {relation.Container?.Competition?.imageURL ? (
                      relation.Container?.Competition?.imageURL
                    ) : (
                      <span>
                        {relation.Container?.Competition?.emojiObject?.emoji}
                      </span>
                    )}
                  </Tooltip>
                </>
              }
              key={relation.competitionCode}
            />
          ))}
          {container?.relations?.length > 3 && (
            <Avatar
              className="cursor-pointer"
              // alt={relation.Container?.Competition?.competitionName}
              src={
                <div className="ml-3">
                  <Tooltip
                    color={"geekblue"}
                    placement="top"
                    title={
                      <div>
                        {container?.relations?.length ? (
                          container?.relations?.slice(3).map((relation, i) => {
                            <Typography.Text key={i} className="text-white">
                              {
                                relation?.Container?.Competition
                                  ?.competitionName
                              }
                            </Typography.Text>;
                          })
                        ) : (
                          <span></span>
                        )}
                      </div>
                    }
                  >
                    <Typography.Text className="text-center">
                      +{container?.relations?.length - 3}
                    </Typography.Text>
                  </Tooltip>
                </div>
              }
              // key={relation.competitionCode}
            />
          )}
        </Avatar.Group>
      </div> */}

      {(showScore || from === "ORGANISER" || from === "PUBLIC") && (
        <div className="leaderboardStatsCardPointsWrap">
          {showCoin ? (
            <div className="leaderboardStatsCardPoints iconCoin">
              <div className="ant-image">
                <RewardCoinImg />
              </div>
              <Typography.Text>
                {container?.coins ? Number(container?.coins)?.toFixed(2) : 0}
              </Typography.Text>
            </div>
          ) : null}
          <div className="leaderboardStatsCardPoints">
            <LeaderBoardThunderBoltIcon />
            <Typography.Text>
              {container?.score ? container?.score?.toPrecision(4) : 0}{" "}
              <span>pts</span>
            </Typography.Text>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScoreCard;
