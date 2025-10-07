import { Button, Tooltip } from "antd";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { EditPencilIcon, RewardsImage } from "../../../../utility/iconsLibrary";
import { useEffect, useState } from "react";
import Api from "../../../../services";

const Rewards = ({ competition, placements }) => {
  const router = useRouter();

  const [allContainers, setAllContainers] = useState([]);
  const getAllContainersByCompetitionCode = async (competitionCode) => {
    const res = await Api.get(`/container/getContainers/${competitionCode}`);
    if (res) {
      setAllContainers(res?.result?.sort((a, b) => b.points - a.points));
    }
  };

  useEffect(() => {
    if (competition?.competitionCode) {
      getAllContainersByCompetitionCode(competition?.competitionCode);
    }
  }, [competition]);

  const [placed, setPlaced] = useState(0);

  useEffect(() => {
    const totalPlaces = [];
    let prevScore = 0;
    let rank = 1;
    const getContainerRanks = async () => {
      for await (let container of allContainers) {
        if (container.points === prevScore) {
          rank = rank - 1;
        }

        container.rank = rank;
        rank++;
        prevScore = container.points;
      }
      allContainers.forEach((c) => {
        if (c?.rank <= 3 && !!c?.points) {
          if (
            c?.rank == 1 &&
            !placements?.places?.find((p) => p?.label === "1st Place")?.isLocked
          )
            totalPlaces.push(c?.containerCode);
          else if (
            c?.rank == 2 &&
            !placements?.places?.find((p) => p?.label === "2nd Place")?.isLocked
          )
            totalPlaces.push(c?.containerCode);
          else if (
            c?.rank == 3 &&
            !placements?.places?.find((p) => p?.label === "3rd Place")?.isLocked
          )
            totalPlaces.push(c?.containerCode);
        }
      });
      placements?.places?.forEach((p) => {
        if (p?.type !== "placement") {
          p?.containerCodes?.forEach((c) => {
            totalPlaces?.push(c);
          });
        }
      });
      setPlaced(
        totalPlaces.filter((value, index, array) => {
          return array.indexOf(value) === index;
        })?.length
      );
    };

    if (allContainers) {
      getContainerRanks();
    }
  }, [allContainers, placements]);

  return (
    <div className="certificatesSettings competitionRewardsBlock">
      {/* <div className="visibleTabletMobile certificatesMobileHead">
        <div className="certificatesSettingsIcon">
          <RewardsImage />
        </div>
        <span className="visibleTabletMobileText">Competition Rewards</span>
      </div> */}
      <div className="certificatesSettingsHeader">
        <div className="certificatesSettingsHeaderTitle">
          <div className="certificatesSettingsIcon rewardImg">
            <RewardsImage />
          </div>
          <strong className="certificatesSettingsTitle">
            Competition Rewards
          </strong>
        </div>
        {competition?.status !== "CONCLUDED" &&
        !competition?.rewardsConfigured ? (
          <Button
            className="buttonConfigure"
            // onClick={() => setCheckConfihure(true)}
            onClick={() =>
              router.push(
                `/auth/competitions/r/${competition?.competitionCode}`
              )
            }
          >
            Configure
          </Button>
        ) : (
          <></>
        )}
      </div>
      {competition?.rewardsConfigured && (
        <div className="certificatesSettingsContent">
          <div className="competitionRewardsRow">
            <div className="competitionRewardsRowHead">
              <div className="competitionRewardsRowLeft">
                <div className="typeTag">
                  <span className="typeTagImg">
                    <img
                      src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694102573819_image_7.png"
                      alt=""
                    />
                  </span>
                  <span className="text">Placements</span>
                </div>
              </div>
              <div className="competitionRewardsRowRight">
                <strong className="subtitle">
                  View{" "}
                  <u
                    className="leaderboardLink"
                    onClick={() =>
                      router.push(
                        `/auth/competitions/o/${competition?.competitionCode}?content=leaderboard`
                      )
                    }
                  >
                    Leaderboard
                  </u>{" "}
                  to see Slam coin distribution
                </strong>
                {competition?.slamCoins?.distribution?.placements ? (
                  <div className="coins">
                    <img
                      src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694102994426_image_526.png"
                      alt=""
                    />
                    <span className="text">
                      {competition?.slamCoins?.distribution?.placements}
                    </span>
                  </div>
                ) : null}
              </div>
            </div>
            <div className="competitionRewardsHolder">
              <div className="placementRewardsRow">
                <div className="competitionRewardsRowLeft">
                  <strong className="title">Participation</strong>
                </div>

                <div className="competitionRewardsRowRight">
                  <strong className="subtitle">
                    {`${placed} placed ${
                      competition?.competitionType === "SOLO"
                        ? "Participants"
                        : "Teams"
                    } `}
                  </strong>
                </div>
              </div>
              {(!!placements?.places?.[0]?.prizes?.filter((item) => item?.label)
                ?.length ||
                !!placements?.places?.[0]?.trophiesAndMedals?.filter(
                  (item) => item?.label
                )?.length) && (
                <div className="placementRewardsRow">
                  <div className="competitionRewardsRowLeft">
                    <strong className="title">First Place</strong>
                  </div>
                  <div className="competitionRewardsRowRight">
                    <ul className="placementRewardsList">
                      {placements?.places?.[0]?.prizes
                        ?.filter((item) => item?.label)
                        ?.map((prize) => (
                          <li>
                            <div className="placementRewardsItem">
                              <div
                                className={`img-wrap ${
                                  prize?.image === "string" ||
                                  prize?.image ===
                                    "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1687787350764_Group_238940.png"
                                    ? "amount-item"
                                    : ""
                                }`}
                              >
                                <Tooltip
                                  color="black"
                                  placement="top"
                                  title={prize?.label}
                                >
                                  {typeof prize?.image === "string" ? (
                                    <img
                                      // src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106218177_image_529.png"
                                      src={prize?.image}
                                      alt={prize?.label}
                                    />
                                  ) : (
                                    prize?.image?.emoji
                                  )}
                                </Tooltip>
                              </div>
                              {typeof prize?.image === "string" &&
                                prize?.image ===
                                  "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1687787350764_Group_238940.png" && (
                                  <span className="amount">
                                    ₹ {prize?.value}
                                  </span>
                                )}
                            </div>
                          </li>
                        ))}
                      {placements?.places?.[0]?.trophiesAndMedals
                        ?.filter((item) => item?.label)
                        ?.map((trophy) => (
                          <li>
                            <div className="placementRewardsItem">
                              <div className="img-wrap">
                                <Tooltip
                                  color="black"
                                  placement="top"
                                  title={trophy?.label}
                                >
                                  {typeof trophy?.image === "string" ? (
                                    <img
                                      // src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106218177_image_529.png"
                                      src={trophy?.image}
                                      alt={trophy?.label}
                                    />
                                  ) : (
                                    trophy?.image?.emoji
                                  )}
                                </Tooltip>
                              </div>
                              {typeof trophy?.image === "string" &&
                                trophy?.image ===
                                  "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1687787350764_Group_238940.png" && (
                                  <span className="amount">
                                    ₹ {trophy?.value}
                                  </span>
                                )}
                            </div>
                          </li>
                        ))}
                      {/* <li>
                    <div className="placementRewardsItem">
                      <div className="img-wrap">
                        <img
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106218177_image_529.png"
                          alt=""
                        />
                      </div>
                    </div>
                  </li>
                  <li>
                    <div className="placementRewardsItem cash">
                      <div className="img-wrap">
                        <img
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106266843_image_530.png"
                          alt=""
                        />
                      </div>
                      <span className="amount">₹ 120K</span>
                    </div>
                  </li>
                  <li>
                    <div className="placementRewardsItem">
                      <div className="img-wrap">
                        <img
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106450845_Rectangle_3337.png"
                          alt=""
                        />
                      </div>
                    </div>
                  </li>
                  <li>
                    <div className="placementRewardsItem">
                      <div className="img-wrap">
                        <img
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106502941_image_369.png"
                          alt=""
                        />
                      </div>
                    </div>
                  </li> */}
                    </ul>
                    {competition?.status !== "CONCLUDED" && (
                      <div
                        className="editLink"
                        onClick={() =>
                          router.push(
                            `/auth/competitions/r/${competition?.competitionCode}?screen=prizes`
                          )
                        }
                      >
                        <EditPencilIcon /> <span>Edit</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {(!!placements?.places?.[1]?.prizes?.filter((item) => item?.label)
                ?.length ||
                !!placements?.places?.[1]?.trophiesAndMedals?.filter(
                  (item) => item?.label
                )?.length) && (
                <div className="placementRewardsRow">
                  <div className="competitionRewardsRowLeft">
                    <strong className="title">Second Place</strong>
                  </div>
                  <div className="competitionRewardsRowRight">
                    <ul className="placementRewardsList">
                      {placements?.places?.[1]?.prizes
                        ?.filter((item) => item?.label)
                        ?.map((prize) => (
                          <li>
                            <div className="placementRewardsItem">
                              <div className="img-wrap">
                                <Tooltip
                                  color="black"
                                  placement="top"
                                  title={prize?.label}
                                >
                                  {typeof prize?.image === "string" ? (
                                    <img
                                      // src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106218177_image_529.png"
                                      src={prize?.image}
                                      alt={prize?.label}
                                    />
                                  ) : (
                                    prize?.image?.emoji
                                  )}
                                </Tooltip>
                              </div>
                              {typeof prize?.image === "string" &&
                                prize?.image ===
                                  "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1687787350764_Group_238940.png" && (
                                  <span className="amount">
                                    ₹ {prize?.value}
                                  </span>
                                )}
                            </div>
                          </li>
                        ))}
                      {placements?.places?.[1]?.trophiesAndMedals
                        ?.filter((item) => item?.label)
                        ?.map((trophy) => (
                          <li>
                            <div className="placementRewardsItem">
                              <div className="img-wrap">
                                <Tooltip
                                  color="black"
                                  placement="top"
                                  title={trophy?.label}
                                >
                                  {typeof trophy?.image === "string" ? (
                                    <img
                                      // src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106218177_image_529.png"
                                      src={trophy?.image}
                                      alt={trophy?.label}
                                    />
                                  ) : (
                                    trophy?.image?.emoji
                                  )}
                                </Tooltip>
                              </div>
                              {typeof trophy?.image === "string" &&
                                trophy?.image ===
                                  "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1687787350764_Group_238940.png" && (
                                  <span className="amount">
                                    ₹ {trophy?.value}
                                  </span>
                                )}
                            </div>
                          </li>
                        ))}
                      {/* <li>
                    <div className="placementRewardsItem">
                      <div className="img-wrap">
                        <img
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694107672029_Rectangle_3338.png"
                          alt=""
                        />
                      </div>
                    </div>
                  </li>
                  <li>
                    <div className="placementRewardsItem cash">
                      <div className="img-wrap">
                        <img
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106266843_image_530.png"
                          alt=""
                        />
                      </div>
                      <span className="amount">₹ 60K</span>
                    </div>
                  </li>
                  <li>
                    <div className="placementRewardsItem">
                      <div className="img-wrap">
                        <img
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694107941666_Rectangle_3338.jpg"
                          alt=""
                        />
                      </div>
                    </div>
                  </li>
                  <li>
                    <div className="placementRewardsItem">
                      <div className="img-wrap">
                        <img
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106502941_image_369.png"
                          alt=""
                        />
                      </div>
                    </div>
                  </li> */}
                    </ul>
                    {competition?.status !== "CONCLUDED" && (
                      <div
                        className="editLink"
                        onClick={() =>
                          router.push(
                            `/auth/competitions/r/${competition?.competitionCode}?screen=prizes`
                          )
                        }
                      >
                        <EditPencilIcon /> <span>Edit</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {(!!placements?.places?.[2]?.prizes?.filter((item) => item?.label)
                ?.length ||
                !!placements?.places?.[2]?.trophiesAndMedals?.filter(
                  (item) => item?.label
                )?.length) && (
                <div className="placementRewardsRow">
                  <div className="competitionRewardsRowLeft">
                    <strong className="title">Third Place</strong>
                  </div>
                  <div className="competitionRewardsRowRight">
                    <ul className="placementRewardsList">
                      {placements?.places?.[2]?.prizes
                        ?.filter((item) => item?.label)
                        ?.map((prize) => (
                          <li>
                            <div className="placementRewardsItem">
                              <div className="img-wrap">
                                <Tooltip
                                  color="black"
                                  placement="top"
                                  title={prize?.label}
                                >
                                  {typeof prize?.image === "string" ? (
                                    <img
                                      // src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106218177_image_529.png"
                                      src={prize?.image}
                                      alt={prize?.label}
                                    />
                                  ) : (
                                    prize?.image?.emoji
                                  )}
                                </Tooltip>
                              </div>
                              {typeof prize?.image === "string" &&
                                prize?.image ===
                                  "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1687787350764_Group_238940.png" && (
                                  <span className="amount">
                                    ₹ {prize?.value}
                                  </span>
                                )}
                            </div>
                          </li>
                        ))}
                      {placements?.places?.[2]?.trophiesAndMedals
                        ?.filter((item) => item?.label)
                        ?.map((trophy) => (
                          <li>
                            <div className="placementRewardsItem">
                              <div className="img-wrap">
                                <Tooltip
                                  color="black"
                                  placement="top"
                                  title={trophy?.label}
                                >
                                  {typeof trophy?.image === "string" ? (
                                    <img
                                      // src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106218177_image_529.png"
                                      src={trophy?.image}
                                      alt={trophy?.label}
                                    />
                                  ) : (
                                    trophy?.image?.emoji
                                  )}
                                </Tooltip>
                              </div>
                              {typeof trophy?.image === "string" &&
                                trophy?.image ===
                                  "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1687787350764_Group_238940.png" && (
                                  <span className="amount">
                                    ₹ {trophy?.value}
                                  </span>
                                )}
                            </div>
                          </li>
                        ))}
                      {/* <li>
                    <div className="placementRewardsItem">
                      <div className="img-wrap">
                        <img
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694108119307_image_521.png"
                          alt=""
                        />
                      </div>
                    </div>
                  </li>
                  <li>
                    <div className="placementRewardsItem cash">
                      <div className="img-wrap">
                        <img
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106266843_image_530.png"
                          alt=""
                        />
                      </div>
                      <span className="amount">₹ 30K</span>
                    </div>
                  </li>
                  <li>
                    <div className="placementRewardsItem">
                      <div className="img-wrap">
                        <img
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106502941_image_369.png"
                          alt=""
                        />
                      </div>
                    </div>
                  </li> */}
                    </ul>
                    {competition?.status !== "CONCLUDED" && (
                      <div
                        className="editLink"
                        onClick={() =>
                          router.push(
                            `/auth/competitions/r/${competition?.competitionCode}?screen=prizes`
                          )
                        }
                      >
                        <EditPencilIcon /> <span>Edit</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {placements?.places
                ?.filter((item) => item?.type !== "placement")
                ?.filter((item) => item?.label)
                ?.map(
                  (data, idx) =>
                    (!!data?.trophiesAndMedals?.filter((item) => item?.label)
                      ?.length ||
                      !!data?.prizes
                        ?.filter((item) => item?.label)
                        ?.filter((item) => item?.label)?.length) && (
                      <div className="placementRewardsRow">
                        <div className="competitionRewardsRowLeft">
                          <strong className="title">
                            {data?.label
                              ? data?.label
                              : `Special Mention ${idx + 1}`}
                          </strong>
                        </div>
                        <div className="competitionRewardsRowRight">
                          <ul className="placementRewardsList">
                            {data?.prizes
                              ?.filter((item) => item?.label)
                              ?.map((prize) => (
                                <li>
                                  <Tooltip title={prize?.label}>
                                    <div className="placementRewardsItem">
                                      <div className="img-wrap">
                                        {typeof prize?.image === "string" ? (
                                          <img
                                            // src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106218177_image_529.png"
                                            src={prize?.image}
                                            alt={prize?.label}
                                          />
                                        ) : (
                                          prize?.image?.emoji
                                        )}
                                      </div>
                                      {typeof prize?.image === "string" &&
                                        prize?.image ===
                                          "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1687787350764_Group_238940.png" && (
                                          <span className="amount">
                                            ₹ {prize?.value}
                                          </span>
                                        )}
                                    </div>
                                  </Tooltip>
                                </li>
                              ))}
                            {data?.trophiesAndMedals
                              ?.filter((item) => item?.label)
                              ?.map((trophy) => (
                                <li>
                                  <Tooltip title={trophy?.label}>
                                    <div className="placementRewardsItem">
                                      <div className="img-wrap">
                                        {typeof trophy?.image === "string" ? (
                                          <img
                                            // src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106218177_image_529.png"
                                            src={trophy?.image}
                                            alt={trophy?.label}
                                          />
                                        ) : (
                                          trophy?.image?.emoji
                                        )}
                                      </div>
                                      {typeof trophy?.image === "string" &&
                                        trophy?.image ===
                                          "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1687787350764_Group_238940.png" && (
                                          <span className="amount">
                                            ₹ {trophy?.value}
                                          </span>
                                        )}
                                    </div>
                                  </Tooltip>
                                </li>
                              ))}
                            {/* <li>
                        <div className="placementRewardsItem">
                          <div className="img-wrap">
                            <img
                              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694106502941_image_369.png"
                              alt=""
                            />
                          </div>
                        </div>
                      </li> */}
                          </ul>
                          {competition?.status !== "CONCLUDED" && (
                            <div
                              className="editLink"
                              onClick={() =>
                                router.push(
                                  `/auth/competitions/r/${competition?.competitionCode}?screen=prizes`
                                )
                              }
                            >
                              <EditPencilIcon /> <span>Edit</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                )}
            </div>
          </div>
          <div className="competitionRewardsRow">
            <div className="competitionRewardsRowHead">
              <div className="competitionRewardsRowLeft">
                <div className="typeTag blackTag">
                  <span className="typeTagImg">
                    <img
                      src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694103080578_image_531.png"
                      alt=""
                    />
                  </span>
                  <span className="text">
                    {competition?.competitionType === "SOLO"
                      ? "Participants"
                      : "Teams"}
                  </span>
                </div>
              </div>
              <div className="competitionRewardsRowRight">
                <strong className="subtitle">
                  View{" "}
                  <u
                    className="leaderboardLink"
                    onClick={() =>
                      router.push(
                        `/auth/competitions/o/${competition?.competitionCode}?content=leaderboard`
                      )
                    }
                  >
                    Leaderboard
                  </u>{" "}
                  to see Slam coin distribution
                </strong>
                {competition?.slamCoins?.distribution?.participants && (
                  <div className="coins">
                    <img
                      src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694102994426_image_526.png"
                      alt=""
                    />
                    <span className="text">
                      {competition?.slamCoins?.distribution?.participants}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className="placementRewardsRow">
              <div className="competitionRewardsRowLeft">
                <strong className="title">Participation</strong>
              </div>
              <div className="competitionRewardsRowRight">
                <strong className="subtitle">
                  {competition?.slamCoins?.excludePlacements
                    ? allContainers?.length - placed
                    : allContainers?.length}{" "}
                  {competition?.competitionType === "SOLO"
                    ? "Participants"
                    : "Teams"}{" "}
                  <span className="textInfo">
                    {competition?.slamCoins?.excludePlacements
                      ? `(Excluding ${placed} placed ${
                          competition?.competitionType === "SOLO"
                            ? "Participants)"
                            : "Teams)"
                        } `
                      : null}
                  </span>
                </strong>
                {competition?.status !== "CONCLUDED" && (
                  <div
                    className="editLink"
                    onClick={() =>
                      router.push(
                        `/auth/competitions/r/${competition?.competitionCode}`
                      )
                    }
                  >
                    <EditPencilIcon /> <span>Edit</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rewards;
