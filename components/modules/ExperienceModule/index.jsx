import { Button, Image } from "antd";
import { useState } from "react";
import ExperienceModal from "./ExperienceModal";
import moment from "moment";
import {
  ArrowLinkLongIcon,
  EditPencilIcon,
} from "../../../utility/iconsLibrary";

const MyExperience = ({ readOnly, experiences, editable, onSubmit }) => {
  const [experienceModal, setExperienceModal] = useState(false);

  return (
    <div className="profileExperiencesBlock">
      {!experiences?.length ? (
        editable ? (
          <div className="profileExperiencesEmptyState">
            <div className="profileExperiencesEmptyStateHead">
              <img
                src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713369154001_case.png"
                alt="Experience Icon"
              />
              <strong className="title">Experience</strong>
            </div>
            <div className="profileExperiencesEmptyStateTextbox">
              <p>Highlight your previous Experiences and Certifications</p>
              {!readOnly ? (
                <Button
                  type="primary"
                  className="buttonExperience"
                  onClick={() => setExperienceModal(true)}
                >
                  Add Experience
                </Button>
              ) : null}
            </div>
          </div>
        ) : null
      ) : (
        <div className="profileExperiencesListings">
          <div className="profileExperiencesListHead">
            <img
              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713369154001_case.png"
              alt="Experience Icon"
            />
            <strong className="title">Experience</strong>
            {editable ? (
              <span
                className="buttonEdit"
                onClick={() => setExperienceModal(true)}
              >
                <EditPencilIcon />
              </span>
            ) : null}
          </div>
          <div className="profileExperiencesList">
            {experiences?.map((exp) => (
              <div className="profileExperienceBox">
                {exp?.certificate?.file_link ? (
                  <span
                    className="linkView"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(
                        exp?.certificate?.file_link?.startsWith("http")
                          ? exp?.certificate?.file_link
                          : `https://${exp?.certificate?.file_link}`,
                        "_blank"
                      );
                    }}
                  >
                    <ArrowLinkLongIcon />
                  </span>
                ) : null}
                <div
                  className={`image ${
                    exp?.logo?.includes(".png") ? "pngItem" : ""
                  }`}
                >
                  <Image
                    src={
                      exp?.logo
                        ? exp?.logo
                        : "https://rethink-competitions.s3.amazonaws.com/1713344042912_Group_239065.png"
                    }
                    preview={false}
                  />
                </div>
                <div className="textbox">
                  <strong className="title">{exp?.position}</strong>
                  <div className="conpanyInfo">
                    <strong className="companyName">
                      {exp?.company_name}.
                    </strong>{" "}
                    {exp?.location}
                  </div>
                  <div className="duration">
                    {moment(exp?.duration?.startDate).format("MMM, YYYY")} -{" "}
                    {exp?.currentlyGoing
                      ? "Present"
                      : moment(exp?.duration?.endDate).format("MMM, YYYY")}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <ExperienceModal
        key={experienceModal}
        isVisible={experienceModal}
        onClose={() => setExperienceModal(false)}
        experiences={experiences}
        onSubmit={onSubmit}
      />
    </div>
  );
};

export default MyExperience;
