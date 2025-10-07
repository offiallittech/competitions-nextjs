import { Avatar, Button, Image, Input, Typography } from "antd";
import Carousel from "react-multi-carousel";
import StoreCategoriesList from "../StoreCategoriesList";
import RewardsList from "../RewardsList";
import { useEffect, useState } from "react";
import RewardDrawer from "../../../RewardDrawer";
import { useRouter } from "next/router";
import {
  ArrowBackIcon,
  CrossNewIcon,
  HeartIcon,
  LikedIcon,
  ReloadIcon,
  SearchIcon,
  WalletCoinIcon,
} from "../../../../utility/iconsLibrary";
import LikedRewards from "../LikedRewards";
import LikedReward from "../LikedReward";
import RewardDetail from "../RewardDetail";
import Api from "../../../../services";
import { useDispatch, useSelector } from "react-redux";
import { notify, refreshToken } from "../../../../Redux/Actions";
import debounce from "lodash/debounce";

const StoreModule = ({ pusher }) => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [rewardsList, setRewardsList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [openLiked, setOpenLiked] = useState(false);
  const [rewardDetail, setRewardDetail] = useState(null);
  const [likedRewards, setLikedRewards] = useState([]);
  const [search, setSearch] = useState("");
  const router = useRouter();

  const getAllRewards = async () => {
    const res = await Api.get(`/rewardStore/products`);
    if (res?.code && res?.result?.products) {
      setRewardsList(res?.result?.products);
      setCategories(res?.result?.categories);
      setSearch("");
    }
  };

  // const getAllCategories = async () => {
  //   const res = await Api.get("/rewardStore/categories");
  //   if (res?.code && res?.result) {
  //     setCategories(res?.result);
  //   }
  // };

  const getAllLikedRewards = async (userCode) => {
    const res = await Api.get(`/rewardStore/products/liked/${userCode}`);
    if (res?.code && res?.result) {
      setLikedRewards(res?.result);
    }
  };

  useEffect(() => {
    const channel = pusher.subscribe("NEW_REWARD_ADDED");

    channel.bind("receive_message", (payload) => {
      getAllRewards();
    });
  }, []);

  useEffect(() => {
    const channel = pusher.subscribe("SLAMCOINS_UPDATED");

    channel.bind("receive_message", (payload) => {
      dispatch(refreshToken());
    });
  }, []);

  useEffect(() => {
    // getAllCategories();
    getAllRewards();
  }, []);

  useEffect(() => {
    if (user?.userCode) {
      getAllLikedRewards(user?.userCode);
    }
  }, [user]);

  const getSingReward = async (productCode) => {
    const res = await Api.get(`/rewardStore/products/${productCode}`);
    if (res?.code && res?.result) {
      setRewardDetail(res?.result);
      setOpenLiked(false);
    }
  };

  useEffect(() => {
    if (rewardDetail?.productCode) {
      const channel = pusher.subscribe(rewardDetail?.productCode);

      channel.bind("receive_message", (payload) => {
        if (
          payload?.event === "PRODUCT_CLAIMED" &&
          payload?.productCode === rewardDetail?.productCode
        ) {
          getSingReward(payload?.productCode);
        }
      });
    }
  }, [rewardDetail]);

  useEffect(() => {
    if (rewardDetail?.productCode) {
      const channel = pusher.subscribe(rewardDetail?.productCode);

      channel.bind("receive_message", (payload) => {
        if (
          payload?.event === "PRODUCT_CLAIMED" &&
          payload?.productCode === rewardDetail?.productCode
        ) {
          getSingReward(payload?.productCode);
        }
      });
    }
  }, []);

  useEffect(() => {
    if (router.query.rewardId) getSingReward(router.query.rewardId);
    else setRewardDetail(null);
  }, [router]);

  const handleLiked = async (productCode) => {
    if (
      !likedRewards?.filter((item) => item?.productCode === productCode)?.length
    ) {
      const res = await Api.get(`/rewardStore/products/${productCode}/like`);
      if (res?.code && res?.result) {
        setRewardsList((prev) =>
          prev.map((item) =>
            item?.productCode === productCode
              ? { ...item, isLiked: true }
              : item
          )
        );
        setLikedRewards((prev) => [
          ...prev,
          ...rewardsList.filter((item) => item?.productCode === productCode),
        ]);
        getAllLikedRewards(user?.userCode);
        dispatch(
          notify({
            type: "success",
            message: "Product has been added to favourites successfully",
          })
        );
      }
    } else {
      handleRemoveLiked(productCode);
    }
  };

  const handleRemoveLiked = async (productCode) => {
    const res = await Api.get(`/rewardStore/products/${productCode}/like`);
    if (res?.code && res?.result) {
      setLikedRewards((prev) =>
        prev.filter((item) => item?.productCode !== productCode)
      );
      setRewardsList((prev) =>
        prev.map((item) =>
          item?.productCode === productCode ? { ...item, isLiked: false } : item
        )
      );
      dispatch(
        notify({
          type: "success",
          message: "Product has been removed from favourites successfully",
        })
      );
    }
  };

  const onCategorySelected = async (categoryCode) => {
    if (categoryCode !== "all") {
      const res = await Api.get(
        `/rewardStore/products/all/${categoryCode}?search=${search}`
      );
      if (res?.code && res?.result) {
        setRewardsList(res?.result?.products);
        // setCategories(res?.result?.categories);
      }
    } else {
      getAllRewards();
    }
  };

  const debouncedSearch = debounce(async (search) => {
    if (search) {
      const res = await Api.post("/rewardStore/products/search", { search });
      if (res?.code && res?.result) {
        setRewardsList(res?.result?.products);
        setCategories(res?.result?.categories);
      }
    } else {
      getAllRewards();
    }
  }, 1000);

  return (
    <div className="rewardExplorePageContent" id="scrolling-id">
      <div
        className={`rewardExplorePriHeader ${
          !rewardDetail ? "" : "detailsHeader"
        }`}
      >
        <div className="rewardExplorePriHeaderLeft">
          {!rewardDetail ? (
            <strong className="rewardExplorePriHeaderTitle">Explore</strong>
          ) : (
            <div className="rewardDetailsBackHead">
              <span
                className="rewardDetailsBackButton"
                onClick={() => router.push("/auth/dashboard")}
              >
                {" "}
                <ArrowBackIcon />{" "}
              </span>{" "}
              <strong className="titleRewards">Rewards</strong>
            </div>
          )}
        </div>
        <div className="rewardExplorePriHeaderRight">
          <div className="rewardExploreWallet">
            <WalletCoinIcon />
            <span className="text textWallet">
              {user?.coins?.toFixed(2) || 0}
            </span>
            <span
              onClick={() => dispatch(refreshToken())}
              className="iconReload"
            >
              <ReloadIcon />
            </span>
          </div>
          {!rewardDetail && likedRewards?.length > 0 && (
            <div
              className="rewardExploreLiked"
              onClick={() => {
                setOpenLiked(true);
              }}
            >
              <LikedIcon /> <span className="text">{likedRewards.length}</span>
            </div>
          )}
        </div>
      </div>
      {!rewardDetail ? (
        <div>
          <div className="rewardExploreSecHeader">
            <div className="rewardExploreSecHeaderSlider">
              {/* <StoreCategoriesList
                categories={categories}
                onCategorySelected={onCategorySelected}
              /> */}
            </div>
            <div className="rewardExploreSecHeaderSearch">
              <SearchIcon />
              <Input
                name="search"
                onChange={(e) => {
                  setSearch(e.target.value);
                  debouncedSearch(e.target.value);
                }}
                value={search}
                placeholder="Search Items"
              />
              {!!search && (
                <div
                  className="clearButton"
                  onClick={() => {
                    setSearch("");
                    getAllRewards();
                    // setTriggerReload((prev) => !prev);
                    // setSearchText("");
                  }}
                >
                  <CrossNewIcon />
                </div>
              )}
            </div>
          </div>
          <div className="rewardExploreListWrapper">
            {rewardsList?.length > 0 ? (
              <RewardsList
                rewardsList={rewardsList}
                likedRewards={likedRewards}
                handleLiked={handleLiked}
              />
            ) : (
              <div className="rewardExplorePlaceholder">
                <div className="rewardExplorePlaceholderImage">
                  <img
                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1695638232415_Group_239019.png"
                    alt="Not found"
                  />
                </div>
                <Typography className="rewardExplorePlaceholderText">
                  No Rewards were found
                </Typography>
              </div>
            )}
          </div>
        </div>
      ) : (
        <RewardDetail
          userCoins={user?.coins ? user?.coins : 0}
          rewardDetail={rewardDetail}
          handleLiked={handleLiked}
          likedRewards={likedRewards}
        />
      )}
      {likedRewards?.length > 0 && (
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
export default StoreModule;
