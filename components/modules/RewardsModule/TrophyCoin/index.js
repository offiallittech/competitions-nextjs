import { Avatar, Input } from "antd";
import React from "react";
import AppCustomPicker from "../../../AppCustomPicker";
import { useState } from "react";
import {
  AddImageButton,
  EditPencilIcon,
} from "../../../../utility/iconsLibrary";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setRewardMedals,
  setRewardPlaces,
  setRewardTrophies,
} from "../../../../Redux/Actions";

const TrophyCoin = ({
  onMedalSelected,
  onTrophySelected,
  reward,
  setReward,
}) => {
  const dispatch = useDispatch();
  const rewardTrophies = useSelector((state) => state?.reward?.trophies);
  const rewardMedals = useSelector((state) => state?.reward?.medals);
  const places = useSelector((state) => state?.reward?.places);
  const [trophies, setTrophies] = useState([{ label: "", editable: false }]);
  const [medals, setMedals] = useState([{ label: "", editable: false }]);
  const [render, setRender] = useState(false);

  useEffect(() => {
    if (!!rewardTrophies?.length) setTrophies(rewardTrophies);
    else setTrophies([{ label: "", editable: false }]);
  }, [rewardTrophies]);
  useEffect(() => {
    if (!!rewardMedals?.length) setMedals(rewardMedals);
    else setMedals([{ label: "", editable: false }]);
  }, [rewardMedals]);

  const deleteTrophy = (idx) => {
    const data = trophies?.find((item, index) => idx == index);
    const filteredTrophies = trophies.filter((item, index) => idx != index);

    const newArray = places?.map((item) => ({
      ...item,
      trophiesAndMedals: data?.assignedTo
        ? item?.trophiesAndMedals?.filter(
            (d) =>
              !(d?.assignedTo == data?.assignedTo && d?.label == data?.label)
          )
        : item?.trophiesAndMedals,
    }));

    dispatch(setRewardPlaces(newArray));
    setTrophies(filteredTrophies);
    dispatch(setRewardTrophies(filteredTrophies));
    // onTrophySelected(filteredPrizes);
  };

  const deleteMedal = (idx) => {
    const data = medals?.find((item, index) => idx == index);
    const filteredMedals = medals.filter((item, index) => idx != index);
    const newArray = places?.map((item) => ({
      ...item,
      trophiesAndMedals: data?.assignedTo
        ? item?.trophiesAndMedals?.filter(
            (d) =>
              !(d?.assignedTo == data?.assignedTo && d?.label == data?.label)
          )
        : item?.trophiesAndMedals,
    }));

    dispatch(setRewardPlaces(newArray));
    setMedals(filteredMedals);
    dispatch(setRewardMedals(filteredMedals));
    // onMedalSelected(filteredMedals);
  };

  return (
    <div className="rewardsSidebarContent">
      <strong className="certificatesEditorSidebarTitle">
        TROPHIES AND MEDALS
      </strong>
      <div className="uploadPrizesListCategories">
        <span className="certificatesEditorSidebarTag">Upload TROPHIES</span>
        <div className="uploadPrizesList">
          {trophies.map((item, index) => (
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
                onImageSelected={(e) => {
                  item.image = {
                    type: e.type,
                    emoji: e.emoji,
                    url: e.url,
                  };
                  setRender(!render);
                  dispatch(setRewardTrophies(trophies));
                  // onTrophySelected(trophies);
                }}
                rewardSection={true}
                rewardImage={item?.image}
                showLink={false}
                showHoverButtons={true}
                onDeletePrize={deleteTrophy}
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

                    dispatch(setRewardTrophies(trophies));
                    // onTrophySelected(trophies);
                  }}
                  onBlur={() => {
                    item.editable = false;
                    setRender(!render);

                    dispatch(setRewardTrophies(trophies));
                    // onTrophySelected(trophies);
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
              if (!trophies?.filter((item) => item?.label === "")?.length)
                setTrophies([...trophies, ...[{ label: "", editable: false }]]);
            }}
          >
            <AddImageButton />
          </div>
        </div>
      </div>
      <div className="uploadPrizesListCategories">
        <span className="certificatesEditorSidebarTag">Upload MEDALS</span>
        <div className="uploadPrizesList">
          {medals.map((item, index) => (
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
                onImageSelected={(e) => {
                  item.image = {
                    type: e.type,
                    emoji: e.emoji,
                    url: e.url,
                  };
                  setRender(!render);

                  dispatch(setRewardMedals(medals));
                  // onMedalSelected(medals);
                }}
                rewardSection={true}
                rewardImage={item?.image}
                showLink={false}
                showHoverButtons={true}
                onDeletePrize={deleteMedal}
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

                    dispatch(setRewardMedals(medals));
                    // onMedalSelected(medals);
                  }}
                  onBlur={() => {
                    item.editable = false;
                    setRender(!render);

                    dispatch(setRewardMedals(medals));
                    // onMedalSelected(medals);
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
              if (!medals?.filter((item) => item?.label === "")?.length)
                setMedals([...medals, ...[{ label: "", editable: false }]]);
            }}
          >
            <AddImageButton />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrophyCoin;
