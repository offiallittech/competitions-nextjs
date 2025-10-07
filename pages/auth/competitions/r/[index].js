import { Button, Layout, Typography } from "antd";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getCompetitionByCompetitionCode,
  notify,
  setDisable,
  setRewardData,
} from "../../../../Redux/Actions";
import withAuth from "../../../../components/RouteAuthHandler/withAuth";
import RewardsContent from "../../../../components/modules/RewardsModule/RewardsContent";
import RewardsSideBar from "../../../../components/modules/RewardsModule/RewardsSidebar";
import BrandingFooter from "../../../../components/modules/profileModule/brandingFooter";
import Api from "../../../../services";
import { decodeBase64 } from "../../../../utility/common";
import { socketEvents } from "../../../../utility/config";
import { SLAM_COIN_RATE } from "../../../../utility/constants";
import { ArrowBackIcon, TickIcon } from "../../../../utility/iconsLibrary";

const Reward = ({ pusher }) => {
  const user = useSelector((state) => state.auth.user);
  const competition = useSelector((state) => state?.competition?.current);
  const rewardData = useSelector((state) => state?.reward);
  const disable = useSelector((state) => state?.reward?.disable);
  const [screen, setScreen] = useState(
    user?.email === "qtester400@gmail.com" ||
      user?.email === "kundan@litschool.in" ||
      user?.email === "anushkabaj@gmail.com"
      ? "SLAMCOIN"
      : "SLAMREWARD"
  );
  const [placements, setPlacements] = useState([]);
  const [purchaseHistory, setPurchaseHistory] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [reward, setReward] = useState();
  const router = useRouter();

  const processingPayment = async (data) => {
    const statusResponse = await Api.get(
      `/payment/checkStatus/${data.merchantTransactionId}?competitionCode=${router?.query?.index}`
    );

    if (statusResponse?.code && statusResponse?.result) {
      await Api.post("/slamCoin/purchase", {
        competitionCode: router?.query?.index,
        coins: data.coins,
        coinRate: SLAM_COIN_RATE,
        fee: data.coins * SLAM_COIN_RATE,
        cgst: data.cgst,
        igst: data.igst,
        totalAmount: data.totalAmount,
        transactionId: statusResponse?.result?.transaction?._id,
      });
    }
  };

  const popStateAction = () => {
    router.replace(
      `/auth/competitions/o/${router?.query?.index}?content=settings`
    );
  };

  const dispatch = useDispatch();
  useEffect(() => {
    if (router?.query?.index) {
      dispatch(
        getCompetitionByCompetitionCode({
          competitionCode: router?.query?.index,
        })
      );
    }
    if (router?.query?.screen) {
      if (router?.query?.screen === "prizes") {
        setScreen("SLAMREWARD");
      }
    }
    if (router?.query?.token) {
      const tokenPayload = decodeBase64(router?.query?.token);
      processingPayment(tokenPayload);
    }
  }, [router]);

  const getPlacement = async (competitionCode) => {
    const res = await Api.get(`/placements/${competitionCode}`);
    if (res?.code && res?.result?.places) {
      setPlacements(res?.result?.places);
      dispatch(
        setRewardData({
          places: res?.result?.places,
          prizes: res?.result?.prizes,
          medals: res?.result?.medals,
          trophies: res?.result?.trophies,
        })
      );
    }
  };
  useEffect(() => {
    if (competition?.status === "CONCLUDED") {
      dispatch(
        notify({ type: "info", message: "This competition has been Concluded" })
      );
      router.push("/auth/dashboard");
    }
    if (competition?.competitionCode) {
      getPlacement(competition?.competitionCode);
    }
    if (competition?.slamCoins) {
      setReward((prev) => ({
        ...prev,
        excludePlacements: competition?.slamCoins?.excludePlacements,
      }));
    }
  }, [competition]);

  const getPurchaseHistory = async (competitionCode) => {
    const res = await Api.get(`/slamCoin/purchaseHistory/${competitionCode}`);
    if (res?.code && res?.result) {
      setPurchaseHistory(res?.result);
    }
  };

  useEffect(() => {
    if (competition?.competitionCode) {
      const channel = pusher.subscribe(competition?.competitionCode);

      channel.bind("receive_message", (payload) => {
        if (payload.event === socketEvents.UPDATE_SLAM_COINS) {
          getPurchaseHistory(competition?.competitionCode);
          dispatch(
            getCompetitionByCompetitionCode({
              competitionCode: competition?.competitionCode,
            })
          );
        } else if (payload?.event === socketEvents.PLACEMENTS_UPDATED) {
          getPlacement(competition?.competitionCode);
        }
      });
    }
  }, [competition]);

  useEffect(() => {
    if (competition?.competitionCode) {
      getPurchaseHistory(competition?.competitionCode);
    }
  }, [competition]);

  const rewardSave = async () => {
    setLoading(true);

    if (screen === "SLAMCOIN") {
      const res = await Api.post("/slamCoin/distribution", {
        competitionCode: competition?.competitionCode,
        placements: reward?.placements
          ? reward?.placements
          : competition?.slamCoins?.distribution?.placements,
        participants: reward?.participants
          ? reward?.participants
          : competition?.slamCoins?.distribution?.participants,
        excludePlacements: reward?.excludePlacements,
      });
      if (res?.code) {
        setLoading(false);
        dispatch(
          notify({
            type: "success",
            message: "Slam Coins have been distributed Successfully",
          })
        );
        dispatch(setDisable(true));
      }
      // } else if (screen === "SLAMREWARD") {
    } else {
      const res = await Api?.update(
        `/placements/${competition?.competitionCode}`,
        rewardData
      );

      if (res.code && res?.result) {
        dispatch(
          setRewardData({
            places: res?.result?.places,
            prizes: res?.result?.prizes,
            medals: res?.result?.medals,
            trophies: res?.result?.trophies,
          })
        );
        setPlacements(res?.result?.places);
        setLoading(false);
        dispatch(setDisable(true));
        dispatch(
          notify({
            type: "success",
            message: "Rewards has been assigned successfully",
          })
        );
      }
    }
  };

  return (
    <div className="certificatesPage">
      <Layout>
        <div className="certificatesPageWrapper">
          <div className="certificatesPageHeader">
            <div className="certificatesPageHeaderLeft">
              <Button
                className="certificatesPageBackButton"
                icon={<ArrowBackIcon />}
                onClick={() => popStateAction()}
              />
              <Typography.Title
                level={3}
                className="certificatesPageHeaderTitle"
              >
                Competition Rewards
              </Typography.Title>
            </div>
            {!disable ? (
              <div className="certificatesPageHeaderRight">
                <div className="certificatesPageHeaderButtons">
                  <Button
                    className="certificatesPageButton buttonSave btnSaveRewards"
                    icon={!isLoading && <TickIcon />}
                    onClick={rewardSave}
                    // disabled={
                    //   screen === "SLAMCOIN"
                    //     ? !competition?.slamCoins ||
                    //       !(
                    //         reward?.placements ||
                    //         reward?.participants ||
                    //         reward?.excludePlacements !==
                    //           competition?.slamCoins?.excludePlacements
                    //       )
                    //     : screen === "SLAMREWARD"
                    //     ? disable
                    //     : screen === "SLAMTROPHY"
                    //     ? disable
                    //     : false
                    // }
                  >
                    {!isLoading ? (
                      <>
                        {" "}
                        {/* <span className="iconTick visibleTabletMobile">
                        <TickThickIcon />
                      </span> */}
                        <span>Save</span>
                      </>
                    ) : (
                      <div className="loader-icon" />
                    )}
                  </Button>
                </div>
              </div>
            ) : null}
          </div>
          <div className="certificatesPageScroller rewardsPage">
            <div className="certificatesPageContainer">
              <Layout className="certificatesPageHolder">
                <Layout.Sider className="certificatesPageSidebar">
                  <RewardsSideBar
                    user={user}
                    setScreen={setScreen}
                    screen={screen}
                  />
                </Layout.Sider>
                <Layout.Content className="certificatesPageContent">
                  <RewardsContent
                    screen={screen}
                    placementData={placements}
                    purchaseHistory={purchaseHistory}
                    competition={competition}
                    reward={reward}
                    setReward={setReward}
                  />
                </Layout.Content>
              </Layout>
            </div>
            <BrandingFooter />
          </div>
        </div>
      </Layout>
    </div>
  );
};

export default withAuth(Reward);
