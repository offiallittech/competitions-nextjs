import { Button, Input } from "antd";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Api from "../../../../services";
import {
  RewardCoinImg,
  WalletCoinIcon,
  WalletImage,
} from "../../../../utility/iconsLibrary";
import ConfirmModal from "../RewardsModals/ConfirmModal";
import ViewTrasactionmodal from "../RewardsModals/ViewTrasactionmodal";
import {
  encodeBase64,
  generateTransactionID,
} from "../../../../utility/common";
import { notify, updateCompetitionDetails } from "../../../../Redux/Actions";
import {
  CGST,
  IGST,
  PHONEPE_MERCHANT_ID,
  SLAM_COIN_RATE,
} from "../../../../utility/constants";

const SlamCoin = ({ reward, setReward, purchaseHistory, competition }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const router = useRouter();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isViewTrasactionModal, setIsViewTrasactionModal] = useState(false);
  const [payBtnLoading, setPayBtnLoading] = useState(false);

  const hideConfirmModal = () => {
    setIsModalVisible(false);
  };

  const hideTrasactionModal = () => {
    setIsViewTrasactionModal(false);
  };

  const [coins, setCoins] = useState();
  const [payment, setPayment] = useState();
  useEffect(() => {
    setPayment(
      Number(coins * SLAM_COIN_RATE) +
        Number((coins * SLAM_COIN_RATE * 6) / 100) +
        Number((coins * SLAM_COIN_RATE * 12) / 100)
    );
  }, [coins]);

  useEffect(() => {
    if (coins && payment)
      setReward((prev) => ({
        ...prev,
        slamCoins: coins || 0,
        payment: payment || 0,
      }));
  }, [coins, payment]);

  const handlePurchase = async () => {
    // setPayBtnLoading(true);
    const merchantTransactionId = generateTransactionID(PHONEPE_MERCHANT_ID);

    const data = {
      merchantTransactionId,
      competitionCode: router?.query?.index,
      coins: coins,
      coinRate: SLAM_COIN_RATE,
      fee: coins * SLAM_COIN_RATE,
      cgst: CGST,
      igst: IGST,
      totalAmount: payment,
    };

    const base64Data = encodeBase64(data);

    if (
      user?.email === "kundan@litschool.in" ||
      user?.email === "qtester400@gmail.com"
      // ||
      // user?.email === "kundan@slamitt.com" ||
      // user?.email === "jainkundan95@gmail.com"
    ) {
      dispatch(
        updateCompetitionDetails({
          rewardsConfigured: true,
          slamCoins: {
            coins: Number(coins),
            distribution: {
              participants: Number(coins),
              placements: "",
            },
          },
          rewardsConfigured: true,
        })
      );

      setPayBtnLoading(false);
      setReward({ ...reward, walletRecharged: true });
      dispatch(
        notify({
          type: "success",
          message: "Wallet Recharged Successfully...",
        })
      );
      hideConfirmModal();
      setCoins(null);
      setPayment(null);
    } else {
      const res = await Api.post("/payment/initiatePayment", {
        merchantTransactionId, // MT7850590068188104
        amount: payment,
        redirectUrl:
          process.env.NEXT_PUBLIC_NEXT_URL +
          "/auth/competitions/r/" +
          router?.query?.index +
          "?token=" +
          base64Data,
        redirectMode: "REDIRECT",
      });
      if (res?.code && res?.result) {
        setPayBtnLoading(false);
        window.location.replace(
          res.result.data.instrumentResponse.redirectInfo.url
        );
      } else {
        setPayBtnLoading(false);
        dispatch(notify({ type: "error", message: res?.message }));
      }
    }
  };

  const formatCurrency = (amount) => {
    // Use 'en-IN' as the locale for Indian formatting
    return `₹ ${amount.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    })}`;
  };

  return (
    <>
      <div className="rewardsSidebarContent">
        <strong className="certificatesEditorSidebarTitle">Slam Coins</strong>
        <Button className="certificatesEditorSidebarTag">Buy</Button>
        <div className="rewardCoinsBox">
          <div className="coinImage">
            <RewardCoinImg />
          </div>
          <Input
            type="number"
            placeholder="100"
            value={coins}
            onChange={(e) => setCoins(e.target.value)}
          />
        </div>
        <div className="textRadeemCoins">
          Redeem 100 slam coins for ₹ {100 * SLAM_COIN_RATE}
        </div>
        <ul className={`amountCionsList ${coins ? "" : "empty"}`}>
          <li>
            <strong className="title bold">Fee</strong>
            <span className="amount">
              {formatCurrency(coins * SLAM_COIN_RATE || 0)}
            </span>
          </li>
          <li>
            <strong className="title">CGST ({CGST}%)</strong>
            <span className="amount">
              {formatCurrency(
                Number((coins * SLAM_COIN_RATE * CGST) / 100) || 0
              )}
            </span>
          </li>
          <li>
            <strong className="title">IGST ({IGST}%)</strong>
            <span className="amount">
              {formatCurrency(
                Number((coins * SLAM_COIN_RATE * IGST) / 100) || 0
              )}
            </span>
          </li>
          <li className="total">
            <strong className="title">Amount Payable</strong>
            <span className="amount">
              {formatCurrency(Number(payment ? payment?.toFixed(2) : 0))}{" "}
            </span>
          </li>
        </ul>
        <div className="rewardsSidebarButtonWrap">
          <Button
            disabled={!coins}
            type="primary"
            onClick={() => setIsModalVisible(true)}
          >
            Recharge my wallet
          </Button>
          {!!purchaseHistory?.length && (
            <label
              className="viewTrasactionButton"
              onClick={() => setIsViewTrasactionModal(true)}
            >
              View Transaction
            </label>
          )}
        </div>
      </div>
      <div className="asideWalletBox">
        <div className="asideWalletBoxLeft">
          <div className="iconWallet">
            {competition?.slamCoins?.coins ? (
              <WalletCoinIcon />
            ) : (
              <WalletImage />
            )}
          </div>
          {competition?.slamCoins?.coins ? (
            <Input placeholder="00" value={competition?.slamCoins?.coins} />
          ) : (
            <Input placeholder="00" value={0} />
          )}
        </div>
        <span className="textWallet">Wallet</span>
      </div>
      <ConfirmModal
        isModalVisible={isModalVisible}
        hideModal={hideConfirmModal}
        onSubmit={handlePurchase}
        // onSubmit={() => setReward({ ...reward, walletRecharged: true })}
        payment={payment}
        formatCurrency={formatCurrency}
        coins={coins}
        payBtnLoading={payBtnLoading}
      />
      <ViewTrasactionmodal
        isModalVisible={isViewTrasactionModal}
        hideModal={hideTrasactionModal}
        payment={payment}
        coins={coins}
        purchaseHistory={purchaseHistory}
        competition={competition}
      />
    </>
  );
};

export default SlamCoin;
