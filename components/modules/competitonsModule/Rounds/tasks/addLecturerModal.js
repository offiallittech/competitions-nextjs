import { useEffect, useState } from "react";
import AppCustomPicker from "../../../../AppCustomPicker";
import AppModal from "../../../../AppModal";
import { Button, Input } from "antd";
import { ErrorNewIcon, LinkIcon } from "../../../../../utility/iconsLibrary";
import { isValidEmail, isValidURL } from "../../../../../utility/common";

const AddLecturerModal = ({ name = "", isVisible, onCancel, onSave }) => {
  const [validEmail, setValidEmail] = useState(true);
  const [validLink, setValidLink] = useState(true);
  const [lecturer, setLecturer] = useState({
    imageURL: "",
    email: "",
    firstName: "",
    lastName: "",
    profileURL: "",
    description: "",
  });
  useEffect(() => {
    const names = name?.split(" ");
    setLecturer((prev) => ({
      ...prev,
      firstName: names[0],
      lastName: names[1],
    }));
  }, [name]);

  return (
    <AppModal
      className="addBrandModal lecturerDetailsModal"
      isVisible={isVisible}
      onCancel={onCancel}
      destroyOnClose={true}
    >
      <div className="addBrandModalContent">
        <div className="addBrandModalHeder">
          <strong className="addBrandModalTitle">lecturer Details</strong>
        </div>
        <div className="addBrandModalForm">
          <div className="imageFileWrap">
            <AppCustomPicker
              defaultValue={{
                url: lecturer?.imageURL,
                type: "LINK",
                emoji: null,
              }}
              onImageSelected={(e) =>
                setLecturer((prev) => ({ ...prev, imageURL: e?.url }))
              }
              showClearButton={false}
              imageOnly={true}
            />
            <Input
              placeholder="Email*"
              value={lecturer?.email}
              onChange={(e) => {
                if (!e.target.value) setValidEmail(false);
                setLecturer((prev) => ({ ...prev, email: e?.target?.value }));
              }}
              onBlur={(e) => {
                if (isValidEmail(e.target.value)) setValidEmail(true);
                else setValidEmail(false);
              }}
            />
            {!validEmail && lecturer?.email ? (
              <span className="error-message">
                <ErrorNewIcon /> Please enter a valid email!
              </span>
            ) : null}
          </div>
          <Input
            placeholder="First Name*"
            value={lecturer?.firstName}
            onChange={(e) =>
              setLecturer((prev) => ({ ...prev, firstName: e?.target?.value }))
            }
          />
          <Input
            placeholder="Last Name"
            value={lecturer?.lastName}
            onChange={(e) =>
              setLecturer((prev) => ({ ...prev, lastName: e?.target?.value }))
            }
          />
          <div className="linkField">
            <LinkIcon className="linkIcon" />
            <Input
              placeholder="Link to Profile*"
              value={lecturer?.profileURL}
              onChange={(e) => {
                if (isValidURL(e.target.value)) setValidLink(true);
                else setValidLink(false);
                setLecturer((prev) => ({
                  ...prev,
                  profileURL: e?.target?.value,
                }));
              }}
            />

            {!validLink && lecturer?.profileURL ? (
              <span className="error-message">
                <ErrorNewIcon /> Please enter a valid URL!
              </span>
            ) : null}
          </div>
          <textarea
            className="ant-input"
            placeholder="Add a description within 60 words here..."
            value={lecturer?.description}
            onChange={(e) => {
              const newValue = e.target.value;
              const words = newValue.trim().split(" ");

              if (words?.length <= 60)
                setLecturer((prev) => ({
                  ...prev,
                  description: e?.target?.value,
                }));
            }}
          />
        </div>
        <div className="addBrandModalFooter">
          <Button type="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="primary"
            onClick={() => onSave(lecturer)}
            disabled={
              !lecturer?.email ||
              !lecturer?.firstName ||
              !lecturer?.profileURL ||
              !validEmail ||
              !validLink
            }
          >
            Save
          </Button>
        </div>
      </div>
    </AppModal>
  );
};

export default AddLecturerModal;
