import { useState } from "react";
import {
  FirstPlace,
  PlusIcon,
  SecondPlace,
  SpecialMention,
  ThirdPlace,
} from "../../../../utility/iconsLibrary";
import AppSelect from "../../../AppSelect";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setRewardMedals,
  setRewardPlaces,
  setRewardPrizes,
  setRewardTrophies,
} from "../../../../Redux/Actions";
import { Dropdown } from "antd";
import AppDropDown from "../../../AppDropdown";

const SlamittPrizes = ({ setReward, placementData }) => {
  const dispatch = useDispatch();
  const rewardData = useSelector((state) => state?.reward);
  const rewardPrizes = useSelector((state) => state?.reward?.prizes);
  const places = useSelector((state) => state?.reward?.places);
  const uniqueBits = {};
  const options =
    rewardPrizes &&
    rewardPrizes?.[0]?.label &&
    rewardPrizes?.[0]?.image &&
    rewardPrizes
      ?.map((item) => ({
        assignedTo: item?.assignedTo,
        label: item?.label,
        value: item?.label,
        image:
          item?.image?.type == "EMOJI" ? item?.image?.emoji : item?.image?.url,
      }))
      ?.filter((item) => item?.label)
      .filter((obj) => {
        const labelBit = obj.label;

        // Check if the bit value has been encountered before
        if (!uniqueBits[labelBit]) {
          // If not encountered, mark it as encountered and keep the object
          uniqueBits[labelBit] = true;
          return true;
        }

        // If the bit value has been encountered before, skip the object
        return false;
      });

  // const [options, setOptions] = useState([]);

  const [mentionPlaces, setMentionPlaces] = useState([]);

  const [first, setFirst] = useState([{ label: "", value: "", image: "" }]);
  const [second, setSecond] = useState([{ label: "", value: "", image: "" }]);
  const [third, setThird] = useState([{ label: "", value: "", image: "" }]);

  useEffect(() => {
    places?.forEach((item) => {
      if (item?.label === "1st Place")
        !item?.prizes?.filter((item) => item?.label)?.length
          ? setFirst([{ label: "", value: "", image: "" }])
          : setFirst(item?.prizes?.filter((item) => item?.label));
      if (item?.label === "2nd Place")
        !item?.prizes?.filter((item) => item?.label)?.length
          ? setSecond([{ label: "", value: "", image: "" }])
          : setSecond(item?.prizes?.filter((item) => item?.label));
      if (item?.label === "3rd Place")
        !item?.prizes?.filter((item) => item?.label)?.length
          ? setThird([{ label: "", value: "", image: "" }])
          : setThird(item?.prizes?.filter((item) => item?.label));
    });

    const mentions = places?.filter((item) => item?.type !== "placement");
    setMentionPlaces(
      mentions?.map((item) => ({
        ...item,
        prizes: !item?.prizes?.filter((item) => item?.label)?.length
          ? [{ label: "", value: "" }]
          : item?.prizes?.filter((item) => item?.label),
      }))
    );
  }, [places]);

  // const checkPresence = (item) => {
  //   const labels = rewardPrizes
  //     ?.map((item) => ({
  //       assignedTo: item?.assignedTo,
  //       label: item?.label,
  //       value: item?.label,
  //       image:
  //         item?.image?.type == "EMOJI" ? item?.image?.emoji : item?.image?.url,
  //     }))
  //     ?.filter((item) => item?.label)
  //     ?.map(({ label, assignedTo }) => ({
  //       label,
  //       assignedTo,
  //     }));

  //   const isExist = labels?.filter(
  //     (l) => l?.label === item?.label && l?.assignedTo === item?.assignedTo
  //   );
  //   if (!!isExist?.length) return true;
  //   else return false;
  // };

  const handleoptions = (options, selected) => {
    return options?.filter(
      (item1) => !selected?.some((item2) => item1?.label === item2?.label)
    );
  };

  const getUniqueRewards = (rewards) => {
    const uniqueBits = {};
    const uniqueRewards = rewards?.filter((obj) => {
      const labelBit = obj.label;

      // Check if the bit value has been encountered before
      if (!uniqueBits[labelBit]) {
        // If not encountered, mark it as encountered and keep the object
        uniqueBits[labelBit] = true;
        return true;
      }

      // If the bit value has been encountered before, skip the object
      return false;
    });
    return uniqueRewards?.map((item) => ({ ...item, assignedTo: "" }));
  };

  return (
    <div className="competitionStandingsBlock">
      <div className="competitionStandingsHolder">
        <div className="competitionStandingsStatsItem">
          <div className="competitionStandingsStatsItemHeader">
            <div className="competitionStandingsStatsItemImage first">
              <FirstPlace />
            </div>
            <div className="competitionStandingsStatsItemTextbox">
              <strong className="title">1st Place</strong>
              <span className="textNote">
                Placing Team codes will show up on the leaderboard
              </span>
            </div>
          </div>
          {options && !!options.length && (
            <div className="competitionStandingsStatsItemForm">
              {first?.map((item, idx) => (
                <div className="formColumn" key={idx}>
                  <AppSelect
                    allowClear={true}
                    dropdownRender={(menu) => {
                      return (
                        <div className="competitionPlacesDropdown">
                          <div className="competitionPlacesTagline">
                            You may assign the same prize for multiple
                            placements
                          </div>
                          {menu}
                        </div>
                      );
                    }}
                    placeholder={"Assign a prize"}
                    option={handleoptions(options, first)}
                    // option={options?.filter(
                    //   (opt) => opt?.label !== item?.label
                    // )}
                    bordered={false}
                    onChange={(e) => {
                      // remove assigned reward from Left side Prizes
                      if (!e) {
                        const newRewards =
                          rewardPrizes?.filter(
                            (rwd) => rwd?.label === item?.label
                          ).length > 1
                            ? rewardPrizes?.filter(
                                (rwd) =>
                                  !(
                                    rwd?.label === item?.label &&
                                    rwd?.assignedTo === "1st Place"
                                  )
                              )
                            : rewardPrizes?.map((rwd) =>
                                rwd?.label === item?.label &&
                                rwd?.assignedTo === "1st Place"
                                  ? { ...rwd, assignedTo: null }
                                  : rwd
                              );
                        dispatch(setRewardPrizes(newRewards));
                      }

                      // remove assigned reward from right side Places
                      const prize = options?.find((item) => item?.label == e);

                      const newPrize = first?.map((data, index) =>
                        index === idx
                          ? prize
                            ? { ...prize, assignedTo: "1st Place" }
                            : { label: "", value: "", image: "" }
                          : data
                      );
                      setFirst(newPrize);

                      const newPlaces = places?.map((plc) =>
                        plc?.label == "1st Place"
                          ? {
                              ...plc,
                              prizes: newPrize,
                            }
                          : plc
                      );
                      dispatch(setRewardPlaces(newPlaces));

                      if (e) {
                        let newPrizes = [];
                        getUniqueRewards(rewardPrizes)?.forEach((item) => {
                          newPlaces?.forEach((plc) => {
                            if (
                              plc?.prizes?.find((d) => d?.label === item?.label)
                            ) {
                              if (
                                !item?.assignedTo ||
                                item?.assignedTo !== plc?.label
                              )
                                newPrizes.push({
                                  ...item,
                                  assignedTo: plc?.label,
                                });
                            }
                          });
                        });
                        const prizeDummy = newPrizes.map((item) => item?.label);
                        const objectsNotInArrayPrize =
                          rewardData?.prizes.filter(
                            (item) => !prizeDummy.includes(item.label)
                          );
                        newPrizes = [
                          ...(newPrizes || []),
                          ...(objectsNotInArrayPrize || []),
                        ];
                        dispatch(setRewardPrizes(newPrizes));
                      }
                    }}
                    value={options?.find((f) => f?.label == item?.label)}
                  />
                </div>
              ))}
              {!first?.filter((item) => item?.label === "")?.length &&
                !!handleoptions(options, first)?.length && (
                  <div className="formColumn">
                    <div
                      className="buttonAssign"
                      onClick={() =>
                        setFirst([...first, ...[{ label: "", value: "" }]])
                      }
                    >
                      + Assign Another
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>

        {places?.length >= 2 && !places?.[1]?.isLocked && (
          <div className="competitionStandingsStatsItem">
            <div className="competitionStandingsStatsItemHeader">
              <div className="competitionStandingsStatsItemImage second">
                <SecondPlace />
              </div>
              <div className="competitionStandingsStatsItemTextbox">
                <strong className="title">2nd Place</strong>
                <span className="textNote">
                  Placing Team codes will show up on the leaderboard
                </span>
              </div>
            </div>
            {options && !!options.length && (
              <div className="competitionStandingsStatsItemForm">
                {second?.map((item, idx) => (
                  <div className="formColumn" key={idx}>
                    <AppSelect
                      allowClear={true}
                      dropdownRender={(menu) => {
                        return (
                          <div className="competitionPlacesDropdown">
                            <div className="competitionPlacesTagline">
                              You may assign the same prize for multiple
                              placements
                            </div>
                            {menu}
                          </div>
                        );
                      }}
                      option={handleoptions(options, second)}
                      placeholder={"Assign a prize"}
                      bordered={false}
                      onChange={(e) => {
                        // remove assigned reward from Left side Prizes
                        if (!e) {
                          const newRewards =
                            rewardPrizes?.filter(
                              (rwd) => rwd?.label === item?.label
                            ).length > 1
                              ? rewardPrizes?.filter(
                                  (rwd) =>
                                    !(
                                      rwd?.label === item?.label &&
                                      rwd?.assignedTo === "2nd Place"
                                    )
                                )
                              : rewardPrizes?.map((rwd) =>
                                  rwd?.label === item?.label &&
                                  rwd?.assignedTo === "2nd Place"
                                    ? { ...rwd, assignedTo: null }
                                    : rwd
                                );
                          dispatch(setRewardPrizes(newRewards));
                        }
                        const prize = options?.find((item) => item?.label == e);
                        const newPrize = second?.map((data, index) =>
                          index == idx
                            ? prize
                              ? { ...prize, assignedTo: "2nd Place" }
                              : { label: "", value: "", image: "" }
                            : data
                        );
                        setSecond(newPrize);
                        const newPlaces = places?.map((plc) =>
                          plc?.label == "2nd Place"
                            ? {
                                ...plc,
                                prizes: newPrize,
                              }
                            : plc
                        );
                        dispatch(setRewardPlaces(newPlaces));

                        if (e) {
                          let newPrizes = [];
                          getUniqueRewards(rewardPrizes)?.forEach((item) => {
                            newPlaces?.forEach((plc) => {
                              if (
                                plc?.prizes?.find(
                                  (d) => d?.label === item?.label
                                )
                              ) {
                                if (
                                  !item?.assignedTo ||
                                  item?.assignedTo !== plc?.label
                                )
                                  newPrizes.push({
                                    ...item,
                                    assignedTo: plc?.label,
                                  });
                              }
                            });
                          });
                          const prizeDummy = newPrizes.map(
                            (item) => item?.label
                          );
                          const objectsNotInArrayPrize =
                            rewardData?.prizes.filter(
                              (item) => !prizeDummy.includes(item.label)
                            );
                          newPrizes = [
                            ...(newPrizes || []),
                            ...(objectsNotInArrayPrize || []),
                          ];
                          dispatch(setRewardPrizes(newPrizes));
                        }
                      }}
                      value={options?.find((f) => f.value == item.value)}
                    />
                  </div>
                ))}
                {/* <div>
                <AppSelect
                  option={options}
                  bordered={false}
                  onChange={(e) => setSelected({ ...selected, second: e })}
                  value={selected.second}
                />
              </div> */}
                {!second?.filter((item) => item?.label === "")?.length &&
                  !!handleoptions(options, second)?.length && (
                    <div className="formColumn">
                      <div
                        className="buttonAssign"
                        onClick={() =>
                          setSecond([...second, ...[{ label: "", value: "" }]])
                        }
                      >
                        + Assign Another
                      </div>
                    </div>
                  )}
              </div>
            )}
          </div>
        )}
        {places?.length >= 3 && !places?.[2]?.isLocked && (
          <div className="competitionStandingsStatsItem">
            <div className="competitionStandingsStatsItemHeader">
              <div className="competitionStandingsStatsItemImage third">
                <ThirdPlace />
              </div>
              <div className="competitionStandingsStatsItemTextbox">
                <strong className="title">3rd Place</strong>
                <span className="textNote">
                  Placing Team codes will show up on the leaderboard
                </span>
              </div>
            </div>
            {options && !!options.length && (
              <div className="competitionStandingsStatsItemForm">
                {third?.map((item, idx) => (
                  <div className="formColumn" key={idx}>
                    <AppSelect
                      allowClear={true}
                      dropdownRender={(menu) => {
                        return (
                          <div className="competitionPlacesDropdown">
                            <div className="competitionPlacesTagline">
                              You may assign the same prize for multiple
                              placements
                            </div>
                            {menu}
                          </div>
                        );
                      }}
                      placeholder={"Assign a prize"}
                      option={handleoptions(options, third)}
                      bordered={false}
                      onChange={(e) => {
                        // remove assigned reward from Left side Prizes
                        if (!e) {
                          const newRewards =
                            rewardPrizes?.filter(
                              (rwd) => rwd?.label === item?.label
                            ).length > 1
                              ? rewardPrizes?.filter(
                                  (rwd) =>
                                    !(
                                      rwd?.label === item?.label &&
                                      rwd?.assignedTo === "3rd Place"
                                    )
                                )
                              : rewardPrizes?.map((rwd) =>
                                  rwd?.label === item?.label &&
                                  rwd?.assignedTo === "3rd Place"
                                    ? { ...rwd, assignedTo: null }
                                    : rwd
                                );
                          dispatch(setRewardPrizes(newRewards));
                        }

                        const prize = options?.find((item) => item?.label == e);
                        const newPrize = third?.map((data, index) =>
                          index == idx
                            ? prize
                              ? { ...prize, assignedTo: "3rd Place" }
                              : { label: "", value: "", image: "" }
                            : data
                        );
                        setThird(newPrize);
                        const newPlaces = places?.map((plc) =>
                          plc?.label == "3rd Place"
                            ? {
                                ...plc,
                                prizes: newPrize,
                              }
                            : plc
                        );
                        dispatch(setRewardPlaces(newPlaces));

                        if (e) {
                          let newPrizes = [];
                          getUniqueRewards(rewardPrizes)?.forEach((item) => {
                            newPlaces?.forEach((plc) => {
                              if (
                                plc?.prizes?.find(
                                  (d) => d?.label === item?.label
                                )
                              ) {
                                if (
                                  !item?.assignedTo ||
                                  item?.assignedTo !== plc?.label
                                )
                                  newPrizes.push({
                                    ...item,
                                    assignedTo: plc?.label,
                                  });
                              }
                            });
                          });
                          const prizeDummy = newPrizes.map(
                            (item) => item?.label
                          );
                          const objectsNotInArrayPrize =
                            rewardData?.prizes.filter(
                              (item) => !prizeDummy.includes(item.label)
                            );
                          newPrizes = [
                            ...(newPrizes || []),
                            ...(objectsNotInArrayPrize || []),
                          ];
                          dispatch(setRewardPrizes(newPrizes));
                        }
                      }}
                      value={options?.find((f) => f.value == item.value)}
                    />
                  </div>
                ))}
                {!third?.filter((item) => item?.label === "")?.length &&
                  !!handleoptions(options, third)?.length && (
                    <div className="formColumn">
                      <div
                        className="buttonAssign"
                        onClick={() =>
                          setThird([...third, ...[{ label: "", value: "" }]])
                        }
                      >
                        + Assign Another
                      </div>
                    </div>
                  )}
              </div>
            )}
          </div>
        )}
        {!!mentionPlaces?.length &&
          mentionPlaces?.map((data, outerIndex) => (
            <div className="competitionStandingsStatsItem" key={outerIndex}>
              <div className="competitionStandingsStatsItemHeader">
                <div className="competitionStandingsStatsItemImage">
                  <SpecialMention />
                </div>
                <div className="competitionStandingsStatsItemTextbox">
                  <strong className="title">
                    {data?.label
                      ? data?.label
                      : `Special Mention ${outerIndex + 1}`}
                  </strong>
                  <span className="textNote">
                    Placing Team codes will show up on the leaderboard
                  </span>
                </div>
              </div>
              {options && !!options.length && (
                <div className="competitionStandingsStatsItemForm">
                  {data.prizes?.map((item, idx) => (
                    <div className="formColumn" key={idx}>
                      <AppSelect
                        allowClear={true}
                        dropdownRender={(menu) => {
                          return (
                            <div className="competitionPlacesDropdown">
                              <div className="competitionPlacesTagline">
                                You may assign the same prize for multiple
                                placements
                              </div>
                              {menu}
                            </div>
                          );
                        }}
                        placeholder={"Assign a prize"}
                        option={handleoptions(options, data?.prizes)}
                        bordered={false}
                        onChange={(e) => {
                          // remove assigned reward from Left side Prizes
                          if (!e) {
                            const newRewards =
                              rewardPrizes?.filter(
                                (rwd) => rwd?.label === item?.label
                              ).length > 1
                                ? rewardPrizes?.filter(
                                    (rwd) =>
                                      !(
                                        rwd?.label === item?.label &&
                                        rwd?.assignedTo === data?.label
                                      )
                                  )
                                : rewardPrizes?.map((rwd) =>
                                    rwd?.label === item?.label &&
                                    rwd?.assignedTo === data?.label
                                      ? { ...rwd, assignedTo: null }
                                      : rwd
                                  );
                            dispatch(setRewardPrizes(newRewards));
                          }

                          const prize = options?.find(
                            (item) => item?.label == e
                          );
                          const newPrizes = data?.prizes?.map((inner, index) =>
                            index === idx
                              ? prize
                                ? { ...prize, assignedTo: data?.label }
                                : { label: "", value: "", image: "" }
                              : inner
                          );

                          const newMentionPrizes = mentionPlaces?.map(
                            (innerData, i) =>
                              outerIndex === i
                                ? { ...innerData, prizes: newPrizes }
                                : innerData
                          );

                          setMentionPlaces(newMentionPrizes);

                          dispatch(
                            setRewardPlaces([
                              ...(places?.filter(
                                (plc) => plc?.type == "placement"
                              ) || []),
                              ...(newMentionPrizes || []),
                            ])
                          );

                          if (e) {
                            let newPrizes = [];
                            getUniqueRewards(rewardPrizes)?.forEach((item) => {
                              [
                                ...(places?.filter(
                                  (plc) => plc?.type == "placement"
                                ) || []),
                                ...(newMentionPrizes || []),
                              ]?.forEach((plc) => {
                                if (
                                  plc?.prizes?.find(
                                    (d) => d?.label === item?.label
                                  )
                                ) {
                                  if (
                                    !item?.assignedTo ||
                                    item?.assignedTo !== plc?.label
                                  )
                                    newPrizes.push({
                                      ...item,
                                      assignedTo: plc?.label,
                                    });
                                }
                              });
                            });
                            const prizeDummy = newPrizes.map(
                              (item) => item?.label
                            );
                            const objectsNotInArrayPrize =
                              rewardData?.prizes.filter(
                                (item) => !prizeDummy.includes(item.label)
                              );
                            newPrizes = [
                              ...(newPrizes || []),
                              ...(objectsNotInArrayPrize || []),
                            ];
                            dispatch(setRewardPrizes(newPrizes));
                          }
                        }}
                        value={options?.find((f) => f.value == item.value)}
                      />
                    </div>
                  ))}
                  {!data?.prizes?.filter((item) => item?.label === "")
                    ?.length &&
                    !!handleoptions(options, data?.prizes)?.length && (
                      <div className="formColumn">
                        <div
                          className="buttonAssign"
                          onClick={() =>
                            setMentionPlaces((prev) =>
                              prev?.map((item, i) =>
                                outerIndex == i
                                  ? {
                                      ...item,
                                      prizes: [
                                        ...item?.prizes,
                                        ...[{ label: "", value: "" }],
                                      ],
                                    }
                                  : item
                              )
                            )
                          }
                        >
                          + Assign Another
                        </div>
                      </div>
                    )}
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
};

export default SlamittPrizes;
