import { Button } from "antd";
import { useRouter } from "next/router";
import {
  ArrowRoundDownIcon,
  IconGlobeIcon,
  TextFormatIcon,
  TextModeIcon,
  TextMonthIcon,
  VideoPlayIcon,
} from "../../../utility/iconsLibrary";

const BannerModal = () => {
  const router = useRouter();
  return (
    <div className="announcementsModalContent">
      <div className="bg-announcementsModal">
        <img
          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1706030491257_bgpopup.png"
          alt=""
        />
      </div>
      <div className="lit-logo">
        <img
          src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1706029068510_litlogo.png"
          alt=""
        />
      </div>
      <div className="announcementsModalTitleBox">
        <div className="textPrimary">
          Learn how to be a <ArrowRoundDownIcon />
        </div>
        <div className="announcementsModalTitle">
          Creator{" "}
          <span className="plus">
            <img
              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1706029798000_plus.png"
              alt=""
            />
          </span>{" "}
          Marketer
        </div>
        <div className="textPrimary bottom">
          <ArrowRoundDownIcon /> By being a
        </div>
      </div>
      <div className="announcementsModalListBlock">
        <div className="textPrimary small">For...</div>
        <div className="announcementsModalList">
          <span className="text">
            Growing Creators & Marketing Professionals
          </span>{" "}
          | <span className="text">Aspiring Creators & Marketers</span> |{" "}
          <span className="text">Career Transitioners</span>
        </div>
      </div>
      <div className="announcementsModalButtons">
        {/* <Button className="buttonPlay">
          <VideoPlayIcon /> Watch Video
        </Button> */}
        <Button
          className="buttonApply"
          onClick={() =>
            window.open("https://www.litschool.in/apply", "_blank")
          }
        >
          Apply Now
        </Button>
      </div>
      <div className="announcementsModalBlock">
        <div className="announcementsModalBoxes">
          <div className="announcementsModalBox">
            <span className="announcementsModalBoxTag">
              <TextMonthIcon />
            </span>
            <div className="announcementsModalBoxPoints">06+02</div>
            <div className="announcementsModalBoxText">
              include 2 months Internship
            </div>
          </div>
          <div className="announcementsModalBox alignRight">
            <span className="announcementsModalBoxTag">
              <TextModeIcon />
            </span>
            <div className="announcementsModalBoxPoints">OFFLINE</div>
            <div className="announcementsModalBoxText">
              Jayanager, Banglore Campus
            </div>
          </div>
          <div className="announcementsModalBox rotateBox">
            <span className="announcementsModalBoxTag">
              <TextFormatIcon />
            </span>
            <div className="announcementsModalBoxPoints">HANDS-ON</div>
            <div className="announcementsModalBoxText">Tools & Practise</div>
          </div>
        </div>
        <div className="announcementsModalBlockImage">
          <img
            src="https://rethink-competitions.s3.amazonaws.com/1706032611420_image.png"
            alt=""
          />
        </div>
      </div>
      <div className="announcementsModalFooter">
        <div className="announcementsModalFooterText hidden">
          Next Cohort Starts on <strong>12th Feb, 2024</strong>
        </div>
        <div className="announcementsModalFooterText">
          Learn More at <IconGlobeIcon />
          <u onClick={() => window.open("https://www.litschool.in/", "_blank")}>
            <strong>litschool.in</strong>
          </u>
        </div>
      </div>
    </div>
  );
};
export default BannerModal;
