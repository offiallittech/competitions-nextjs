import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCompetitionsParticipated, notify } from "../../../Redux/Actions";
import Api from "../../../services";
import { ArrowBackIcon, SearchIcon } from "../../../utility/iconsLibrary";
import RewardDrawer from "../../RewardDrawer";
import LikedRewards from "../RewardsModule/LikedRewards";
import CompetitionCard from "./CompetetionCard";
import { Input } from "antd";

const CompeteTabModule = ({
  user,
  likedReward,
  searchParticipatedCompetitions,
  search,
  setSearch,
}) => {
  const competition = useSelector((state) => state.competition);
  const dispatch = useDispatch();

  const [openLiked, setOpenLiked] = useState(false);
  const [likedRewards, setLikedRewards] = useState([...likedReward]);

  const [allCompetitions, setAllCompetitions] = useState([
    ...competition.participated,
  ]);
  useEffect(() => {
    setAllCompetitions([...competition.participated]);
  }, [competition?.participated]);
  const handleRemoveLiked = async (productCode) => {
    const res = await Api.get(`/rewardStore/products/${productCode}/like`);
    if (res?.code && res?.result) {
      setLikedRewards((prev) =>
        prev.filter((item) => item?.productCode !== productCode)
      );
      dispatch(
        notify({
          type: "success",
          message: "Product has been removed from favourites successfully",
        })
      );
    }
  };
  return (
    <div className="rewardExplorePageContent">
      <div className="rewardExplorePriHeader">
        <div className="rewardExplorePriHeaderLeft">
          <strong className="rewardExplorePriHeaderTitle">
            Your Competitions
          </strong>
        </div>
        <div className="rewardExplorePriHeaderRight">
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
                  dispatch(getAllCompetitionsParticipated());
                }
              }}
              onPressEnter={(e) =>
                searchParticipatedCompetitions(e.target.value)
              }
              onBlur={(e) => searchParticipatedCompetitions(e.target.value)}
            />
          </div>
          {/* <div className="rewardExploreWallet">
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
          )} */}
        </div>
      </div>
      <div className="competitionCardsList">
        {!!allCompetitions?.length ? (
          allCompetitions?.map((comp, key) => (
            <CompetitionCard
              key={key}
              // comp={competition?.organized?.[index]}
              comp={comp}
              user={user}
            />
          ))
        ) : !search ? (
          <div className="rewardExplorePlaceholder">
            <div className="rewardExplorePlaceholderImage">
              <img
                src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1695752085154_imgplaceholder02.png"
                alt=""
              />
            </div>
            <span className="rewardExplorePlaceholderText">
              All competitions Participated by you will show up here
            </span>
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
      {!!likedRewards?.length && (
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
      )}
    </div>
  );
};

export default CompeteTabModule;
