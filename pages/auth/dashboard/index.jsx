import { useState } from "react";
import AppPageHeader from "../../../components/AppPageHeader";
import BrandingFooter from "../../../components/modules/profileModule/brandingFooter";
import StoreModule from "../../../components/modules/RewardsModule/StoreModule";
import withAuth from "../../../components/RouteAuthHandler/withAuth";
import { useEffect } from "react";
import { useRouter } from "next/router";
import OrganiseTabModule from "../../../components/modules/OrganiseTabModule";
import {
  getAllCompetitionsOrganized,
  getAllCompetitionsParticipated,
} from "../../../Redux/Actions";
import { useDispatch, useSelector } from "react-redux";
import CompeteTabModule from "../../../components/modules/CompeteTabModule";
import Api from "../../../services";

const RewardStore = ({ pusher }) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const [isLaunchCompetitionModalOpen, setIsLaunchCompetitionModalOpen] =
    useState(false);

  const [leaderboards, setLeaderboards] = useState([]);
  const [activeTab, setActiveTab] = useState(1);
  useEffect(() => {
    dispatch(getAllCompetitionsParticipated());
    dispatch(getAllCompetitionsOrganized());
  }, []);
  const [likedRewards, setLikedRewards] = useState([]);
  const [isSecondPhaseVisible, setSecondPhaseVisible] = useState(false);

  const getAllLikedRewards = async (userCode) => {
    const res = await Api.get(`/rewardStore/products/liked/${userCode}`);
    if (res?.code && !!res?.result?.length) {
      setLikedRewards(res?.result);
    }
  };
  useEffect(() => {
    if (user?.userCode) {
      getAllLikedRewards(user?.userCode);
    }
  }, [user]);

  useEffect(() => {
    if (router.query.rewardId || router.query.token || router.query?.screen) {
      setActiveTab(3);
    }
  }, [router]);

  const getLeaderBoard = async () => {
    try {
      const response = await Api.get("/leaderboards");
      if (response?.result && response?.code) {
        setLeaderboards(response?.result);
      }
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    getLeaderBoard();
  }, []);

  const searchOrganizedCompetitions = (search) => {
    dispatch(getAllCompetitionsOrganized(search));
  };

  const searchParticipatedCompetitions = (search) => {
    dispatch(getAllCompetitionsParticipated(search));
  };

  const [organiseSearch, setOrganizeSearch] = useState("");

  const [participateSearch, setParticipateSearch] = useState("");

  return (
    <div className="rewardStorePageWrapper">
      {!router?.query?.rewardId && (
        <AppPageHeader
          isLaunchCompetitionModalOpen={isLaunchCompetitionModalOpen}
          setIsLaunchCompetitionModalOpen={setIsLaunchCompetitionModalOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          rewardStore={true}
        />
      )}
      <div className="rewardStorePageMain">
        {activeTab == 1 && (
          <OrganiseTabModule
            user={user}
            likedReward={likedRewards}
            leaderboards={leaderboards}
            searchOrganizedCompetitions={searchOrganizedCompetitions}
            search={organiseSearch}
            setSearch={setOrganizeSearch}
          />
        )}
        {activeTab == 2 && (
          <CompeteTabModule
            user={user}
            likedReward={likedRewards}
            searchParticipatedCompetitions={searchParticipatedCompetitions}
            search={participateSearch}
            setSearch={setParticipateSearch}
          />
        )}
        {activeTab == 3 && <StoreModule pusher={pusher} />}
        {activeTab == 3 && <BrandingFooter />}
      </div>
    </div>
  );
};

export default withAuth(RewardStore);
