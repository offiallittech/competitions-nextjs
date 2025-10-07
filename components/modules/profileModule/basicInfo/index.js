import {
  Avatar,
  Button,
  DatePicker,
  Form,
  Input,
  Radio,
  Select,
  Table,
  Typography,
} from "antd";
import moment from "moment";
import React, { useEffect, useState } from "react";
import Api from "../../../../services";
import { capitalize } from "../../../../utility/common";
import { AGE_LIMIT } from "../../../../utility/config";
import {
  CalendarIcon,
  CheckedGreenIcon,
  CrossCircleIcon,
  EditPencilIcon,
  HatIcon,
  MailIcon,
} from "../../../../utility/iconsLibrary";
import FormField from "../../../FormField";
import AppSelect from "../../../AppSelect";
import { notify } from "../../../../Redux/Actions";

import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { useDispatch } from "react-redux";
import { auth } from "../../../../services/firebase.config";
import OtpVerificationModal from "../../OtpVerificationModal";

const BasicInfo = ({ editable, user, setUpdateUser, form }) => {
  const dispatch = useDispatch();
  const [instituteOptions, setInstituteOptions] = useState([]);
  const [institutes, setInstitutes] = useState([]);
  const [selectedInstitute, setSelectedInstitute] = useState(user?.institute);

  const [isVerifiedLoading, setIsVerifiedLoading] = useState(false);
  const [isPhoneUnique, setIsPhoneUnique] = useState(false);

  useEffect(() => {
    async function fetchInstitutesData() {
      try {
        const response = await Api.get(`/institute/cgirhpyvay`);
        if (response.code && response.result && response.result.length) {
          const instituteOptions = response.result.map((i) => ({
            label: i.instituteName?.split("(Id")[0],
            value: i.code,
            isActive: i?.isActive,
          }));

          setInstitutes(instituteOptions);
          setInstituteOptions(instituteOptions);
        } else {
          throw new Error(response.message);
        }
      } catch (error) {
        console.log(error);
      }
    }

    fetchInstitutesData();
  }, []);

  const [otp, setOtp] = useState();
  const [countries, setCountries] = useState();
  const [selectedCode, setSelectedCode] = useState(
    user?.phoneNumber?.code || "+91"
  );
  const [phone, setPhone] = useState();
  const [otpVerified, setOtpVerified] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (user?.isPhoneVerified) {
      setOtpVerified(true);
    }
  }, [user]);

  const getCountries = async () => {
    try {
      const res = await Api.get("/countries/all");
      if (res.code && res.result) {
        setCountries(res.result);
      }
    } catch (error) {
      console.error("Countries fetch error: " + error);
    }
  };

  useEffect(() => {
    getCountries();
  }, []);

  const generateRecaptcha = () => {
    window.recaptchaVerifier = new RecaptchaVerifier(
      auth,
      "recaptcha-container",
      {
        size: "invisible",
        callback: (response) => {
          // reCAPTCHA solved, allow signInWithPhoneNumber.
        },
      }
    );
  };

  // const checkIfPhoneIsTaken = async (otpReq = false) => {
  //   // setIsVerifiedLoading(true);
  //   const response = await Api.post("/user/checkPhone", {
  //     phone: phone,
  //     phoneCode: selectedCode ? selectedCode : "+91",
  //     email: user?.email,
  //   });
  //   if (!response?.result && response?.code) {
  //     setIsPhoneUnique(true);
  //     // if (otpReq) {
  //     //   requestOtp(`${selectedCode ? selectedCode : "+91"} ${phone}`);
  //     // }
  //     // setIsVerifiedLoading(false);
  //   } else {
  //     setIsPhoneUnique(false);
  //     // setIsVerifiedLoading(false);
  //     dispatch(
  //       notify({
  //         type: "info",
  //         message: "This number is already taken by another user.",
  //       })
  //     );
  //   }
  // };

  const requestOtp = async (phoneNumber) => {
    setIsVerifiedLoading(true);
    if (!window.recaptchaVerifier) generateRecaptcha();
    let appVerifier = window.recaptchaVerifier;
    await signInWithPhoneNumber(auth, phoneNumber, appVerifier)
      .then((response) => {
        dispatch(
          notify({
            message: `OTP sent Successfully to ${phoneNumber}`,
            type: "success",
          })
        );
        window.confirmationResult = response;
        setIsVerifiedLoading(false);
        setOpen(true);
      })
      .catch((error) => {
        setIsVerifiedLoading(false);
        if (String(error)?.includes("invalid-phone-number")) {
          dispatch(
            notify({
              type: "error",
              message: "Invalid Phone Number",
            })
          );
        }
        console.log("ee", error);
      });
  };

  const verifyOtp = (otp) => {
    if (otp?.length === 6) {
      let confirmationResult = window.confirmationResult;
      confirmationResult
        .confirm(otp)
        .then((result) => {
          form.setFieldsValue({
            isPhoneVerified: true,
          });
          form.setFieldsValue({
            phoneCode: selectedCode || user?.phoneNumber?.code,
          });
          setOtpVerified(true);
          dispatch(
            notify({
              message: `OTP Verified successfully`,
              type: "success",
            })
          );
          setOtp("");
          setOpen(false);
        })
        .catch((error) => {
          setOtp("");
          dispatch(
            notify({
              message: `Wrong OTP`,
              type: "info",
            })
          );
        });
    }
  };

  const [filteredCountries, setFilteredCountries] = useState([]);

  const onCountrySearch = (value) => {
    if (value)
      setFilteredCountries(
        countries?.filter?.((country) => String(country?.code)?.includes(value))
      );
    else setFilteredCountries([]);
  };

  const [validPhone, setValidPhone] = useState(true);

  const { Column } = Table;
  const tableData = [
    // name
    {
      key: "1",
      title: <Typography.Text>Name</Typography.Text>,
      info: (
        <div className="basicInformationUserFields">
          {editable ? (
            <div className="basicInformationUserFieldsWrap">
              <FormField
                type="text"
                name="fName"
                placeholder={user?.fName || "First Name"}
              />
              <FormField
                type="text"
                name="lName"
                placeholder={user?.lName || "Last Name"}
              />
            </div>
          ) : (
            <Typography.Text>
              {user?.fName} {user?.lName}
            </Typography.Text>
          )}
        </div>
      ),
    },
    // email
    {
      key: "2",
      title: <Typography.Text>Email</Typography.Text>,
      info: (
        <div className="emailInfo">
          <div className="emailInfoWrap">
            <Typography.Text className="">
              <MailIcon className="emailIcon" />
              {user?.email}
            </Typography.Text>
            {/* {editable ? (
              <Button
                className="editButton"
                type="text"
                icon={<EditPencilIcon />}
                htmlType="button"
              />
            ) : ( */}
            <CheckedGreenIcon className="verifedIcon" />
            {/* )} */}
          </div>
        </div>
      ),
    },
    // institute
    {
      key: "3",
      title: (
        <Typography.Text className={`${user?.institute_name ? "bg-red" : ""}`}>
          Institute Name
        </Typography.Text>
      ),
      info: (
        <div className="basicInformationUserInstitute">
          {editable ? (
            <Form.Item name="institute_name">
              <Select
                disabled={true}
                value={selectedInstitute}
                name="institute_name"
                showArrow={false}
                showSearch={true}
                filterOption={false}
                placeholder={
                  user?.institute_name || "Institute/Organisation Name*"
                }
                onSearch={(value) => {
                  if (value) {
                    const newInstituteOptions = institutes.filter((i) =>
                      i.label?.toLowerCase().includes(value.toLowerCase())
                    );
                    setInstituteOptions([
                      ...newInstituteOptions,
                      {
                        isVerified: false,
                        label: value,
                        value,
                      },
                    ]);
                  } else {
                    setInstituteOptions([...institutes]);
                  }
                }}
                onSelect={(value) => {
                  setSelectedInstitute(value);
                }}
              >
                {(instituteOptions || []).map((option) => (
                  <Select.Option key={option.code} value={option.label}>
                    {option.label}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          ) : (
            <Typography.Text className="basicInformationUserInstituteWrap">
              <div className="basicInformationUserInstituteWrap_icon">
                <HatIcon className="hatIcon" />
              </div>
              <span className="basicInformationUserInstituteName">
                {" "}
                {user?.institute_name}
              </span>
              <CheckedGreenIcon className="verifedIcon" />
            </Typography.Text>
          )}
        </div>
      ),
    },
    // gender
    {
      key: "4",
      title: (
        <Typography.Text className={`${!user?.gender ? "text-error" : ""}`}>
          Gender
        </Typography.Text>
      ),
      info: (
        <div className="basicInformationUserGender">
          {editable ? (
            <Form.Item
              name="gender"
              label=" Gender"
              rules={[{ required: true }]}
              requiredMark={"optional"}
            >
              <Radio.Group
                defaultValue={user?.gender}
                options={[
                  { value: "male", label: "Male" },
                  { value: "female", label: "Female" },
                  { value: "other", label: "Other" },
                ]}
              />
            </Form.Item>
          ) : (
            <Typography.Text>{capitalize(user?.gender)}</Typography.Text>
          )}
        </div>
      ),
    },
    // dob
    {
      key: "5",
      title: (
        <Typography.Text className={`${!user?.dob ? "text-error" : ""}`}>
          D.O.B
        </Typography.Text>
      ),
      info: (
        <div className="basicInformationUserDate">
          {editable ? (
            <Form.Item name="dob" label="D.O.B">
              <DatePicker
                defaultPickerValue={moment().subtract(AGE_LIMIT, "years")}
                defaultValue={user?.dob ? moment(user?.dob) : null}
                format={["DD/MM/YYYY", "DD/MM/YY"]}
                placeholder={
                  user?.dob
                    ? moment(user?.dob).format("DD/MM/YYYY")
                    : "Not Filled"
                }
                disabledDate={(current) => {
                  return (
                    current.valueOf() > moment().subtract(AGE_LIMIT, "years")
                  );
                }}
              />
            </Form.Item>
          ) : (
            <Typography.Text>
              <CalendarIcon className="calendarIcon" />
              {user?.dob
                ? moment(user?.dob).format("DD MMM, YYYY")
                : "Not Filled"}
            </Typography.Text>
          )}
        </div>
      ),
    },
    // Phone
    {
      key: "6",
      title: (
        <Typography.Text
          className={`${
            !user?.phoneNumber?.code || !user?.phoneNumber?.number
              ? "text-error"
              : ""
          }`}
        >
          Mobile Number
        </Typography.Text>
      ),
      info: editable ? (
        <Form.Item name={"phone"}>
          <div
            className={`verifyNumberBlock ${
              otpVerified && "verifyNumberBlockDisabled"
            }`}
          >
            <Form.Item name={"phoneCode"}></Form.Item>
            <Form.Item name={"isPhoneVerified"}></Form.Item>
            <Select
              disabled={otpVerified}
              showArrow={false}
              showSearch={true}
              onSearch={onCountrySearch}
              filterOption={false}
              onSelect={(e) => {
                setSelectedCode(e);
                form.setFieldsValue({
                  phoneCode: e,
                });
              }}
              value={selectedCode}
              // defaultValue={
              //   user?.phoneNumber?.code ||
              //   countries?.find((country) => country.code === "+91")?.code
              // }
            >
              {!filteredCountries?.length
                ? countries?.map((option, idx) => (
                    <Select.Option key={idx} value={option.code}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <img
                          src={option.flagPng}
                          alt="Not found"
                          width={28}
                          height={18}
                        />
                        {/* <span>{option.name}</span> */}
                        <span>{option.code}</span>
                      </div>
                    </Select.Option>
                  ))
                : filteredCountries?.map((option, idx) => (
                    <Select.Option key={idx} value={option.code}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <img
                          src={option.flagPng}
                          alt="Not found"
                          width={28}
                          height={18}
                        />
                        {/* <span>{option.name}</span> */}
                        <span>{option.code}</span>
                      </div>
                    </Select.Option>
                  ))}
            </Select>

            <Input
              disabled={otpVerified}
              type="number"
              value={phone}
              placeholder={user?.phoneNumber?.number || "00000 00000"}
              onChange={(e) => {
                if (e.target.value.length < 10) setValidPhone(false);
                else if (e.target.value >= 10) setValidPhone(true);
                if (e?.target?.value?.length < 11) {
                  setPhone(e.target.value);
                  form.setFieldsValue({
                    phoneCode: selectedCode,
                  });
                }
              }}
              // onBlur={() => checkIfPhoneIsTaken()}
              // onPressEnter={() => checkIfPhoneIsTaken()}
            />
            {(user?.phoneNumber?.code !== selectedCode ||
              user?.phoneNumber?.number !== phone) &&
            !otpVerified ? (
              <>
                <button
                  // disabled={!isPhoneUnique || !validPhone}
                  disabled={!validPhone}
                  className="buttoNumberVerify"
                  onClick={(e) => {
                    e.preventDefault();
                    // checkIfPhoneIsTaken(true);
                    requestOtp(`${selectedCode}${phone}`);
                  }}
                >
                  {isVerifiedLoading ? (
                    <div className="loader-icon" />
                  ) : (
                    "verify"
                  )}
                </button>

                <div
                  onClick={() => {
                    setOtpVerified(true);
                    setPhone(user?.phoneNumber?.phone);
                  }}
                >
                  <CrossCircleIcon />
                </div>
              </>
            ) : (
              <>
                {otpVerified && (
                  <button
                    className="buttonPhoneEdit"
                    onClick={(e) => {
                      e.preventDefault();
                      setOtpVerified(false);
                    }}
                  >
                    <EditPencilIcon />
                  </button>
                )}
                <CheckedGreenIcon className="verifiedIcon" />
              </>
            )}
            {/* {editable && !otpVerified && } */}
            {/* <CheckedGreenIcon className="verifiedIcon" /> */}
          </div>
          {!validPhone && editable && !otpVerified && (
            <span className="phoneNumerValitionError">
              Your Phone no. needs to consist of a minimum of 10 digits
            </span>
          )}
        </Form.Item>
      ) : (
        // <div className="verifyNumberBlock">{user?.phoneNo}</div>
        <Typography.Text className="basicInformationUserInstituteWrap">
          <span className="basicInformationUserInstituteName">
            {"  "}
            {user?.phoneNumber?.code} {user?.phoneNumber?.number}
          </span>
          {user?.isPhoneVerified && (
            <CheckedGreenIcon className="verifedIcon is_static" />
          )}
        </Typography.Text>
      ),
    },
    // profession
    // {
    //   key: "6",
    //   title: "I am a",
    //   info: (
    //     <div className="basicInformationUserProfession">
    //       {editable ? (
    //         <Form.Item name="profession">
    //           <Radio.Group className="radioOptionsGroup" options={profession} />
    //         </Form.Item>
    //       ) : (
    //         <Typography.Text>
    //           {capitalize(user?.professionType)}
    //         </Typography.Text>
    //       )}
    //     </div>
    //   ),
    // },
  ];

  return (
    <div className="basicInformationContent">
      <Form form={form}>
        <Table
          className="basicInformationTable"
          dataSource={tableData}
          pagination={false}
        >
          <Column dataIndex="title" key="title" />
          <Column dataIndex="info" key="info" />
        </Table>
      </Form>
      {/* <div className="basicInformationContentID">
        <Typography.Title level={5}>ID Card</Typography.Title>
        {editable ? (
          <div className="basicInformationContentIDImage">
            <DragNDrop>
              <>
                <p className="ant-upload-drag-icon">
                  <UploadIcon />
                </p>
                <p className="ant-upload-hint">Upload</p>
              </>
            </DragNDrop>
          </div>
        ) : (
          <div className="basicInformationContentIDImage">
            <Image
              width={215}
              height={140}
              // className="ml-48"
              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1658755590013_image_1.png"
              alt=""
              preview={false}
            />
          </div>
        )}
      </div> */}
      <div id="recaptcha-container"></div>
      <OtpVerificationModal
        open={open}
        setOpen={setOpen}
        otp={otp}
        setOtp={setOtp}
        verifyOtp={verifyOtp}
        phoneCode={selectedCode}
        phone={phone}
        requestOtp={requestOtp}
      />
    </div>
  );
};

export default BasicInfo;
