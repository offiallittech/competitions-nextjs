import { useRouter } from "next/router";
import React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllCompetitionsOrganized,
  getAllCompetitionsParticipated,
  notify,
} from "../../../Redux/Actions";
import { Avatar, Button, Dropdown, Image, Input, List, Typography } from "antd";

import VirtualList from "rc-virtual-list";
import { useState } from "react";
import CreateCompetitionModal from "../../AppModal/createCompetitionModal";
import {
  ArrowBackIcon,
  ArrowDownSmallSVGIcon,
  LikedIcon,
  PlusNewIcon,
  SearchIcon,
  WalletCoinIcon,
} from "../../../utility/iconsLibrary";
import Api from "../../../services";
import RewardDrawer from "../../RewardDrawer";
import LikedRewards from "../RewardsModule/LikedRewards";
import moment from "moment";
import VirtualizedList from "../../VirtualizedList";
import CompetitionCard from "./CompetitionCard";
import AppModal from "../../AppModal";
import { routeGenerator, routes } from "../../../utility/config";
import useMediaQuery from "../../../hooks/useMediaQuery";
import CreateLeaderboardModal from "../../AppModal/createLeaderboardModal";
import AppCompetitionsPopover from "../../AppCompetitionsPopover";

const OrganiseTabModule = ({
  user,
  likedReward,
  leaderboards,
  searchOrganizedCompetitions,
  search,
  setSearch,
}) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const competition = useSelector((state) => state.competition);

  const [allCompetitions, setAllCompetitions] = useState([
    ...competition.organized,
  ]);

  useEffect(() => {
    setAllCompetitions([...competition.organized]);
  }, [competition?.organized]);

  const [open, setOpen] = useState(false);

  const [isVisible, setVisible] = useState(false);
  const [isEpic, setEpic] = useState(false);

  const [leaderBoardIsVisible, setLeaderboardVisible] = useState(false);
  const [isPopVisible, setIsPopVisible] = useState(false);

  const [likedRewards, setLikedRewards] = useState([...likedReward]);
  const [isSecondPhaseVisible, setSecondPhaseVisible] = useState(false);

  const isMobile = useMediaQuery("(max-width: 767px)");

  // const handleRemoveLiked = async (productCode) => {
  //   const res = await Api.get(`/rewardStore/products/${productCode}/like`);
  //   if (res?.code && res?.result) {
  //     setLikedRewards((prev) =>
  //       prev.filter((item) => item?.productCode !== productCode)
  //     );
  //     dispatch(
  //       notify({
  //         type: "success",
  //         message: "Product has been removed from favourites successfully",
  //       })
  //     );
  //   }
  // };

  // const getCrews = async () => {
  //   try {
  //     const response = await Api.get("/competition/crew");
  //     if (response?.result && response?.code) {
  //       const acceptedCrewComp = response?.result.filter((comp) => {
  //         const crew = comp?.crew?.find((crew) => crew?.email === user?.email);
  //         if (crew?.status === "ONBOARDED") return comp;
  //       });
  //       const nonAcceptedCrewComp = response?.result.filter((comp) => {
  //         if (comp?.status === "ACTIVE") {
  //           const crew = comp?.crew?.find(
  //             (crew) => crew?.email === user?.email
  //           );
  //           if (crew?.status === "INVITED") return comp;
  //         }
  //       });
  //       const dateSortComp = [
  //         ...acceptedCrewComp,
  //         ...competition?.organized,
  //       ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  //       setAllCompetitions([...nonAcceptedCrewComp, ...dateSortComp]);
  //     }
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  // useEffect(() => {
  //   getCrews();
  // }, [competition.organized]);

  const Leaderboards = ({ allLeaderboards, type = "" }) => {
    if (!allLeaderboards?.length) {
      return (
        <div>
          {type !== "SEARCH" ? (
            <div className="competitionPlaceholderBlock">
              <Image
                preview={false}
                width={200}
                height={200}
                alt="thumbnail"
                // src={background2}
                src="https://rethink-competitions.s3.amazonaws.com/1672078146919_image_357.png"
              />
              <Typography.Text className="competitionPlaceholderText">
                All your leaderboards will show up here{" "}
              </Typography.Text>
            </div>
          ) : null}
        </div>
      );
    }
    if (allLeaderboards?.length) {
      return (
        <List className="dashboardLeaderboardsList">
          <VirtualList data={allLeaderboards} itemHeight={47} itemKey="email">
            {(item) => {
              const url = routeGenerator(routes.leaderboard, {
                leaderboardID: item._id,
              });
              return (
                <div className="relative" key={item._id}>
                  <a href={url}>
                    <List.Item.Meta
                      className="dashboardPopoverTabsRow current"
                      avatar={
                        item?.emojiObject ? (
                          <p
                            className="dashboardPopoverEmoji"
                            style={{ fontSize: "2rem" }}
                          >
                            {item?.emojiObject.emoji}
                          </p>
                        ) : (
                          <Image
                            src={item?.imageURL}
                            preview={false}
                            width={100}
                            heigth={100}
                            alt="img"
                          />
                        )
                      }
                      title={<>{item.leaderboardName}</>}
                      description={
                        <>
                          {/* <AimOutlined />  */}
                          {"Created"} on:{" "}
                          {moment(item.createdAt).format(
                            isMobile ? "DD/MM/YY" : "DD MMM, YYYY"
                          )}{" "}
                          | {item?.competitions?.length} Competition
                          {item?.competitions?.length > 1 ? "s" : ""}
                        </>
                      }
                    />
                  </a>
                </div>
              );
            }}
          </VirtualList>
        </List>
      );
    }
  };

  return (
    <div className="rewardExplorePageContent">
      <div className="rewardExplorePriHeader organise-head">
        <div className="rewardExplorePriHeaderLeft">
          <strong className="rewardExplorePriHeaderTitle">
            Your Competitions
          </strong>
        </div>

        <div className="rewardExplorePriHeaderRight">
          {allCompetitions?.length > 0 || search ? (
            <div className="dashboardSearchBox">
              <SearchIcon />
              <Input
                type="text"
                placeholder="Search Dashboard"
                value={search}
                onChange={(e) => {
                  if (e.target.value) setSearch(e.target.value);
                  else {
                    setSearch(e.target.value);
                    dispatch(getAllCompetitionsOrganized());
                  }
                }}
                onPressEnter={(e) =>
                  searchOrganizedCompetitions(e.target.value)
                }
                onBlur={(e) => searchOrganizedCompetitions(e.target.value)}
              />
            </div>
          ) : null}
          {/* <div className="buttonLeaderboards" onClick={() => setOpen(true)}>
            <span className="buttonIcon">
              <img
                src="https://rethink-competitions.s3.amazonaws.com/1701799234652_icon.png"
                alt="Image Description"
              />
            </span>
            <span className="text">Leaderboard</span>
            <ArrowDownSmallSVGIcon />
          </div> */}
          {allCompetitions?.length > 0 || search ? (
            <AppCompetitionsPopover
              leaderBoardIsVisible={leaderBoardIsVisible}
              key={1}
              // data={competitionsListDummy}
              leaderboardData={leaderboards}
              className="m-5"
              setLeaderboardVisible={setLeaderboardVisible}
              setVisible={setVisible}
              setIsPopVisible={setIsPopVisible}
              isPopVisible={isPopVisible}
            >
              {/* <Button
              className="dashboardLink"
              type="text"
              onClick={() => setIsPopVisible(true)}
            >
              Dashboard <ArrowDownSmallSVGIcon />{" "}
            </Button> */}
              {/* <div className="buttonLeaderboards" onClick={() => setOpen(true)}> */}
              <div className="buttonLeaderboards">
                <span className="buttonIcon">
                  <img
                    src="https://rethink-competitions.s3.amazonaws.com/1701799234652_icon.png"
                    alt="Image Description"
                  />
                </span>
                <span className="text">Leaderboard</span>
                <ArrowDownSmallSVGIcon />
              </div>
            </AppCompetitionsPopover>
          ) : null}
        </div>
        {/* <div className="rewardExplorePriHeaderRight">
          <div className="rewardExploreWallet">
            <WalletCoinIcon />
            <span className="text">{user?.coins || 0}</span>
          </div>
          {!!likedRewards?.length && (
            <div
              className="rewardExploreLiked"
              onClick={() => {
                setOpenLiked(true);
              }}
            >
              <LikedIcon /> <span className="text">{likedRewards.length}</span>
            </div>
          )}
        </div> */}
      </div>
      <div className="competitionCardsList">
        {!!allCompetitions?.length && (
          <>
            <div className="competitionCard createButtonCard">
              <div
                className="competitionCardCreate"
                onClick={() => setVisible(true)}
              >
                <PlusNewIcon />
                <span className="buttonText">+ Create Competition</span>
              </div>
              {user?.email === "a.saboorpu01@gmail.com" ||
              user?.email === "kundan@litschool.in" ? (
                <div
                  className="competitionCardCreate"
                  onClick={() => {
                    setEpic(true);
                    setVisible(true);
                  }}
                >
                  <PlusNewIcon />
                  <span className="buttonText">+ Create Epic</span>
                </div>
              ) : null}
            </div>
          </>
        )}
        {!!allCompetitions?.length ? (
          allCompetitions?.map((comp, key) => (
            <CompetitionCard
              key={key}
              // comp={competition?.organized?.[index]}
              comp={comp}
              setVisible={setVisible}
              user={user}
            />
          ))
        ) : !search ? (
          <div className="rewardExplorePlaceholder">
            <div className="rewardExplorePlaceholderImage">
              <img
                src="https://rethink-competitions.s3.amazonaws.com/1695751970711_imgplaceholder01.png"
                alt=""
              />
            </div>
            <span className="rewardExplorePlaceholderText">
              All competitions organised by you will show up here
            </span>
            <div className="rewardExplorePlaceholderButton">
              <Button
                type="primary"
                onClick={() => {
                  setVisible(true);
                }}
              >
                + Create Competition
              </Button>
              <Button
                type="primary"
                onClick={() => {
                  setEpic(true);
                  setVisible(true);
                }}
              >
                + Create Epic
              </Button>
            </div>
          </div>
        ) : (
          <div className="rewardExplorePlaceholder">
            <div className="rewardExplorePlaceholderImage">
              <img
                src="https://rethink-competitions.s3.amazonaws.com/1705997518759_Group_239335.png"
                alt=""
              />
            </div>
            <span className="rewardExplorePlaceholderText">
              No Results were found
            </span>
          </div>
        )}
      </div>
      <CreateCompetitionModal
        isVisible={isVisible}
        isEpic={isEpic}
        setEpic={setEpic}
        setVisible={setVisible}
        isSecondPhaseVisible={isSecondPhaseVisible}
        setSecondPhaseVisible={setSecondPhaseVisible}
      />
      <AppModal isVisible={open} onCancel={() => setOpen(false)}>
        <div className="relative dashboardPopoverTabsContent">
          <Leaderboards allLeaderboards={leaderboards} />
          <Button
            className="absolute bottom-0 z-50 buttonCreateCompetition"
            onClick={() => setLeaderboardVisible(true)}
          >
            + Create Leaderboard
          </Button>
        </div>
      </AppModal>
      <CreateLeaderboardModal
        isVisible={leaderBoardIsVisible}
        setVisible={setLeaderboardVisible}
        setIsLaunchCompetitionModalOpen={setVisible}
      />
      {/* {!!likedRewards?.length && (
        <RewardDrawer
          title={`Liked Products (${likedRewards?.length})`}
          closeIcon={<ArrowBackIcon />}
          open={openLiked}
          onClose={() => setOpenLiked(false)}
        >
          <LikedRewards
            data={likedRewards}
            handleRemoveLiked={handleRemoveLiked}
            userCoins={user?.coins ? user?.coins : 0}
          />
        </RewardDrawer>
      )} */}
    </div>
  );
};

export default OrganiseTabModule;
