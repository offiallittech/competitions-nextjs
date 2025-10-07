import {
  Button,
  Checkbox,
  DatePicker,
  Image,
  Input,
  Popconfirm,
  Select,
  Typography,
} from "antd";
import AppModal from "../../../AppModal";
import { useState } from "react";
import AppCustomPicker from "../../../AppCustomPicker";
import AppUploadBox from "../../../AppUploadBox";
import {
  ArrowDownIcon,
  DeleteIcon,
  EditPencilIcon,
  FileNewIcon,
  LinkIcon,
  UploadFileIcon,
} from "../../../../utility/iconsLibrary";
import { compareObjects, isValidURL } from "../../../../utility/common";
import moment from "moment";

const ExperienceModal = ({ isVisible, onClose, experiences, onSubmit }) => {
  const [addExp, setAddExp] = useState(false);
  const [openUploadResource, setOpenUploadResource] = useState(false);
  const [data, setData] = useState({
    logo: "",
    company_name: "",
    position: "",
    currentlyGoing: false,
    duration: {
      startDate: "",
      endDate: "",
    },
    location: "",
    working_type: "",
    certificate: {
      type: "",
      file_name: "",
      file_link: "",
    },
  });
  const [link, setLink] = useState("");
  const [editData, setEditData] = useState(null);

  const indianCities = [
    { label: "Mumbai", value: "Mumbai" },
    { label: "Delhi", value: "Delhi" },
    { label: "Bangalore", value: "Bangalore" },
    { label: "Kolkata", value: "Kolkata" },
    { label: "Chennai", value: "Chennai" },
    { label: "Hyderabad", value: "Hyderabad" },
    { label: "Pune", value: "Pune" },
    { label: "Ahmedabad", value: "Ahmedabad" },
    { label: "Surat", value: "Surat" },
    { label: "Jaipur", value: "Jaipur" },
    { label: "Lucknow", value: "Lucknow" },
    { label: "Kanpur", value: "Kanpur" },
    { label: "Nagpur", value: "Nagpur" },
    { label: "Visakhapatnam", value: "Visakhapatnam" },
    { label: "Indore", value: "Indore" },
    { label: "Thane", value: "Thane" },
    { label: "Bhopal", value: "Bhopal" },
    { label: "Patna", value: "Patna" },
    { label: "Vadodara", value: "Vadodara" },
    { label: "Ghaziabad", value: "Ghaziabad" },
    { label: "Ludhiana", value: "Ludhiana" },
    { label: "Coimbatore", value: "Coimbatore" },
    { label: "Agra", value: "Agra" },
    { label: "Madurai", value: "Madurai" },
    { label: "Nashik", value: "Nashik" },
    { label: "Vijayawada", value: "Vijayawada" },
    { label: "Faridabad", value: "Faridabad" },
    { label: "Meerut", value: "Meerut" },
    { label: "Rajkot", value: "Rajkot" },
    { label: "Varanasi", value: "Varanasi" },
    { label: "Srinagar", value: "Srinagar" },
    { label: "Aurangabad", value: "Aurangabad" },
    { label: "Dhanbad", value: "Dhanbad" },
    { label: "Amritsar", value: "Amritsar" },
    { label: "Navi Mumbai", value: "Navi Mumbai" },
    { label: "Allahabad", value: "Allahabad" },
    { label: "Ranchi", value: "Ranchi" },
    { label: "Howrah", value: "Howrah" },
    { label: "Jabalpur", value: "Jabalpur" },
    { label: "Gwalior", value: "Gwalior" },
    { label: "Vijayawada", value: "Vijayawada" },
    { label: "Jodhpur", value: "Jodhpur" },
    { label: "Raipur", value: "Raipur" },
    { label: "Kota", value: "Kota" },
    { label: "Guwahati", value: "Guwahati" },
    { label: "Chandigarh", value: "Chandigarh" },
    { label: "Thiruvananthapuram", value: "Thiruvananthapuram" },
    { label: "Solapur", value: "Solapur" },
    { label: "Hubli-Dharwad", value: "Hubli-Dharwad" },
    { label: "Tiruchirappalli", value: "Tiruchirappalli" },
    { label: "Bareilly", value: "Bareilly" },
    { label: "Moradabad", value: "Moradabad" },
    { label: "Mysore", value: "Mysore" },
    { label: "Tiruppur", value: "Tiruppur" },
    { label: "Gurgaon", value: "Gurgaon" },
    { label: "Aligarh", value: "Aligarh" },
    { label: "Jalandhar", value: "Jalandhar" },
    { label: "Bhubaneswar", value: "Bhubaneswar" },
    { label: "Salem", value: "Salem" },
    { label: "Warangal", value: "Warangal" },
    { label: "Guntur", value: "Guntur" },
    { label: "Saharanpur", value: "Saharanpur" },
    { label: "Gorakhpur", value: "Gorakhpur" },
    { label: "Bhiwandi", value: "Bhiwandi" },
    { label: "Kochi (Cochin)", value: "Kochi (Cochin)" },
    { label: "Jammu", value: "Jammu" },
    { label: "Jamshedpur", value: "Jamshedpur" },
    { label: "Mangalore", value: "Mangalore" },
    { label: "Kollam", value: "Kollam" },
    { label: "Noida", value: "Noida" },
    { label: "Firozabad", value: "Firozabad" },
    { label: "Bhilai", value: "Bhilai" },
    { label: "Cuttack", value: "Cuttack" },
    { label: "Ajmer", value: "Ajmer" },
    { label: "Jamnagar", value: "Jamnagar" },
    { label: "Bhavnagar", value: "Bhavnagar" },
    { label: "Udaipur", value: "Udaipur" },
    { label: "Amravati", value: "Amravati" },
    { label: "Malegaon", value: "Malegaon" },
    { label: "Kolhapur", value: "Kolhapur" },
    { label: "Akola", value: "Akola" },
    { label: "Ujjain", value: "Ujjain" },
    { label: "Gulbarga", value: "Gulbarga" },
    { label: "Siliguri", value: "Siliguri" },
    { label: "Jhansi", value: "Jhansi" },
    { label: "Ulhasnagar", value: "Ulhasnagar" },
    { label: "Nellore", value: "Nellore" },
    { label: "Jammu", value: "Jammu" },
    { label: "Sangli-Miraj & Kupwad", value: "Sangli-Miraj & Kupwad" },
    { label: "Belgaum", value: "Belgaum" },
    { label: "Jamnagar", value: "Jamnagar" },
    { label: "Ambattur", value: "Ambattur" },
    { label: "Rourkela", value: "Rourkela" },
    { label: "Kota", value: "Kota" },
    { label: "Raichur", value: "Raichur" },
    { label: "Jalgaon", value: "Jalgaon" },
    { label: "Malegaon", value: "Malegaon" },
    { label: "Bhagalpur", value: "Bhagalpur" },
    { label: "Jhansi", value: "Jhansi" },
    { label: "Mathura", value: "Mathura" },
  ];

  const disabledDate = (current) => {
    return (
      (current && current > moment().endOf("month")) ||
      (current && current > moment(data.duration.endDate))
    );
  };

  const disabledEndDate = (current) => {
    return (
      (current && current < moment(data.duration.startDate)) ||
      (current && current > moment().endOf("month"))
    );
  };

  return (
    <AppModal
      className={`profileExperiencesModal ${
        !addExp && !experiences?.length ? "emptyState" : ""
      }`}
      isVisible={isVisible}
      onCancel={onClose}
      destroyOnClose={true}
    >
      <div className="profileExperiencesModalContainer">
        {addExp || !!experiences?.length ? (
          <div
            className={`profileExperiencesModalHeader ${
              !experiences?.length ? "" : "previewHeader"
            }`}
          >
            <div className="titleWrap">
              <Image
                src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713369154001_case.png"
                preview={false}
              />
              <strong className="title">Add your Experience</strong>
            </div>
            <p>Highlight your previous Experiences and Certifications</p>
          </div>
        ) : null}
        {!addExp ? (
          !experiences?.length ? (
            <div className="profileExperiencesModalEmptyState">
              <div className="imageHolder">
                <Image
                  src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713369154001_case.png"
                  preview={false}
                />
              </div>
              <strong className="title">Add your Experiences</strong>
              <p>Highlight your previous Experiences and Certifications</p>
              <Button
                className="buttonExperiences"
                type="primary"
                onClick={() => {
                  const initialState = {
                    logo: "",
                    company_name: "",
                    position: "",
                    currentlyGoing: false,
                    duration: {
                      startDate: "",
                      endDate: "",
                    },
                    location: "",
                    working_type: "",
                    certificate: {
                      type: "",
                      file_name: "",
                      file_link: "",
                    },
                  };
                  setEditData(null);
                  setData(initialState);
                  setAddExp(true);
                }}
              >
                + Add an Experience
              </Button>
            </div>
          ) : (
            <div className="profileExperiencesModalPreview">
              <div className="buttonHolder">
                <Button
                  className="buttonAdd"
                  type="primary"
                  onClick={() => {
                    const initialState = {
                      logo: "",
                      company_name: "",
                      position: "",
                      currentlyGoing: false,
                      duration: {
                        startDate: "",
                        endDate: "",
                      },
                      location: "",
                      working_type: "",
                      certificate: {
                        type: "",
                        file_name: "",
                        file_link: "",
                      },
                    };
                    setEditData(null);
                    setData(initialState);
                    setAddExp(true);
                  }}
                >
                  + Add Another
                </Button>
              </div>
              <div className="profileExperiencesList">
                {experiences?.map((exp) => (
                  <div className="profileExperienceBox full">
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
                    <div
                      className="editButton"
                      onClick={() => {
                        setEditData(exp);
                        setData(exp);
                        setAddExp(true);
                      }}
                    >
                      <EditPencilIcon />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        ) : (
          <div className="profileExperiencesModalContent">
            <span className="labelRequired">* indicates Required</span>
            <div className="profileExperiencesModalForm">
              <div className="profileExperiencesModalFormRow profileExperiencesUploadField">
                <AppCustomPicker
                  defaultValue={{ url: data?.logo, type: "LINK", emoji: null }}
                  onImageSelected={(e) =>
                    setData((prev) => ({ ...prev, logo: e?.url }))
                  }
                  showClearButton={false}
                  imageOnly={true}
                />
                <Input
                  placeholder="Company/Course Name*"
                  value={data?.company_name}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      company_name: e?.target?.value,
                    }))
                  }
                />
              </div>
              <div className="profileExperiencesModalFormRow">
                <label className="textLabel">Your Position Title*</label>
                <Input
                  placeholder="Ex: Media Manager"
                  value={data?.position}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      position: e?.target?.value,
                    }))
                  }
                />
              </div>
              <div className="profileExperiencesModalFormRow">
                <div className="currentlyOngoing">
                  <Checkbox
                    checked={data?.currentlyGoing}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        currentlyGoing: e?.target?.checked,
                        duration: {
                          ...prev?.duration,
                          endDate: null,
                        },
                      }))
                    }
                  />{" "}
                  <span className="text">Currently Ongoing</span>
                </div>
                <div className="datePickersWrap">
                  <DatePicker
                    format={"MMM, YYYY"}
                    picker="month"
                    placeholder="Start Date*"
                    disabledDate={disabledDate}
                    value={
                      data?.duration?.startDate
                        ? moment(data?.duration?.startDate)
                        : null
                    }
                    suffixIcon={<ArrowDownIcon />}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        duration: {
                          ...prev?.duration,
                          startDate: moment(e)?.toISOString(),
                        },
                      }))
                    }
                  />
                  <DatePicker
                    placeholder={
                      !data?.currentlyGoing ? "End Date*" : "Present"
                    }
                    picker="month"
                    disabledDate={disabledEndDate}
                    disabled={
                      data?.currentlyGoing || !data?.duration?.startDate
                    }
                    format={"MMM, YYYY"}
                    value={
                      data?.duration?.endDate
                        ? moment(data?.duration?.endDate)
                        : null
                    }
                    suffixIcon={<ArrowDownIcon />}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        duration: {
                          ...prev?.duration,
                          endDate: moment(e).toISOString(),
                        },
                      }))
                    }
                  />
                </div>
              </div>
              <div className="profileExperiencesModalFormRow">
                <label className="textLabel">Location</label>
                {/* <Input
                  placeholder={"Ex: Bangalore, India"}
                  value={data?.location}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      location: e?.target?.value,
                    }))
                  }
                /> */}
                <Select
                  showSearch={true}
                  options={indianCities}
                  placeholder={"Ex: Bangalore, India"}
                  value={data?.location ? data?.location : null}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      location: e,
                    }))
                  }
                />
                <ul className="radioOptions">
                  <li>
                    <Checkbox
                      checked={data?.working_type === "ON_GROUND"}
                      onChange={() =>
                        setData((prev) => ({
                          ...prev,
                          working_type: "ON_GROUND",
                        }))
                      }
                    />{" "}
                    <span className="radioLabel">On Ground</span>
                  </li>
                  <li>
                    <Checkbox
                      checked={data?.working_type === "REMOTE"}
                      onChange={() =>
                        setData((prev) => ({
                          ...prev,
                          working_type: "REMOTE",
                        }))
                      }
                    />{" "}
                    <span className="radioLabel">Remote</span>
                  </li>
                  <li>
                    <Checkbox
                      checked={data?.working_type === "HYBRID"}
                      onChange={() =>
                        setData((prev) => ({
                          ...prev,
                          working_type: "HYBRID",
                        }))
                      }
                    />{" "}
                    <span className="radioLabel">Hybrid</span>
                  </li>
                </ul>
              </div>
              <div className="profileExperiencesModalPortfolio">
                <label className="textLabel">Certificate/Portfolio</label>
                {!data?.certificate?.file_link ? (
                  <div className="profileExperiencesModalResourceContent">
                    <div className="profileExperiencesModalResource">
                      <div className="roundSubmissionsModalResourceButtons">
                        <Button
                          onClick={() => setOpenUploadResource(true)}
                          icon={<LinkIcon />}
                        >
                          Attach a Link
                        </Button>
                        <AppUploadBox
                          fileSize={250}
                          maxCount={1}
                          accept={[".jpg", ".mp4", ".png", ".pdf"]}
                          setImageUploaded={(file) => {
                            setData((prev) => ({
                              ...prev,
                              certificate: {
                                type: "FILE",
                                file_name: file?.fileName,
                                file_link: file?.result?.location,
                              },
                            }));
                          }}
                        >
                          <Button
                            icon={<UploadFileIcon />}
                            onClick={() => setOpenUploadResource(false)}
                          >
                            Upload a file
                          </Button>
                        </AppUploadBox>
                      </div>
                      <Typography.Text className="textInfo">
                        Validate your Experience
                      </Typography.Text>
                    </div>

                    {openUploadResource ? (
                      <>
                        <div className="linkAttachField">
                          <LinkIcon />
                          <Input
                            placeholder="Enter Link here..."
                            value={link}
                            onChange={(e) => setLink(e.target.value)}
                          />
                          {link ? (
                            <Button
                              className="buttonAdd"
                              disabled={!isValidURL(link)}
                              onClick={() => {
                                setData((prev) => ({
                                  ...prev,
                                  certificate: {
                                    type: "LINK",
                                    file_link: link,
                                  },
                                }));
                              }}
                            >
                              Add
                            </Button>
                          ) : null}
                        </div>
                        {link && !isValidURL(link) ? (
                          <span className="errorMessage">
                            Attach a valid link
                          </span>
                        ) : null}
                      </>
                    ) : null}
                  </div>
                ) : (
                  <div className="attachmentFieldAdded">
                    {data?.certificate?.type === "LINK" ? (
                      <LinkIcon />
                    ) : (
                      <FileNewIcon />
                    )}
                    {data?.certificate?.type === "LINK" ? (
                      <span className="attachmentTitle">
                        {data?.certificate?.file_link}
                      </span>
                    ) : (
                      <span className="attachmentTitle">
                        {data?.certificate?.file_name}
                      </span>
                    )}
                    <span
                      className="deleteButton"
                      onClick={() => {
                        setLink("");
                        setOpenUploadResource(false);
                        setData((prev) => ({
                          ...prev,
                          certificate: {
                            type: "",
                            file_link: "",
                            file_name: "",
                          },
                        }));
                      }}
                    >
                      <DeleteIcon />
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        {addExp ? (
          <div className="profileExperiencesModalFooter">
            {editData ? (
              <Popconfirm
                title={
                  "Are you sure? This experience will not be showcased on your profile."
                }
                onConfirm={() => {
                  onSubmit(experiences?.filter((it) => it?._id !== data?._id));
                  onClose();
                }}
              >
                <span className="deleteButton">
                  {" "}
                  <DeleteIcon />{" "}
                </span>
              </Popconfirm>
            ) : null}
            <Button type="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="primary"
              onClick={() => {
                if (editData)
                  onSubmit(
                    experiences?.map((it) =>
                      it?._id === data?._id ? data : it
                    )
                  );
                else onSubmit([...(experiences || []), data]);
                setAddExp(false);
                // onClose();
              }}
              disabled={
                !editData
                  ? !data?.company_name ||
                    !data?.position ||
                    !data?.working_type ||
                    (!data?.duration?.endDate && !data?.currentlyGoing) ||
                    !data?.duration?.startDate
                  : compareObjects(editData, data)
              }
            >
              {editData ? "Update" : "Save"}
            </Button>
          </div>
        ) : null}
      </div>
    </AppModal>
  );
};

export default ExperienceModal;
