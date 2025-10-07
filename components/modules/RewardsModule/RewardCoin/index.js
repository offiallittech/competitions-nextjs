import React, { useState } from "react";
import AppCustomPicker from "../../../AppCustomPicker";
import { Avatar, Input } from "antd";
import {
  AddImageButton,
  EditPencilIcon,
} from "../../../../utility/iconsLibrary";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setRewardPlaces, setRewardPrizes } from "../../../../Redux/Actions";

const RewardsCoin = ({ onRewardSelection, setReward, reward }) => {
  const dispatch = useDispatch();
  const rewardPrizes = useSelector((state) => state?.reward?.prizes);
  const places = useSelector((state) => state?.reward?.places);
  const [render, setRender] = useState(false);
  const [prizes, setPrizes] = useState([
    { label: "", image: { type: "", url: "", emoji: "" }, editable: false },
  ]);

  useEffect(() => {
    if (!!rewardPrizes?.length) setPrizes(rewardPrizes);
    else
      setPrizes([
        { label: "", image: { type: "", url: "", emoji: "" }, editable: false },
      ]);
  }, [rewardPrizes]);

  const deletePrize = (idx) => {
    const data = prizes.find((item, index) => idx == index);
    const filteredPrizes = prizes.filter((item, index) => idx != index);

    const newArray = places?.map((item) => ({
      ...item,
      prizes: data?.assignedTo
        ? item?.prizes?.filter(
            (d) =>
              !(d?.assignedTo == data?.assignedTo && d?.label == data?.label)
          )
        : item?.prizes,
    }));
    dispatch(setRewardPlaces(newArray));
    setPrizes(filteredPrizes);
    dispatch(setRewardPrizes(filteredPrizes));
    // setPlacementData(newArray);
    // setReward((prev) => ({ ...prev, places: newArray }));
    // onRewardSelection(filteredPrizes);
  };

  return (
    <div className="rewardsSidebarContent">
      <strong className="certificatesEditorSidebarTitle">Prizes</strong>
      <span className="certificatesEditorSidebarTag">Upload Prize</span>
      <div className="uploadPrizesList">
        {prizes.map((item, index) => (
          <div className="uploadPrizeBox" key={index}>
            {item?.assignedTo ? (
              item?.assignedTo === "1st Place" ? (
                <Avatar
                  className="placementIcon firstPlace"
                  src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1684419254600_image_444_2.png"
                />
              ) : item?.assignedTo === "2nd Place" ? (
                <Avatar
                  className="placementIcon secondPlace"
                  src="https://rethink-competitions.s3.amazonaws.com/1685464874140_medal.png"
                />
              ) : item?.assignedTo === "3rd Place" ? (
                <Avatar
                  className="placementIcon thirdPlace"
                  src="https://rethink-competitions.s3.amazonaws.com/1684418825982_image_445_1.png"
                />
              ) : (
                <Avatar
                  className="placementIcon"
                  src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1684418869052_image_444_1.png"
                />
              )
            ) : null}
            <AppCustomPicker
              className="tabset"
              popOverClass="m-5"
              tabpaneClass="m-5"
              showCashPrize={true}
              onImageSelected={(e) => {
                if (!e.emoji && !e.url) {
                  item.label = e;
                  item.image = {
                    type: "CASH",
                    url: "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1687787350764_Group_238940.png",
                  };
                  setRender(!render);
                } else {
                  item.image = {
                    type: e.type,
                    emoji: e.emoji,
                    url: e.url,
                  };
                  setRender(!render);
                }
                dispatch(setRewardPrizes(prizes));
                // onRewardSelection(prizes);
              }}
              rewardSection={true}
              rewardImage={item?.image}
              showHoverButtons={true}
              onDeletePrize={deletePrize}
              index={index}
              showClearButton={false}
            />
            <div className="uploadPrizeTitle">
              <Input
                type="text"
                disabled={!item.editable}
                placeholder="label"
                value={item.label}
                onChange={(e) => {
                  item.label = e.target.value;
                  setRender(!render);
                }}
                onPressEnter={() => {
                  item.editable = false;
                  setRender(!render);
                  dispatch(setRewardPrizes(prizes));
                  // onRewardSelection(prizes);
                }}
                onBlur={() => {
                  item.editable = false;
                  setRender(!render);
                  dispatch(setRewardPrizes(prizes));
                  // onRewardSelection(prizes);
                }}
              />

              {!item.editable && (
                <div
                  className="buttonEdit"
                  onClick={() => {
                    item.editable = true;
                    setRender(!render);
                  }}
                >
                  <EditPencilIcon />
                </div>
              )}
            </div>
          </div>
        ))}
        <div
          className="addMoreBox"
          onClick={() => {
            if (!prizes?.filter((item) => item?.label === "")?.length)
              setPrizes([...prizes, ...[{ label: "", editable: false }]]);
          }}
        >
          <AddImageButton />
        </div>
      </div>
    </div>
  );
};

export default RewardsCoin;
