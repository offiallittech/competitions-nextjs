import { Button } from "antd";
import { useEffect, useState } from "react";
import AppModal from "../AppModal";
import BannerModal from "./BannerModal";
import { InfoCircleOrangeIcon } from "../../utility/iconsLibrary";

const BannerComponent = () => {
  const [open, setOpen] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    function handleScroll() {
      const element = document.querySelector(".participantsDashboardTabs .ant-tabs-content-holder");
      if (element.scrollTop > 1) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }

    const element = document.querySelector(".participantsDashboardTabs .ant-tabs-content-holder");
    element.addEventListener("scroll", handleScroll);

    return () => {
      element.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div class={`announcementsBar ${isScrolled ? "hiddenBar" : ""}`}>
      <div class="icon-img01">
        <img
          src="https://rethink-competitions.s3.amazonaws.com/1706026832344_image01.png"
          alt="Image Description"
        />
      </div>
      <div className="announcementsBarContainer">
        <div className="announcementsBarTextbox">
          <div className="announcementsBarTitle">Next Gen MARKETERS</div>
          <div className="announcementsBarText">
            Can’t be Taught by Old Generation Methods!
          </div>
        </div>
        <div class="icon-img02">
          <img
            src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1706027178777_image02.png"
            alt="Image Description"
          />
        </div>
      </div>
      <Button className="announcementsBarButton" onClick={() => setOpen(true)}>
        <InfoCircleOrangeIcon /> Learn More
      </Button>
      <AppModal
        className="announcementsModal"
        isVisible={open}
        onCancel={() => setOpen(false)}
      >
        <BannerModal />
      </AppModal>
    </div>
  );
};

export default BannerComponent;
