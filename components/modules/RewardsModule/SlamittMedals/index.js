import { useState } from "react";
import {
  FirstPlace,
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
  setRewardTrophies,
} from "../../../../Redux/Actions";

const SlamittMedals = ({ reward, setReward, placementData }) => {
  const dispatch = useDispatch();
  const rewardTrophies = useSelector((state) => state?.reward?.trophies);
  const rewardMedals = useSelector((state) => state?.reward?.medals);
  const places = useSelector((state) => state?.reward?.places);

  const uniqueBits = {};
  const options =
    ((rewardTrophies &&
      rewardTrophies?.[0]?.label &&
      rewardTrophies?.[0]?.image) ||
      (rewardMedals && rewardMedals?.[0]?.label && rewardMedals?.[0]?.image)) &&
    [...(rewardTrophies || []), ...(rewardMedals || [])]
      .map((item) => ({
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

  const [firstTrophy, setFirstTrophy] = useState([
    { label: "", value: "", image: "" },
  ]);
  const [secondTrophy, setSecondTrophy] = useState([
    { label: "", value: "", image: "" },
  ]);
  const [thirdTrophy, setThirdTrophy] = useState([
    { label: "", value: "", image: "" },
  ]);
  // const [specialMentionTrophy, setSpecialMentionTrophy] = useState([
  //   { label: "", value: "" },
  // ]);

  const [mentionPlaces, setMentionPlaces] = useState([]);

  useEffect(() => {
    places?.forEach((item) => {
      if (item?.label === "1st Place")
        !item?.trophiesAndMedals?.filter((item) => item?.label)?.length
          ? setFirstTrophy([{ label: "", value: "", image: "" }])
          : setFirstTrophy(
              item?.trophiesAndMedals?.filter((item) => item?.label)
            );
      if (item?.label === "2nd Place")
        !item?.trophiesAndMedals?.filter((item) => item?.label)?.length
          ? setSecondTrophy([{ label: "", value: "", image: "" }])
          : setSecondTrophy(
              item?.trophiesAndMedals?.filter((item) => item?.label)
            );
      if (item?.label === "3rd Place")
        !item?.trophiesAndMedals?.filter((item) => item?.label)?.length
          ? setThirdTrophy([{ label: "", value: "", image: "" }])
          : setThirdTrophy(
              item?.trophiesAndMedals?.filter((item) => item?.label)
            );
    });
    const mentions = places?.filter((item) => item?.type !== "placement");
    setMentionPlaces(
      mentions?.map((item) => ({
        ...item,
        trophiesAndMedals: !item?.trophiesAndMedals?.filter(
          (item) => item?.label
        )?.length
          ? [{ label: "", value: "" }]
          : item?.trophiesAndMedals?.filter((item) => item?.label),
      }))
    );
  }, [places]);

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
              {firstTrophy?.map((item, idx) => (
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
                    option={handleoptions(options, firstTrophy)}
                    bordered={false}
                    onChange={(e) => {
                      // remove assigned reward from Left side Prizes
                      if (!e) {
                        const newRewardMedals =
                          rewardMedals?.filter(
                            (rwd) => rwd?.label === item?.label
                          ).length > 1
                            ? rewardMedals?.filter(
                                (rwd) =>
                                  !(
                                    rwd?.label === item?.label &&
                                    rwd?.assignedTo === "1st Place"
                                  )
                              )
                            : rewardMedals?.map((rwd) =>
                                rwd?.label === item?.label &&
                                rwd?.assignedTo === "1st Place"
                                  ? { ...rwd, assignedTo: null }
                                  : rwd
                              );
                        dispatch(setRewardMedals(newRewardMedals));

                        const newRewardTrophies =
                          rewardTrophies?.filter(
                            (rwd) => rwd?.label === item?.label
                          ).length > 1
                            ? rewardTrophies?.filter(
                                (rwd) =>
                                  !(
                                    rwd?.label === item?.label &&
                                    rwd?.assignedTo === "1st Place"
                                  )
                              )
                            : rewardTrophies?.map((rwd) =>
                                rwd?.label === item?.label &&
                                rwd?.assignedTo === "1st Place"
                                  ? { ...rwd, assignedTo: null }
                                  : rwd
                              );
                        dispatch(setRewardTrophies(newRewardTrophies));
                      }
                      const prize = options?.find((item) => item?.label == e);
                      const newTrophiesAndMedals = firstTrophy?.map(
                        (data, index) =>
                          index == idx
                            ? prize
                              ? { ...prize, assignedTo: "1st Place" }
                              : { label: "", value: "", image: "" }
                            : data
                      );
                      setFirstTrophy(newTrophiesAndMedals);
                      const newPlaces = places?.map((plc) =>
                        plc?.label == "1st Place"
                          ? {
                              ...plc,
                              trophiesAndMedals: newTrophiesAndMedals,
                            }
                          : plc
                      );
                      dispatch(setRewardPlaces(newPlaces));

                      if (e) {
                        let newTrophies = [];
                        getUniqueRewards(rewardTrophies)?.forEach((item) => {
                          newPlaces?.forEach((plc) => {
                            if (
                              plc?.trophiesAndMedals?.find(
                                (d) => d?.label === item?.label
                              )
                            ) {
                              if (
                                !item?.assignedTo ||
                                item?.assignedTo !== plc?.label
                              )
                                newTrophies.push({
                                  ...item,
                                  assignedTo: plc?.label,
                                });
                            }
                          });
                        });
                        const prizeDummy = newTrophies.map(
                          (item) => item?.label
                        );
                        const objectsNotInArrayPrize = rewardTrophies.filter(
                          (item) => !prizeDummy.includes(item.label)
                        );
                        newTrophies = [
                          ...(newTrophies || []),
                          ...(objectsNotInArrayPrize || []),
                        ];
                        dispatch(setRewardTrophies(newTrophies));
                        let newMedals = [];
                        getUniqueRewards(rewardMedals)?.forEach((item) => {
                          newPlaces?.forEach((plc) => {
                            if (
                              plc?.trophiesAndMedals?.find(
                                (d) => d?.label === item?.label
                              )
                            ) {
                              if (
                                !item?.assignedTo ||
                                item?.assignedTo !== plc?.label
                              )
                                newMedals.push({
                                  ...item,
                                  assignedTo: plc?.label,
                                });
                            }
                          });
                        });
                        const prizeDummyforMedal = newMedals.map(
                          (item) => item?.label
                        );
                        const objectsNotInArrayPrizeforMedal =
                          rewardMedals.filter(
                            (item) => !prizeDummyforMedal.includes(item?.label)
                          );
                        newMedals = [
                          ...(newMedals || []),
                          ...(objectsNotInArrayPrizeforMedal || []),
                        ];
                        dispatch(setRewardMedals(newMedals));
                      }
                    }}
                    value={options?.find((f) => f.value == item.value)}
                  />
                </div>
              ))}
              {!firstTrophy?.filter((item) => item?.label === "")?.length &&
                !!handleoptions(options, firstTrophy)?.length && (
                  <div className="formColumn">
                    <div
                      className="buttonAssign"
                      onClick={() =>
                        setFirstTrophy([
                          ...firstTrophy,
                          ...[{ label: "", value: "" }],
                        ])
                      }
                    >
                      + Assign Another
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>
        {placementData?.length >= 2 && !placementData?.[1]?.isLocked && (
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
                {secondTrophy?.map((item, idx) => (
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
                      option={handleoptions(options, secondTrophy)}
                      bordered={false}
                      onChange={(e) => {
                        if (!e) {
                          const newRewardMedals =
                            rewardMedals?.filter(
                              (rwd) => rwd?.label === item?.label
                            ).length > 1
                              ? rewardMedals?.filter(
                                  (rwd) =>
                                    !(
                                      rwd?.label === item?.label &&
                                      rwd?.assignedTo === "2nd Place"
                                    )
                                )
                              : rewardMedals?.map((rwd) =>
                                  rwd?.label === item?.label &&
                                  rwd?.assignedTo === "2nd Place"
                                    ? { ...rwd, assignedTo: null }
                                    : rwd
                                );
                          dispatch(setRewardMedals(newRewardMedals));

                          const newRewardTrophies =
                            rewardTrophies?.filter(
                              (rwd) => rwd?.label === item?.label
                            ).length > 1
                              ? rewardTrophies?.filter(
                                  (rwd) =>
                                    !(
                                      rwd?.label === item?.label &&
                                      rwd?.assignedTo === "2nd Place"
                                    )
                                )
                              : rewardTrophies?.map((rwd) =>
                                  rwd?.label === item?.label &&
                                  rwd?.assignedTo === "2nd Place"
                                    ? { ...rwd, assignedTo: null }
                                    : rwd
                                );
                          dispatch(setRewardTrophies(newRewardTrophies));
                        }

                        const prize = options?.find((item) => item?.label == e);
                        const newTrophiesAndMedals = secondTrophy?.map(
                          (data, index) =>
                            index == idx
                              ? prize
                                ? { ...prize, assignedTo: "2nd Place" }
                                : { label: "", value: "", image: "" }
                              : data
                        );
                        setSecondTrophy(newTrophiesAndMedals);
                        const newPlaces = places?.map((plc) =>
                          plc?.label == "2nd Place"
                            ? {
                                ...plc,
                                trophiesAndMedals: newTrophiesAndMedals,
                              }
                            : plc
                        );
                        dispatch(setRewardPlaces(newPlaces));

                        if (e) {
                          let newTrophies = [];
                          getUniqueRewards(rewardTrophies)?.forEach((item) => {
                            newPlaces?.forEach((plc) => {
                              if (
                                plc?.trophiesAndMedals?.find(
                                  (d) => d?.label === item?.label
                                )
                              ) {
                                if (
                                  !item?.assignedTo ||
                                  item?.assignedTo !== plc?.label
                                )
                                  newTrophies.push({
                                    ...item,
                                    assignedTo: plc?.label,
                                  });
                              }
                            });
                          });
                          const prizeDummy = newTrophies.map(
                            (item) => item?.label
                          );
                          const objectsNotInArrayPrize = rewardTrophies.filter(
                            (item) => !prizeDummy.includes(item.label)
                          );
                          newTrophies = [
                            ...(newTrophies || []),
                            ...(objectsNotInArrayPrize || []),
                          ];
                          dispatch(setRewardTrophies(newTrophies));
                          let newMedals = [];
                          getUniqueRewards(rewardMedals)?.forEach((item) => {
                            newPlaces?.forEach((plc) => {
                              if (
                                plc?.trophiesAndMedals?.find(
                                  (d) => d?.label === item?.label
                                )
                              ) {
                                if (
                                  !item?.assignedTo ||
                                  item?.assignedTo !== plc?.label
                                )
                                  newMedals.push({
                                    ...item,
                                    assignedTo: plc?.label,
                                  });
                              }
                            });
                          });
                          const prizeDummyforMedal = newMedals.map(
                            (item) => item?.label
                          );
                          const objectsNotInArrayPrizeforMedal =
                            rewardMedals.filter(
                              (item) =>
                                !prizeDummyforMedal.includes(item?.label)
                            );
                          newMedals = [
                            ...(newMedals || []),
                            ...(objectsNotInArrayPrizeforMedal || []),
                          ];
                          dispatch(setRewardMedals(newMedals));
                        }
                      }}
                      value={options?.find((f) => f.value == item.value)}
                    />
                  </div>
                ))}
                {!secondTrophy?.filter((item) => item?.label === "")?.length &&
                  !!handleoptions(options, secondTrophy)?.length && (
                    <div className="formColumn">
                      <div
                        className="buttonAssign"
                        onClick={() =>
                          setSecondTrophy([
                            ...secondTrophy,
                            ...[{ label: "", value: "" }],
                          ])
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
        {placementData?.length >= 3 && !placementData?.[2]?.isLocked && (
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
                {thirdTrophy?.map((item, idx) => (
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
                      option={handleoptions(options, thirdTrophy)}
                      bordered={false}
                      onChange={(e) => {
                        if (!e) {
                          const newRewardMedals =
                            rewardMedals?.filter(
                              (rwd) => rwd?.label === item?.label
                            ).length > 1
                              ? rewardMedals?.filter(
                                  (rwd) =>
                                    !(
                                      rwd?.label === item?.label &&
                                      rwd?.assignedTo === "3rd Place"
                                    )
                                )
                              : rewardMedals?.map((rwd) =>
                                  rwd?.label === item?.label &&
                                  rwd?.assignedTo === "3rd Place"
                                    ? { ...rwd, assignedTo: null }
                                    : rwd
                                );
                          dispatch(setRewardMedals(newRewardMedals));

                          const newRewardTrophies =
                            rewardTrophies?.filter(
                              (rwd) => rwd?.label === item?.label
                            ).length > 1
                              ? rewardTrophies?.filter(
                                  (rwd) =>
                                    !(
                                      rwd?.label === item?.label &&
                                      rwd?.assignedTo === "3rd Place"
                                    )
                                )
                              : rewardTrophies?.map((rwd) =>
                                  rwd?.label === item?.label &&
                                  rwd?.assignedTo === "3rd Place"
                                    ? { ...rwd, assignedTo: null }
                                    : rwd
                                );
                          dispatch(setRewardTrophies(newRewardTrophies));
                        }

                        const prize = options?.find((item) => item?.label == e);
                        const newTrophiesAndMedals = thirdTrophy?.map(
                          (data, index) =>
                            index == idx
                              ? prize
                                ? { ...prize, assignedTo: "3rd Place" }
                                : { label: "", value: "", image: "" }
                              : data
                        );
                        setThirdTrophy(newTrophiesAndMedals);
                        const newPlaces = places?.map((plc) =>
                          plc?.label == "3rd Place"
                            ? {
                                ...plc,
                                trophiesAndMedals: newTrophiesAndMedals,
                              }
                            : plc
                        );
                        dispatch(setRewardPlaces(newPlaces));

                        if (e) {
                          let newTrophies = [];
                          getUniqueRewards(rewardTrophies)?.forEach((item) => {
                            newPlaces?.forEach((plc) => {
                              if (
                                plc?.trophiesAndMedals?.find(
                                  (d) => d?.label === item?.label
                                )
                              ) {
                                if (
                                  !item?.assignedTo ||
                                  item?.assignedTo !== plc?.label
                                )
                                  newTrophies.push({
                                    ...item,
                                    assignedTo: plc?.label,
                                  });
                              }
                            });
                          });
                          const prizeDummy = newTrophies.map(
                            (item) => item?.label
                          );
                          const objectsNotInArrayPrize = rewardTrophies.filter(
                            (item) => !prizeDummy.includes(item.label)
                          );
                          newTrophies = [
                            ...(newTrophies || []),
                            ...(objectsNotInArrayPrize || []),
                          ];
                          dispatch(setRewardTrophies(newTrophies));
                          let newMedals = [];
                          getUniqueRewards(rewardMedals)?.forEach((item) => {
                            newPlaces?.forEach((plc) => {
                              if (
                                plc?.trophiesAndMedals?.find(
                                  (d) => d?.label === item?.label
                                )
                              ) {
                                if (
                                  !item?.assignedTo ||
                                  item?.assignedTo !== plc?.label
                                )
                                  newMedals.push({
                                    ...item,
                                    assignedTo: plc?.label,
                                  });
                              }
                            });
                          });
                          const prizeDummyforMedal = newMedals.map(
                            (item) => item?.label
                          );
                          const objectsNotInArrayPrizeforMedal =
                            rewardMedals.filter(
                              (item) =>
                                !prizeDummyforMedal.includes(item?.label)
                            );
                          newMedals = [
                            ...(newMedals || []),
                            ...(objectsNotInArrayPrizeforMedal || []),
                          ];
                          dispatch(setRewardMedals(newMedals));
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
                  onChange={(e) => setSelected({ ...selected, third: e })}
                  value={selected.third}
                />
              </div> */}
                {!thirdTrophy?.filter((item) => item?.label === "")?.length &&
                  !!handleoptions(options, thirdTrophy)?.length && (
                    <div className="formColumn">
                      <div
                        className="buttonAssign"
                        onClick={() =>
                          setThirdTrophy([
                            ...thirdTrophy,
                            ...[{ label: "", value: "" }],
                          ])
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
                  {data?.trophiesAndMedals?.map((item, idx) => (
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
                        option={handleoptions(options, data?.trophiesAndMedals)}
                        bordered={false}
                        onChange={(e) => {
                          if (!e) {
                            const newRewardMedals =
                              rewardMedals?.filter(
                                (rwd) => rwd?.label === item?.label
                              ).length > 1
                                ? rewardMedals?.filter(
                                    (rwd) =>
                                      !(
                                        rwd?.label === item?.label &&
                                        rwd?.assignedTo === data?.label
                                      )
                                  )
                                : rewardMedals?.map((rwd) =>
                                    rwd?.label === item?.label &&
                                    rwd?.assignedTo === data?.label
                                      ? { ...rwd, assignedTo: null }
                                      : rwd
                                  );
                            dispatch(setRewardMedals(newRewardMedals));

                            const newRewardTrophies =
                              rewardTrophies?.filter(
                                (rwd) => rwd?.label === item?.label
                              ).length > 1
                                ? rewardTrophies?.filter(
                                    (rwd) =>
                                      !(
                                        rwd?.label === item?.label &&
                                        rwd?.assignedTo === data?.label
                                      )
                                  )
                                : rewardTrophies?.map((rwd) =>
                                    rwd?.label === item?.label &&
                                    rwd?.assignedTo === data?.label
                                      ? { ...rwd, assignedTo: null }
                                      : rwd
                                  );
                            dispatch(setRewardTrophies(newRewardTrophies));
                          }
                          const prize = options?.find(
                            (item) => item?.label == e
                          );
                          const newTrophiesAndMedals =
                            data?.trophiesAndMedals?.map((inner, index) =>
                              index === idx
                                ? prize
                                  ? { ...prize, assignedTo: data?.label }
                                  : { label: "", value: "", image: "" }
                                : inner
                            );

                          const newMentionTrophies = mentionPlaces?.map(
                            (innerData, i) =>
                              outerIndex === i
                                ? {
                                    ...innerData,
                                    trophiesAndMedals: newTrophiesAndMedals,
                                  }
                                : innerData
                          );

                          setMentionPlaces(newMentionTrophies);

                          dispatch(
                            setRewardPlaces([
                              ...(places?.filter(
                                (plc) => plc?.type == "placement"
                              ) || []),
                              ...(newMentionTrophies || []),
                            ])
                          );

                          if (e) {
                            let newTrophies = [];
                            getUniqueRewards(rewardTrophies)?.forEach(
                              (item) => {
                                [
                                  ...(places?.filter(
                                    (plc) => plc?.type == "placement"
                                  ) || []),
                                  ...(newMentionTrophies || []),
                                ]?.forEach((plc) => {
                                  if (
                                    plc?.trophiesAndMedals?.find(
                                      (d) => d?.label === item?.label
                                    )
                                  ) {
                                    if (
                                      !item?.assignedTo ||
                                      item?.assignedTo !== plc?.label
                                    )
                                      newTrophies.push({
                                        ...item,
                                        assignedTo: plc?.label,
                                      });
                                  }
                                });
                              }
                            );
                            const prizeDummy = newTrophies.map(
                              (item) => item?.label
                            );
                            const objectsNotInArrayPrize =
                              rewardTrophies.filter(
                                (item) => !prizeDummy.includes(item.label)
                              );
                            newTrophies = [
                              ...(newTrophies || []),
                              ...(objectsNotInArrayPrize || []),
                            ];
                            dispatch(setRewardTrophies(newTrophies));
                            let newMedals = [];
                            getUniqueRewards(rewardMedals)?.forEach((item) => {
                              [
                                ...(places?.filter(
                                  (plc) => plc?.type == "placement"
                                ) || []),
                                ...(newMentionTrophies || []),
                              ]?.forEach((plc) => {
                                if (
                                  plc?.trophiesAndMedals?.find(
                                    (d) => d?.label === item?.label
                                  )
                                ) {
                                  if (
                                    !item?.assignedTo ||
                                    item?.assignedTo !== plc?.label
                                  )
                                    newMedals.push({
                                      ...item,
                                      assignedTo: plc?.label,
                                    });
                                }
                              });
                            });
                            const prizeDummyforMedal = newMedals.map(
                              (item) => item?.label
                            );
                            const objectsNotInArrayPrizeforMedal =
                              rewardMedals.filter(
                                (item) =>
                                  !prizeDummyforMedal.includes(item?.label)
                              );
                            newMedals = [
                              ...(newMedals || []),
                              ...(objectsNotInArrayPrizeforMedal || []),
                            ];
                            dispatch(setRewardMedals(newMedals));
                          }
                        }}
                        value={options?.find((f) => f.value == item.value)}
                      />
                    </div>
                  ))}
                  {!data?.trophiesAndMedals?.filter(
                    (item) => item?.label === ""
                  )?.length &&
                    !!handleoptions(options, data?.trophiesAndMedals)
                      ?.length && (
                      <div className="formColumn">
                        <div
                          className="buttonAssign"
                          onClick={() =>
                            setMentionPlaces((prev) =>
                              prev?.map((item, i) =>
                                outerIndex === i
                                  ? {
                                      ...item,
                                      trophiesAndMedals: [
                                        ...item?.trophiesAndMedals,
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

export default SlamittMedals;
