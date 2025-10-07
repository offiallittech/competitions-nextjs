import { Typography, Image, Avatar, Tooltip, Skeleton } from "antd";

import { Radar } from "react-chartjs-2";
import React, { useEffect, useState } from "react";
import { ExpandIcon, InfoNewIcon } from "../../../../utility/iconsLibrary";
import AppModal from "../../../../components/AppModal";

const TopSkill = ({ topSkills, isViewable, loading }) => {
  const [labels, setLabels] = useState([]);
  const [dateValues, setDataValues] = useState({
    topGun: [],
    averageJoe: [],
    user: [],
  });
  // const [fullView, setFullView] = useState(false);

  useEffect(() => {
    setLabels(topSkills?.map((d) => d?.skill));
    let data = {
      topGun: [],
      averageJoe: [],
      user: [],
    };
    topSkills?.forEach((td) => {
      data?.topGun?.push(td?.top_gun);
      data?.averageJoe?.push(td?.joe);
      data?.user?.push(td?.user);
    });
    setDataValues(data);
  }, [topSkills]);

  const generateLegendItems = (chart) => {
    const { datasets } = chart.data;

    const items = datasets.map((dataset, index) => ({
      // text: `${dataset.label}`,
      text: "",
      fillStyle: dataset.backgroundColor,
      strokeStyle: dataset.borderColor,
      borderWidth: dataset.borderWidth,
      image:
        index === 0
          ? "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
          : index === 1
          ? "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
          : "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png",
    }));

    return items;
  };

  return (
    <div className="profileTopSkills">
      <div className="profileSidebarHead">
        <Typography.Title className="heading" level={3}>
          Top Skills
          <Tooltip
            title={"Map your Top 6 skills against other people on the platform"}
          >
            <span className="infoIcon">
              <InfoNewIcon />
            </span>
          </Tooltip>
        </Typography.Title>
        {/* {!!topSkills?.length && isViewable ? (
          <span onClick={() => setFullView(true)}>
            <ExpandIcon className="iconExpand" />
          </span>
        ) : null} */}
      </div>
      {loading ? (
        <Skeleton loading={true} avatar />
      ) : (
        <div className={`profileStatsHolder ${!isViewable ? "blurState" : ""}`}>
          {/* Hidden Profile item state */}
          {!topSkills?.length || !isViewable ? (
            <>
              <div className="profileStatsPlaceholderText hiddenMobile">
                Finish setting up your account to access your top skills
              </div>
              <div className="profileStatsPlaceholderText visibleMobile">
                Complete adding Account Info to preview your profile
              </div>
              {/* Top Skills Empty State */}
              <div className="profileEmptyStateBox">
                <Image
                  preview={false}
                  alt=""
                  src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1675101668381_image_365.png"
                />
                <Typography.Text className="profileEmptyStateBoxText">
                  Track, build and validate your skills
                </Typography.Text>
              </div>
            </>
          ) : (
            <div className="profileTopSkillsChart">
              <Radar
                options={{
                  plugins: {
                    legend: false,
                  },
                  font: {
                    family: "Gilroy",
                    size: "50",
                    weight: "700",
                    color: "#000000",
                  },

                  scales: {
                    r: {
                      ticks: {
                        display: false,
                        count: 5,
                      },
                      grid: {
                        display: true,
                      },
                    },
                  },
                }}
                data={{
                  labels: labels,
                  datasets: [
                    {
                      label: "Average Joe",
                      data: dateValues?.averageJoe,
                      backgroundColor: "#00FF1933",
                      borderColor: "#00FF19",
                      borderWidth: 1,
                    },
                    {
                      label: "You",
                      data: dateValues?.user,
                      backgroundColor: "#AF08FE33",
                      borderColor: "#AF08FE",
                      borderWidth: 1,
                    },
                  ],
                }}
              />
              <ul className="profileTopSkillsChartList">
                <li>
                  <span className="chartLineColor green"></span>
                  <span className="chartAvatar">
                    <img
                      src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1717480136014_image_433.png"
                      alt=""
                    />
                  </span>
                  <span className="chartCaptionText">Average Joe</span>
                  <p className="textDescription">
                    Average Mapping of skills across our platform
                  </p>
                </li>
                <li>
                  <span className="chartLineColor purple"></span>

                  <span className="chartCaptionText">You</span>
                  <p className="textDescription">
                    Mapping of your 6 best skills across all your competitions
                  </p>
                </li>
              </ul>
            </div>
          )}
        </div>
      )}
      {/* <AppModal isVisible={fullView} onCancel={() => setFullView(false)}>
        <div>
          <Radar
            options={{
              plugins: {
                legend: {
                  labels: false,
                  position: "bottom",
                },
              },
              scales: {
                r: {
                  ticks: {
                    display: false,
                    count: 5,
                  },
                  grid: {
                    display: true,
                  },
                },
              },
            }}
            data={{
              labels: labels,
              datasets: [
                {
                  label: "Top Gun",
                  data: dateValues?.topGun,
                  backgroundColor: "#00F0FF33",
                  borderColor: "#00F0FF",
                  borderWidth: 1,
                },
                {
                  label: "Average Joe",
                  data: dateValues?.averageJoe,
                  backgroundColor: "#00FF1933",
                  borderColor: "#00FF19",
                  borderWidth: 1,
                },
                {
                  label: "You",
                  data: dateValues?.user,
                  backgroundColor: "#AF08FE33",
                  borderColor: "#AF08FE",
                  borderWidth: 1,
                },
              ],
            }}
          />
          <ul className="profileTopSkillsChartList">
            <li>
              <span className="chartLineColor"></span>
              <span className="chartAvatar">
                <img
                  src="https://rethink-competitions.s3.amazonaws.com/1717480085037_image_432.png"
                  alt=""
                />
              </span>
              <span className="chartCaptionText">Top Gun</span>
              <p className="textDescription">
                Highest Mapping of skills across our platform
              </p>
            </li>
            <li>
              <span className="chartLineColor green"></span>
              <span className="chartAvatar">
                <img
                  src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1717480136014_image_433.png"
                  alt=""
                />
              </span>
              <span className="chartCaptionText">Average Joe</span>
              <p className="textDescription">
                Average Mapping of skills across our platform
              </p>
            </li>
            <li>
              <span className="chartLineColor purple"></span>

              <span className="chartCaptionText">You</span>
              <p className="textDescription">
                Mapping of your 6 best skills across all your competitions
              </p>
            </li>
          </ul>
        </div>
      </AppModal> */}
    </div>
  );
};

export default TopSkill;
