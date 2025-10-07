import { Button, Modal } from "antd";
import React, { useEffect, useState } from "react";
import {
  ArrowDownNewIcon,
  ArrowUpNewIcon,
  DownArrowIcons,
  DownloadInvoiceIcon,
  PayInrdIcons,
  PlusIcons,
  RewardCoinImg,
  WalletCoinIcon,
  WalletImage,
  WalletImageWithCoin,
} from "../../../../../utility/iconsLibrary";
import moment from "moment";

const ViewTrasactionmodal = ({
  isModalVisible,
  hideModal,
  payment,
  coins,
  purchaseHistory,
  competition,
}) => {
  const [history, setHistory] = useState([]);
  useEffect(() => {
    if (!!purchaseHistory?.length) {
      setHistory(
        purchaseHistory.map((item) => ({
          ...item,
          showDetail: false,
        }))
      );
    }
  }, [purchaseHistory]);

  const detailHandler = (data, index) => {
    setHistory((prev) =>
      prev?.map((item, idx) =>
        index === idx ? { ...data, showDetail: !data?.showDetail } : item
      )
    );
  };

  const formatCurrency = (amount) => {
    // Use 'en-IN' as the locale for Indian formatting
    return `₹ ${amount.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    })}`;
  };

  return (
    <div>
      <Modal
        className="viewTrasactionsModal"
        closable={true}
        visible={isModalVisible}
        onOk={hideModal}
        onCancel={hideModal}
        footer={null}
        style={{ borderRadius: "20px" }}
        // afterClose={() => setValue("")}
      >
        <strong className="viewTrasactionsModalTitle">View Transactions</strong>
        <div className="asideWalletBox">
          <div className="asideWalletBoxLeft">
            <div className="iconWallet">
              <WalletCoinIcon />
            </div>
            <div className="priceValues">
              <strong className="points">
                {competition?.slamCoins?.coins}
              </strong>
              <span className="price">
                {formatCurrency(
                  history?.reduce((ac, item) => ac + item?.totalAmount, 0)
                )}
              </span>
            </div>
          </div>
          <span className="textWallet">Wallet</span>
        </div>
        <div className="pointsItemBoxesList">
          {history?.map((item, idx) => (
            <div className="pointsItemBox" key={idx}>
              <div className="pointsItemBoxLeft">
                <span className="date">
                  {moment(item?.createdAt)?.format("D MMM, YYYY")}
                </span>
                <div className="earnedPoints">
                  <PlusIcons />
                  <div className="price">
                    {/* ₹ {formatCurrency(item?.totalAmount)} */}
                    {formatCurrency(item?.totalAmount)}
                  </div>
                  <div
                    className="moreArrow"
                    onClick={() => detailHandler(item, idx)}
                  >
                    {!item?.showDetail ? (
                      <ArrowDownNewIcon />
                    ) : (
                      <ArrowUpNewIcon />
                    )}
                  </div>
                </div>
              </div>
              <div className="pointsItemBoxRight">
                <div className="iconImage">
                  <RewardCoinImg />
                </div>
                <strong className="pointsCount">{item?.coins}</strong>
              </div>
              {item?.showDetail && (
                <ul className="amountCionsList">
                  <li>
                    <strong className="title bold">Base Fee</strong>
                    <span className="amount">₹ {item?.fee}</span>
                  </li>
                  <li>
                    <strong className="title bold">CGST</strong>
                    <span className="amount">
                      ₹ {(item?.fee * item?.cgst) / 100}
                    </span>
                  </li>
                  <li>
                    <strong className="title bold">IGST</strong>
                    <span className="amount">
                      ₹ {(item?.fee * item?.igst) / 100}
                    </span>
                  </li>
                </ul>
              )}
            </div>
          ))}

          {/* <div className="pointsItemBox">
            <div className="pointsItemBoxLeft">
              <span className="date">13 sep, 2023</span>
              <div className="earnedPoints">
                <PlusIcons />
                <div className="price">₹ 5,900.00</div>
                <DownArrowIcons />
              </div>
            </div>
            <div className="pointsItemBoxRight">
              <div className="iconImage">
                <RewardCoinImg />
              </div>
              <strong className="pointsCount">500</strong>
            </div>
          </div> */}
        </div>
        <div className="viewTrasactionsModalButtons">
          <Button type="secondary">
            <DownloadInvoiceIcon />
            Invoice
          </Button>
          <Button type="secondary">
            <DownloadInvoiceIcon />
            Transaction History
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default ViewTrasactionmodal;
