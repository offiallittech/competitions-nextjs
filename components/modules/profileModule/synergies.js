import {
  EyeFilled,
  EyeInvisibleFilled,
  SearchOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Button,
  Col,
  Collapse,
  Image,
  Row,
  Skeleton,
  Tooltip,
  Typography,
} from "antd";
import React, { useState } from "react";
import {
  ArrowViewIcon,
  EyeHideIcon,
  EyeIcon,
  InfoNewIcon,
  LikeSVGIcon,
  SearchThickIcon,
} from "../../../utility/iconsLibrary";
import AppModal from "../../AppModal";
import EmptyProfileSection from "./emptyProfileSection";
import AppNameAvater from "../../AppAvatar/AppNameAvater";
import moment from "moment";

const Card = ({ editable }) => {
  return (
    <div className="profileSynergiesBox">
      <ul className="profileSynergiesImagesList">
        {editable && (
          <li>
            <span className="profileSynergiesViewButton">
              <EyeIcon className="iconShow" />
              <EyeHideIcon className="iconHide" />
            </span>
          </li>
        )}
        <li>
          <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663787017499_avatarimage01.png" />
        </li>
        <li>
          <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663787038472_avatarimage02.png" />
        </li>
      </ul>
      <div className="profileSynergiesTextbox">
        <strong className="subtitle">Arihant Jain &amp; Shraman Siyal</strong>
        <span className="subtext">synergise well in these skills</span>
      </div>
      <ul className="profileSynergiesSkills">
        {[1, 2, 3, 4].map((s, i) => (
          <li key={i}>
            <Typography.Text>
              Collaboration <LikeSVGIcon />{" "}
            </Typography.Text>
          </li>
        ))}
      </ul>
      <div className="profileSynergiesPositionHolder">
        <strong className="title">
          As seen during these team competitions
        </strong>
        <ul>
          <li>
            <div className="profileSynergiesPositionBox">
              <Image
                preview={false}
                src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663778372680_Group_1876.png"
                alt=""
              />
              <div className="textbox">
                <Typography.Title level={5}>
                  <span className="subtitle">Esprit</span>
                  <span className="position">
                    <img
                      src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1659038846845_crowngold.png"
                      alt=""
                    />
                    <span className="text">WINNER</span>
                  </span>
                </Typography.Title>
                <Typography.Text className="date">12 Oct, 2022</Typography.Text>
              </div>
            </div>
          </li>
          <li>
            <div className="profileSynergiesPositionBox">
              <Image
                preview={false}
                src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663788212930_crownsilver.png"
                alt=""
              />
              <div className="textbox">
                <Typography.Title level={5}>Samanvaya</Typography.Title>
                <Typography.Text className="date">12 Jun, 2022</Typography.Text>
              </div>
            </div>
          </li>
          <li>
            <div className="profileSynergiesPositionBox">
              <Image
                preview={false}
                src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663777406276_Ellipse_47.png"
                alt=""
              />
              <div className="textbox">
                <Typography.Title level={5}>
                  <span className="subtitle">Envision</span>
                  <span className="position second">
                    <img
                      src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663788212930_crownsilver.png"
                      alt=""
                    />
                    <span className="text">2nd Place</span>
                  </span>
                </Typography.Title>
                <Typography.Text className="date">12 Jun, 2022</Typography.Text>
              </div>
            </div>
          </li>
          <li>
            <div className="profileSynergiesPositionBox">
              <Image
                preview={false}
                src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663788212930_crownsilver.png"
                alt=""
              />
              <div className="textbox">
                <Typography.Title level={5}>Precipice</Typography.Title>
                <Typography.Text className="date">12 Jun, 2022</Typography.Text>
              </div>
            </div>
          </li>
        </ul>
        <a className="linkMoreCompetitions" href="#">
          +4 more Competitions
        </a>
      </div>
    </div>
  );
};

const PrimarySynergies = () => {
  return (
    <div className="profileSynergiesBlock">
      {[1, 2, 3, 4].map((card, i) => (
        <div className="profileSynergiesColumn" key={i}>
          <Card />
        </div>
      ))}
    </div>
  );
};

const MoreSynergies = () => {
  return (
    <div className="profileSynergiesBlock">
      {[1, 2, 3, 4].map((card, i) => (
        <div className="profileSynergiesColumn" key={i}>
          <Card />
        </div>
      ))}
    </div>
  );
};

const Synergies = ({ editable, allSynergies, isViewable, loading }) => {
  const [visible, setVisible] = useState(false);
  const synergies = [1, 2, 3];

  const SynergiesModal = () => {
    const { Panel } = Collapse;
    const genExtra = () => (
      <ul className="profileCompetitionsViews">
        <li className="active">
          <EyeIcon />
          <Typography.Text className="viewCount">12</Typography.Text>
        </li>
        <li>
          <EyeHideIcon />
          <Typography.Text className="viewCount">06</Typography.Text>
        </li>
        <li>
          <SearchThickIcon className="searchIcon" />
        </li>
      </ul>
    );
    return (
      <AppModal
        className="moreProfileModal"
        isVisible={visible}
        onCancel={() => setVisible(false)}
      >
        <div className="moreProfileModalContent">
          <Typography.Text className="heading">Synergies </Typography.Text>
          <Collapse defaultActiveKey={1}>
            <Panel header="Primary" key={1}>
              <PrimarySynergies />
            </Panel>
            <Panel header="More" key={2} extra={genExtra()}>
              <MoreSynergies />
            </Panel>
          </Collapse>
          <div className="text-center">
            <Button className="buttonCancle" onClick={() => setVisible(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </AppModal>
    );
  };
  const [restSynergy, setRestSynergy] = useState(false);

  return (
    <div className="mt-6">
      <div className="profileSidebarHead">
        <Typography.Title className="heading" level={3}>
          Synergy {allSynergies?.length ? `(${allSynergies?.length})` : ""}
          <Tooltip
            title={
              "Get Synergies by verified judges for skills you perform well in"
            }
          >
            <span className="infoIcon">
              <InfoNewIcon />
            </span>
          </Tooltip>
        </Typography.Title>
        {/* {editable && (
          <ul className="profileCompetitionsViews">
            <li>
              <EyeIcon />
              <Typography.Text className="viewCount">12</Typography.Text>
            </li>
            <li>
              <EyeHideIcon />
              <Typography.Text className="viewCount">06</Typography.Text>
            </li>
          </ul>
        )} */}
        {/* <Typography.Text
          className="mobileViewLink visibleMobile"
          onClick={() => setVisible(true)}
        >
          View All <ArrowViewIcon />
        </Typography.Text> */}
      </div>
      {loading ? (
        <Skeleton loading={true} avatar />
      ) : (
        <div className={`profileStatsHolder ${!isViewable ? "blurState" : ""}`}>
          {/* <div className="profileStatsHolder blurState"> */}
          {/* Hidden Profile item state */}
          {(!allSynergies?.length || !isViewable) && (
            <>
              <div className="profileStatsPlaceholderText hiddenMobile">
                Finish setting up your account to access synergy with your team
                mates
              </div>
              <div className="profileStatsPlaceholderText visibleMobile">
                Complete adding Account Info to preview your profile
              </div>
              {/* Synergy Empty State */}
              <div className="profileEmptyStateBox">
                <Image
                  preview={false}
                  alt=""
                  src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1675102471841_image_281.png"
                />
                <Typography.Text className="profileEmptyStateBoxText">
                  Participate as a team and collect
                  <br />
                  {} endorsements for complementary
                  <br />
                  {} skills to build synergies
                </Typography.Text>
                {/* <Typography.Text className="profileEmptyStateBoxText">
                Participate as a team and collect
                <br /> endorsements to build synergies
              </Typography.Text> */}
              </div>
            </>
          )}
          {allSynergies && allSynergies?.length && isViewable ? (
            allSynergies?.map((synergy) => (
              <div className="profileSynergiesBlock">
                {/* {synergies.map((s, i) => (
              <div className="profileSynergiesColumn" key={i}>
                <Card editable={editable} />
              </div>
            ))} */}
                <div className="profileSynergiesColumn">
                  <div className="profileSynergiesBox">
                    <ul className="profileSynergiesImagesList">
                      {/* {editable && (
                      <li>
                        <span className="profileSynergiesViewButton">
                          <EyeIcon className="iconShow" />
                          <EyeHideIcon className="iconHide" />
                        </span>
                      </li>
                    )} */}
                      {synergy?.users.map((u) => (
                        <li>
                          {u?.imageURL ? (
                            <Avatar src={u?.imageURL} />
                          ) : (
                            <AppNameAvater
                              user={{ firstName: u?.fName, lastName: u?.lName }}
                            />
                          )}
                        </li>
                      ))}
                      {/* <li>
                      <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663787038472_avatarimage02.png" />
                    </li> */}
                    </ul>
                    <div className="profileSynergiesTextbox">
                      <strong className="subtitle">
                        {synergy?.users?.map((u, i) => (
                          <>
                            {!!i
                              ? i + 1 !== synergy?.users?.length
                                ? ", "
                                : " &"
                              : ""}{" "}
                            {u?.fName} {u?.lName}
                          </>
                        ))}
                        {/* Arihant Jain &amp; Shraman Siyal */}
                      </strong>
                      <span className="subtext">
                        synergise well in these skills
                      </span>
                    </div>
                    <ul className="profileSynergiesSkills">
                      {/* {[1, 2, 3, 4].map((s, i) => (
                    <li key={i}>
                      <Typography.Text>
                        Collaboration <LikeSVGIcon />{" "}
                      </Typography.Text>
                    </li>
                  ))} */}
                      {synergy?.criterias?.map((s) => (
                        <li>
                          <Typography.Text>
                            <Tooltip title={s?.roundName}>{s?.label}</Tooltip>
                            {s?.endorse && <LikeSVGIcon />}{" "}
                          </Typography.Text>
                        </li>
                      ))}
                      {/* <li>
                      <Typography.Text>
                        Communication <LikeSVGIcon />{" "}
                      </Typography.Text>
                    </li>
                    <li>
                      <Typography.Text>
                        Team management <LikeSVGIcon />{" "}
                      </Typography.Text>
                    </li>
                    <li>
                      <Typography.Text>
                        Technical Jargon <LikeSVGIcon />{" "}
                      </Typography.Text>
                    </li> */}
                    </ul>
                    <div className="profileSynergiesPositionHolder updated">
                      <strong className="title">
                        As seen during
                        <span className="titleAvatar">
                          {synergy?.competition?.imageURL ? (
                            <Avatar
                              preview={false}
                              src={synergy?.competition?.imageURL}
                            />
                          ) : (
                            synergy?.competition?.emojiObject?.emoji
                          )}
                        </span>
                        <span className="competitionName">
                          {synergy?.competition?.competitionName}
                        </span>{" "}
                        <span className="seprator">|</span>
                        <span className="competitionCategory">
                          {
                            synergy?.competition?.categoryArray?.[0]?.split(
                              "-"
                            )?.[0]
                          }
                        </span>
                      </strong>
                      <ul className="latestProfileSynergiesPosition">
                        {synergy?.rounds?.map((rnd) => {
                          return (
                            <li className="profileSynergiesPositionBox">
                              <Image
                                preview={false}
                                src={
                                  rnd.imageURL &&
                                  !rnd.imageURL.includes(
                                    "https://avataaars.io/"
                                  )
                                    ? rnd.imageURL
                                    : "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                                }
                              />
                              {rnd?.submissionsSettings?.brand?.logo ? (
                                <Avatar
                                  src={rnd?.submissionsSettings?.brand?.logo}
                                />
                              ) : null}
                              <div className="textbox">
                                <span className="subtitle">
                                  {rnd?.roundName}
                                </span>
                                <span className="date">
                                  {moment(rnd?.updatedAt)?.format(
                                    "DD MMM, YYYY"
                                  )}
                                </span>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                      {
                        false && (
                          <ul>
                            {synergy?.competitions?.slice(0, 3)?.map((c) => (
                              <li>
                                <div className="profileSynergiesPositionBox">
                                  {c?.imageURL ? (
                                    <Image preview={false} src={c?.imageURL} />
                                  ) : (
                                    <span className="ant-image">
                                      {c.emojiObject?.emoji}
                                    </span>
                                  )}
                                  <div className="textbox">
                                    <Typography.Title level={5}>
                                      <span className="subtitle">
                                        {c?.competitionName}
                                      </span>
                                      {/* <span className="position">
                                  <img
                                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1659038846845_crowngold.png"
                                    alt=""
                                  />
                                  <span className="text">WINNER</span>
                                </span> */}
                                    </Typography.Title>
                                    <Typography.Text className="date">
                                      {moment(c?.createdAt)?.format(
                                        "DD MMM, YYYY"
                                      )}
                                    </Typography.Text>
                                  </div>
                                </div>
                              </li>
                            ))}
                            {restSynergy &&
                              synergy?.competitions?.slice(3)?.map((c) => (
                                <li>
                                  <div className="profileSynergiesPositionBox">
                                    {c?.imageURL ? (
                                      <Image
                                        preview={false}
                                        src={c?.imageURL}
                                      />
                                    ) : (
                                      c.emojiObject?.emoji
                                    )}
                                    <div className="textbox">
                                      <Typography.Title level={5}>
                                        <span className="subtitle">
                                          {c?.competitionName}
                                        </span>
                                        {/* <span className="position">
                                  <img
                                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1659038846845_crowngold.png"
                                    alt=""
                                  />
                                  <span className="text">WINNER</span>
                                </span> */}
                                      </Typography.Title>
                                      <Typography.Text className="date">
                                        {moment(c?.createdAt)?.format(
                                          "DD MMM, YYYY"
                                        )}
                                      </Typography.Text>
                                    </div>
                                  </div>
                                </li>
                              ))}
                            {/* <li>
                        <div className="profileSynergiesPositionBox">
                          <Image
                            preview={false}
                            src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663779251476_Ellipse_46.png"
                            alt=""
                          />
                          <div className="textbox">
                            <Typography.Title level={5}>
                              <span className="subtitle">Samanvaya</span>
                              <span className="position special">
                                <img
                                  src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1675274295356_special.png"
                                  alt=""
                                />
                                <span className="text">Special Mention</span>
                              </span>
                            </Typography.Title>
                            <Typography.Text className="date">
                              12 Jun, 2022
                            </Typography.Text>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="profileSynergiesPositionBox">
                          <Image
                            preview={false}
                            src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663777406276_Ellipse_47.png"
                            alt=""
                          />
                          <div className="textbox">
                            <Typography.Title level={5}>
                              <span className="subtitle">Envision</span>
                              <span className="position second">
                                <img
                                  src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663788212930_crownsilver.png"
                                  alt=""
                                />
                                <span className="text">2nd Place</span>
                              </span>
                            </Typography.Title>
                            <Typography.Text className="date">
                              12 Jun, 2022
                            </Typography.Text>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="profileSynergiesPositionBox">
                          <Image
                            preview={false}
                            src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663779251476_Ellipse_46.png"
                            alt=""
                          />
                          <div className="textbox">
                            <Typography.Title level={5}>
                              <span className="subtitle">Precipice</span>
                              <span className="position third">
                                <img
                                  src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1675274115449_bronze.png"
                                  alt=""
                                />
                                <span className="text">3rd Place</span>
                              </span>
                            </Typography.Title>
                            <Typography.Text className="date">
                              12 Jun, 2022
                            </Typography.Text>
                          </div>
                        </div>
                      </li> */}
                          </ul>
                        )
                        // {synergy?.competitions?.length > 3 && (
                        //   <a
                        //     className="linkMoreCompetitions"
                        //     onClick={() => setRestSynergy(true)}
                        //   >
                        //     +{synergy?.competitions?.length - 3} more Competitions
                        //   </a>
                        // )}
                      }
                    </div>
                  </div>
                </div>
                {/* <div className="profileSynergiesColumn">
              <div className="profileSynergiesBox">
                <ul className="profileSynergiesImagesList">
                  {editable && (
                    <li>
                      <span className="profileSynergiesViewButton">
                        <EyeIcon className="iconShow" />
                        <EyeHideIcon className="iconHide" />
                      </span>
                    </li>
                  )}
                  <li>
                    <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663787017499_avatarimage01.png" />
                  </li>
                  <li>
                    <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663791946376_avatarimage03.png" />
                  </li>
                  <li>
                    <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663791976555_avatarimage04.png" />
                  </li>
                </ul>
                <div className="profileSynergiesTextbox">
                  <strong className="subtitle">
                    Arihant Jain, Rishi Sandil &amp; Jaynesh Kaasliwaal
                  </strong>
                  <span className="subtext">
                    synergise well in these skills
                  </span>
                </div>
                <ul className="profileSynergiesSkills">
                  
                  <li>
                    <Typography.Text>
                      Corporate Affairs &amp; Intelligence <LikeSVGIcon />{" "}
                    </Typography.Text>
                  </li>
                  <li>
                    <Typography.Text>
                      PR <LikeSVGIcon />{" "}
                    </Typography.Text>
                  </li>
                </ul>
                <div className="profileSynergiesPositionHolder">
                  <strong className="title">
                    As seen during these team competitions
                  </strong>
                  <ul>
                    <li>
                      <div className="profileSynergiesPositionBox">
                        <Image
                          preview={false}
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663778372680_Group_1876.png"
                          alt=""
                        />
                        <div className="textbox">
                          <Typography.Title level={5}>
                            <span className="subtitle">Cresentia</span>
                            <span className="position">
                              <img
                                src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1659038846845_crowngold.png"
                                alt=""
                              />
                              <span className="text">WINNER</span>
                            </span>
                          </Typography.Title>
                          <Typography.Text className="date">
                            19 Sept, 2022
                          </Typography.Text>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="profileSynergiesPositionBox">
                        <Image
                          preview={false}
                          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1663777406276_Ellipse_47.png"
                          alt=""
                        />
                        <div className="textbox">
                          <Typography.Title level={5}>
                            <span className="subtitle">Esprit</span>
                          </Typography.Title>
                          <Typography.Text className="date">
                            12 Oct, 2022
                          </Typography.Text>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div> */}
                <div
                  className="profileMainBlockLinkWrap"
                  style={{ display: "none" }}
                >
                  <Typography.Text
                    underline={true}
                    onClick={() => setVisible(true)}
                  >
                    View All
                  </Typography.Text>
                </div>
              </div>
            ))
          ) : (
            // <EmptyProfileSection section={"SYNERGIES"} />
            <></>
          )}
        </div>
      )}
      {/* <SynergiesModal /> */}
    </div>
  );
};

export default Synergies;
