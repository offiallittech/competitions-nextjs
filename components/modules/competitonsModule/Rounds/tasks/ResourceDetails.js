import { Avatar, Spin, Tabs } from "antd";
import { useEffect, useState } from "react";
import {
  ArrowLinkIcon,
  ArrowLinkNewDownIcon,
  ArrowLinkNewIcon,
  EditPencilIcon,
  FileNewIcon,
  LinkIcon,
  VerifiedIcon,
} from "../../../../../utility/iconsLibrary";
import AppVideoTag from "../../../../AppVideoTag";
import AppAudioPlayer from "../../../../AppAudioPlayer";
import AppYoutubeEmbeding from "../../../../AppYoutubeEmbedding";
import AppNameAvater from "../../../../AppAvatar/AppNameAvater";
import { LoadingOutlined } from "@ant-design/icons";

const FileResourceItem = ({ data }) => {
  const [isLoading, setLoading] = useState(false);
  const antIcon = <LoadingOutlined style={{ fontSize: 22 }} spin />;
  const downloadImage = async (imageUrl, fileName) => {
    setLoading(true);
    try {
      const response = await fetch(imageUrl, {
        headers: { "Cache-Control": "no-cache" },
      });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      setLoading(false);
    } catch (error) {
      console.error("Error downloading the image", error);
    }
  };
  return (
    <div className="leacturesDetailsItem">
      <div className="leacturesDetailsFileBox">
        <div className="leacturesDetailsFileBoxHead">
          <span className="leacturesDetailsFileIcon">
            <FileNewIcon />
          </span>
          <strong className="leacturesDetailsFileTitle">
            {data?.file?.originalname}
          </strong>
          <span
            className="leacturesDetailsFileLink"
            onClick={() =>
              downloadImage(data?.file?.location, data?.file?.originalname)
            }
          >
            {!isLoading ? (
              <ArrowLinkNewDownIcon />
            ) : (
              <Spin indicator={antIcon} />
            )}
          </span>
        </div>
        {data?.description && (
          <div className="leacturesDetailsFileTextbox">
            <p>{data?.description}</p>
          </div>
        )}
      </div>
    </div>
  );
};

const ResourceDetails = ({
  from = "ORGANISER",
  resources,
  setAddResources,
}) => {
  const [tabKey, setTabKey] = useState("1");

  const videosAndAudios = resources?.filter(
    (item) =>
      (item?.type === "AUDIO" || item?.type === "VIDEO" || item?.isYoutube) &&
      !item?.isHidden
  );
  const filesAndLinks = resources?.filter(
    (item) =>
      (item?.type === "FILE" || (item?.type === "LINK" && !item?.isYoutube)) &&
      !item?.isHidden
  );

  function navigateWithSecurePrefix(link) {
    if (!/^https?:\/\//.test(link)) {
      link = "https://" + link;
    }
    window.open(link, "_blank");
  }

  useEffect(() => {
    if (!videosAndAudios?.length) {
      setTabKey("2");
    }
  }, [videosAndAudios]);

  return (
    <div className="leacturesDetailsBlock">
      {from === "ORGANISER" ? (
        <div className="draftTextInfo">
          Resources are shared with participants on taking a task live.
        </div>
      ) : null}
      <div className="leacturesDetailsTabset">
        <div className="leacturesDetailsTabsetHolder">
          <Tabs
            defaultActiveKey={"1"}
            activeKey={tabKey}
            onChange={(e) => setTabKey(e)}
          >
            {!!videosAndAudios?.length ? (
              <Tabs.TabPane key={"1"} tab="Videos and Audio">
                <div className="leacturesDetailsTabsContent">
                  {videosAndAudios?.map((data) =>
                    data?.type === "VIDEO" ? (
                      <div className="leacturesDetailsItem videoItem">
                        <h2>{data?.title}</h2>
                        <div className="leacturesDetailsVideoPlayer">
                          <AppVideoTag
                            url={
                              data?.file?.location
                              // "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1720505522493_y2mateis__Godzilla_x_Kong_The_New_Empire_Final_TrailerSouWmBpCY81080pp1709538522.mp4"
                            }
                          />
                        </div>
                        {data?.lecturer ? (
                          <div className="lecturerAddedInfo">
                            by{" "}
                            {data?.lecturer?.imageURL ? (
                              <Avatar
                                src={
                                  data?.lecturer?.imageURL
                                  // "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                                }
                              />
                            ) : (
                              <AppNameAvater
                                user={{
                                  firstName:
                                    data?.lecturer?.label?.split(" ")[0],
                                  lastName:
                                    data?.lecturer?.label?.split(" ")[1],
                                }}
                              />
                            )}{" "}
                            <span className="lecturerAddedInfoText">
                              {data?.lecturer?.firstName ? (
                                <>
                                  {data?.lecturer?.firstName}{" "}
                                  {data?.lecturer?.lastName
                                    ? data?.lecturer?.lastName
                                    : ""}
                                </>
                              ) : (
                                <>{data?.lecturer?.label}</>
                              )}
                              {data?.lecturer?.isVerified ? (
                                <VerifiedIcon />
                              ) : null}
                            </span>
                          </div>
                        ) : null}
                        <p>{data?.description}</p>
                      </div>
                    ) : data?.type === "AUDIO" ? (
                      <div className="leacturesDetailsItem">
                        {/* <h2>Basics of Editing Custom Code</h2> */}
                        <div className="leacturesDetailsFileBox">
                          <div className="leacturesDetailsFileBoxHead">
                            <div className="leacturesDetailsAudioPlayer">
                              <AppAudioPlayer
                                url={
                                  data?.file?.location
                                  // "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1720506273892_y2matecom__Python_or_JavaScript__Which_One_Should_YOU_Learn.mp3"
                                }
                              />
                            </div>
                          </div>
                          {data?.description && (
                            <div className="leacturesDetailsFileTextbox">
                              <p>{data?.description}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="leacturesDetailsItem videoItem youtubeVideoItem">
                        <div className="youtubeVideoItemHead">
                          <div className="youtubeVideoTitle">
                            <Avatar src="https://rethink-competitions.s3.amazonaws.com/1722533417226_youtube.png" />
                            <h2>
                              {data?.title ? data?.title : "Youtube Video"}
                            </h2>
                          </div>
                          <span
                            className="youtubeVideoLink"
                            onClick={() =>
                              window.open(`${data?.file?.url}`, "_blank")
                            }
                          >
                            <ArrowLinkNewIcon />
                          </span>
                        </div>
                        <div className="leacturesDetailsVideoPlayer">
                          <AppYoutubeEmbeding embedId={data?.file?.url} />
                        </div>

                        <p>{data?.description}</p>
                      </div>
                    )
                  )}
                </div>
              </Tabs.TabPane>
            ) : null}
            {!!filesAndLinks?.length ? (
              <Tabs.TabPane key={"2"} tab="Files and Links">
                <div className="leacturesDetailsTabsContent">
                  {filesAndLinks?.map((data) =>
                    data?.type === "FILE" ? (
                      <FileResourceItem data={data} />
                    ) : (
                      <div className="leacturesDetailsItem">
                        <div className="leacturesDetailsFileBox">
                          <div className="leacturesDetailsFileBoxHead">
                            <span className="leacturesDetailsFileIcon">
                              <LinkIcon />
                            </span>
                            <strong className="leacturesDetailsFileTitle">
                              {data?.file?.url}
                              {/* https://www.youtube.com/watch?v=1H-slVEJcN4&list=RD1H-slVEJcN4&start_radio=1 */}
                            </strong>
                            <span
                              className="leacturesDetailsFileLink"
                              onClick={() =>
                                navigateWithSecurePrefix(data?.file?.url)
                              }
                            >
                              <ArrowLinkNewIcon />
                            </span>
                          </div>
                          {data?.description && (
                            <div className="leacturesDetailsFileTextbox">
                              <p>{data?.description}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </Tabs.TabPane>
            ) : null}
          </Tabs>
        </div>
        {from === "ORGANISER" ? (
          <div className="leacturesDetailsEdits">
            <span className="editButton" onClick={() => setAddResources(true)}>
              <EditPencilIcon />
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default ResourceDetails;
