import { Avatar, Collapse, Image, Spin } from "antd";
import Api from "../../../../services";
import { useEffect, useState } from "react";
import ResourceDetails from "../../competitonsModule/Rounds/tasks/ResourceDetails";
import AppVideoTag from "../../../AppVideoTag";
import AppAudioPlayer from "../../../AppAudioPlayer";
import {
  ArrowLinkNewDownIcon,
  ArrowLinkNewIcon,
  FileNewIcon,
  LinkIcon,
  VerifiedIcon,
} from "../../../../utility/iconsLibrary";
import AppYoutubeEmbeding from "../../../AppYoutubeEmbedding";
import { LoadingOutlined } from "@ant-design/icons";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";

const VideoResource = ({ data }) => {
  return (
    <div className="leacturesDetailsItem videoItem">
      <h2>{data?.title}</h2>
      <div className="leacturesDetailsVideoPlayer">
        <AppVideoTag
          url={
            data?.file?.location
            // "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1720505522493_y2mateis__Godzilla_x_Kong_The_New_Empire_Final_TrailerSouWmBpCY81080pp1709538522.mp4"
          }
          // playOnModal={true}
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
                firstName: data?.lecturer?.label?.split(" ")[0],
                lastName: data?.lecturer?.label?.split(" ")[1],
              }}
            />
          )}
          <span className="lecturerAddedInfoText">
            {data?.lecturer?.firstName}{" "}
            {data?.lecturer?.lastName ? data?.lecturer?.lastName : ""}
            {data?.lecturer?.isVerified ? <VerifiedIcon /> : null}
          </span>
        </div>
      ) : null}
      <p>{data?.description}</p>
    </div>
  );
};

const AudioResource = ({ data }) => {
  return (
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
  );
};

const FileResource = ({ data }) => {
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

const LinkResource = ({ data }) => {
  function navigateWithSecurePrefix(link) {
    if (!/^https?:\/\//.test(link)) {
      link = "https://" + link;
    }
    window.open(link, "_blank");
  }
  return (
    <div className="leacturesDetailsItem">
      <div className="leacturesDetailsFileBox">
        {data?.isYoutube ? (
          <div className="leacturesDetailsFileBoxHead">
            <AppYoutubeEmbeding embedId={data?.file?.url} />
          </div>
        ) : (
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
              onClick={() => navigateWithSecurePrefix(data?.file?.url)}
            >
              <ArrowLinkNewIcon />
            </span>
          </div>
        )}
        {data?.description && (
          <div className="leacturesDetailsFileTextbox">
            <p>{data?.description}</p>
          </div>
        )}
      </div>
    </div>
  );
};

const ResourcesForParticipant = ({ rounds }) => {
  const getCardColor = (round) => {
    const allJudges = round?.Judges || [];
    if (round?.type === "MOCK" && round.isLive) return "black";
    if (!round.isLive) return "";
    else {
      const judgingComplete = allJudges.filter(
        (judge) => judge.status === "JUDGED"
      );
      if (allJudges.length !== 0 && judgingComplete.length === allJudges.length)
        return "black";
      else return "green";
    }
  };
  return (
    <div className="participantDashboardContent">
      <Collapse className="participantResourcesCollapse" defaultActiveKey={"1"}>
        {rounds?.map((rnd, i) => (
          <Collapse.Panel
            header={
              <div className="participantResourcesHeader">
                <div className="participantResourcesAvatars">
                  <Avatar
                    className="participantResourcesAvatarsImage"
                    src={
                      rnd.imageURL &&
                      !rnd.imageURL.includes("https://avataaars.io/")
                        ? rnd.imageURL
                        : "https://rethink-competitions.s3.amazonaws.com/1665134509262_roundicon.png"
                    }
                  />
                  {rnd?.submissionsSettings?.brand?.logo ? (
                    <Avatar
                      className="participantResourcesAvatarsImage"
                      src={rnd?.submissionsSettings?.brand?.logo}
                    />
                  ) : null}
                </div>
                <div className="participantResourcesTextbox">
                  <strong className="participantResourcesRoundName">
                    {rnd?.roundName}
                  </strong>
                  {getCardColor(rnd) === "green" ? (
                    <span className="participantResourcesRoundStatus">
                      Live
                    </span>
                  ) : getCardColor(rnd) === "black" ? (
                    <span className="participantResourcesRoundStatusConcluded">
                      Concluded
                    </span>
                  ) : (
                    <span className="participantResourcesRoundStatusConcluded">
                      Draft
                    </span>
                  )}
                </div>
              </div>
            }
            key={`${i + 1}`}
          >
            {rnd?.submissionsSettings?.resources
              ?.filter((rsc) => !rsc?.isHidden)
              ?.map((rsc) =>
                rsc?.type === "FILE" ? (
                  <FileResource data={rsc} />
                ) : rsc?.type === "LINK" ? (
                  <LinkResource data={rsc} />
                ) : rsc?.type === "AUDIO" ? (
                  <AudioResource data={rsc} />
                ) : rsc?.type === "VIDEO" ? (
                  <VideoResource data={rsc} />
                ) : null
              )}
            {/* <ResourceDetails
              from="PARTICIPANT"
              resources={rnd?.submissionsSettings?.resources}
            /> */}
          </Collapse.Panel>
        ))}
      </Collapse>
    </div>
  );
};

export default ResourcesForParticipant;
