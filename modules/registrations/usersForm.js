import { Button, Form, Input, Select, Typography } from "antd";
import _, { isBoolean } from "lodash";
import React, { useCallback, useEffect, useState } from "react";
import {
  CheckedGreenIcon,
  CrossIcon,
  EditPencilIcon,
} from "../../utility/iconsLibrary";
import { useDispatch } from "react-redux";
import Api from "../../services";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../../services/firebase.config";
import { notify } from "../../Redux/Actions";
import OtpVerificationModal from "../../components/modules/OtpVerificationModal";

const UsersForm = ({
  user,
  form,
  institutes,
  emailRule,
  instituteRule,
  phoneRules,
  containerUser,
  setContainerUser,
  membersLength,
  index,
  // setVerificationModal,
  otpVerified,
  setOtpVerified,
  phone,
  setPhone,
  phoneCode,
  setPhoneCode,
  containerCode,
  otpPreVerified,
  setOtpPreVerified,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [originalInstituteList, setOriginalInstituteList] = useState([]);
  const [searchableInstituteList, setInstitutesList] = useState([]);
  const [open, setOpen] = useState(false);
  const [otp, setOtp] = useState();

  // const [phoneCode, setPhoneCode] = useState("+91");
  // const [phone, setPhone] = useState();
  // const [otpVerified, setOtpVerified] = useState(false);
  const [isVerifiedLoading, setIsVerifiedLoading] = useState(false);
  const [isPhoneUnique, setIsPhoneUnique] = useState(false);

  useEffect(() => {
    if (index === 0) {
      setPhone(user?.phone ? user?.phone : null);
      setPhoneCode(user?.phoneCode ? user?.phoneCode : "+91");
      setOtpVerified(user?.isPhoneVerified ? user?.isPhoneVerified : false);

      if (
        _.isBoolean(user?.isPhoneVerified) &&
        user?.phone &&
        user?.phoneCode &&
        user?.isPhoneVerified
      )
        setOtpPreVerified(true);
      else setOtpPreVerified(false);
    }
  }, [user?.phone, user?.phoneCode, user?.isPhoneVerified]);

  useEffect(() => {
    if (institutes.length) {
      setOriginalInstituteList(institutes);
      setInstitutesList(institutes);
    }
  }, [institutes]);

  useEffect(() => {
    const filteredData = _.chain(originalInstituteList)
      .filter((item) =>
        item.instituteName?.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sortBy("instituteName")
      .take(10)
      .value();
    setInstitutesList([
      ...filteredData,
      {
        instituteName: searchTerm,
        isActive: false,
        profession: "student",
        subProfession: "cgirhpyvay",
      },
    ]);
  }, [originalInstituteList, searchTerm]);

  const handleSearch = useCallback(
    (value) => {
      debouncedSearchTerm(value);
    },
    [debouncedSearchTerm]
  );

  const debouncedSearchTerm = _.debounce((value) => {
    setSearchTerm(value);
  }, 500);

  const onSelectInstitute = (e) => {
    const instituteData = JSON.parse(e);
    form.setFieldsValue({
      [`institute-${user.id}`]: instituteData.institute,
    });
    const modUsers = containerUser?.users?.map((usr) => {
      if (usr.id === user.id) {
        usr.institute = instituteData;
      }
      return usr;
    });
    form.validateFields([`institute-${user.id}`]);
    setContainerUser({ ...containerUser, users: [...modUsers] });
  };

  const [countries, setCountries] = useState();
  const dispatch = useDispatch();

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

  const [filteredCountries, setFilteredCountries] = useState([]);

  const onCountrySearch = (value) => {
    if (value)
      setFilteredCountries(
        countries?.filter?.((country) => String(country?.code)?.includes(value))
      );
    else setFilteredCountries([]);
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
  // const checkIfPhoneIsTaken = async (otpReq) => {
  //   // setIsVerifiedLoading(true);
  //   const response = await Api.post("/user/checkPhone", {
  //     phone: phone,
  //     phoneCode: phoneCode ? phoneCode : "+91",
  //     email: user?.email,
  //   });
  //   if (!response?.result && response?.code) {
  //     setIsPhoneUnique(true);
  //     // if (otpReq) requestOtp(`${phoneCode ? phoneCode : "+91"} ${phone}`);

  //     // setIsVerifiedLoading(false);
  //   } else {
  //     // setIsVerifiedLoading(false);
  //     setIsPhoneUnique(false);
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
        setOpen(true);
        dispatch(
          notify({
            message: `OTP sent Successfully to ${phoneNumber}`,
            type: "success",
          })
        );
        window.confirmationResult = response;
        setIsVerifiedLoading(false);
      })
      .catch((error) => {
        setIsVerifiedLoading(false);
        if (String(error).includes("invalid-phone-number")) {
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
          setOtpVerified(true);
          dispatch(
            notify({
              message: `OTP Verified successfully`,
              type: "success",
            })
          );
          form.setFieldsValue({
            [`isPhoneVerified-${user?.id}`]: true,
          });
          form.setFieldsValue({
            [`phone-${user?.id}`]: phone,
          });
          form.setFieldsValue({
            [`phoneCode-${user?.id}`]: phoneCode,
          });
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

  // useEffect(() => {
  //   form.setFieldsValue({ [`phoneCode-${user?.id}`]: phoneCode || "+91" });
  // }, [phoneCode]);

  const [validPhone, setValidPhone] = useState(true);

  return (
    <div className="registrationFormGroup">
      <div className="registrationFormGroupHead">
        {index > 0 && (
          <Typography.Text className="registrationFormGroupTitle">
            {`Team Member #${index + 1}`}
          </Typography.Text>
        )}
        {index > 0 && (
          <Button
            icon={<CrossIcon />}
            type="text"
            className="buttonDelete"
            onClick={() => {
              form.resetFields([
                `email-${user.id}`,
                `firstName-${user.id}`,
                `lastName-${user.id}`,
                `institute-${user.id}`,
                // `phone-${user.id}`,
              ]);

              setContainerUser({
                users: containerUser?.users.filter((u) => u.id !== user.id),
              });
              form.setFieldsValue({ ["callApi"]: false });
              form.validateFields();
            }}
          />
        )}
      </div>

      <Form.Item
        className={
          form
            ?.getFieldError(`email-${user.id}`)[0]
            ?.includes(
              "Access your dashboard to find your competition invite, you have already been added to"
            )
            ? "newErrorClass"
            : ""
        }
        name={`email-${user.id}`}
        rules={emailRule}
      >
        <Input
          onFocus={(e) => {
            // this is for issue of autocomplete as most browsers ignore feature of autocomplet=false
            if (e.target.hasAttribute("readonly")) {
              e.target.removeAttribute("readonly");
              // fix for mobile safari to show virtual user.idboard
              e.target.blur();
              e.target.focus();
            }
          }}
          onChange={() => form.setFieldsValue({ ["callApi"]: true })}
          onPressEnter={(e) => {
            if (e.which == 13) {
              e.preventDefault();
            }
          }}
          type={"email"}
          placeholder="Email"
          suffix={null}
          disabled={user?.lock?.email}
        />
      </Form.Item>

      <div className="registrationFormTwoFields">
        <Form.Item
          name={`firstName-${user.id}`}
          rules={[{ required: true, message: "Please enter your first name" }]}
        >
          <Input
            onPressEnter={(e) => {
              if (e.which == 13) e.preventDefault();
            }}
            type={"text"}
            placeholder="First Name"
            disabled={user?.lock?.firstName}
          />
        </Form.Item>
        <Form.Item name={`lastName-${user.id}`}>
          <Input
            onPressEnter={(e) => {
              if (e.which == 13) e.preventDefault();
            }}
            type={"text"}
            placeholder="Last Name"
            disabled={user?.lock?.lastName}
          />
        </Form.Item>
      </div>

      <Form.Item name={`institute-${user.id}`} rules={instituteRule}>
        <Select
          showArrow={false}
          showSearch={true}
          filterOption={false}
          placeholder={"Choose Institute"}
          onSearch={handleSearch}
          onSelect={onSelectInstitute}
          disabled={user?.lock?.institute}
        >
          {searchableInstituteList
            ?.filter((i) => i?.instituteName)
            .map((option, idx) => (
              <Select.Option
                key={idx}
                value={JSON.stringify({
                  institute: option.instituteName,
                  isActive: option.isActive,
                })}
              >
                {option.instituteName}
              </Select.Option>
            ))}
        </Select>
      </Form.Item>
      {index === 0 && (
        <>
          <Form.Item
            name={`phoneCode-${user?.id}`}
            className="emptyRow"
          ></Form.Item>
          <Form.Item
            name={`isPhoneVerified-${user?.id}`}
            className="emptyRow"
          ></Form.Item>
          <Form.Item name={`phone-${user.id}`}>
            <div className="verifyNumberBlock">
              <Select
                // disabled={form.getFieldValue(`isPhoneVerified-${user.id}`)}
                disabled={otpVerified}
                showArrow={true}
                showSearch
                onSearch={onCountrySearch}
                filterOption={false}
                value={phoneCode}
                onSelect={(e) => {
                  setPhoneCode(e);
                  // form.setFieldsValue({
                  //   [`phoneCode-${user?.id}`]: e,
                  // });
                  // form.setFieldsValue({
                  //   [`phone-${user?.id}`]: phone,
                  // });
                }}
                defaultValue={
                  countries?.find((country) => country.code === "+91")?.code
                }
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
                // disabled={form.getFieldValue(`isPhoneVerified-${user.id}`)}
                disabled={otpVerified}
                type={"number"}
                placeholder="00000 00000"
                value={phone}
                onChange={(e) => {
                  if (e.target.value.length < 10) setValidPhone(false);
                  else if (e.target.value >= 10) setValidPhone(true);
                  if (e?.target?.value?.length < 11) setPhone(e.target.value);
                  // form.setFieldsValue({
                  //   [`phone-${user?.id}`]: e.target.value,
                  // });
                }}
                // onBlur={() => checkIfPhoneIsTaken(false)}
              />

              {!otpVerified ? (
                // {!form.getFieldValue(`isPhoneVerified-${user.id}`) ? (
                <Button
                  // disabled={!isPhoneUnique || !validPhone}
                  disabled={!validPhone}
                  className="buttoNumberVerify"
                  onClick={() => {
                    // checkIfPhoneIsTaken(true);
                    requestOtp(`${phoneCode}${phone}`);
                  }}
                >
                  {isVerifiedLoading ? (
                    <div className="loader-icon" />
                  ) : (
                    "Verify"
                  )}
                </Button>
              ) : (
                <>
                  {otpVerified && !otpPreVerified && (
                    <button
                      className="buttonPhoneEdit"
                      onClick={() => {
                        form.setFieldsValue({
                          [`isPhoneVerified-${user?.id}`]: false,
                        });
                        setOtpVerified(false);
                      }}
                    >
                      <EditPencilIcon />
                    </button>
                  )}
                  <CheckedGreenIcon className="verifiedIcon" />
                </>
              )}
            </div>
            {!validPhone && (
              <span className="phoneNumerValitionError">
                Your Phone no. needs to consist of a minimum of 10 digits
              </span>
            )}
          </Form.Item>
        </>
      )}

      <OtpVerificationModal
        open={open}
        setOpen={setOpen}
        phoneCode={phoneCode}
        phone={phone}
        otp={otp}
        setOtp={setOtp}
        verifyOtp={verifyOtp}
        requestOtp={requestOtp}
      />

      {/* {JSON.stringify(user?.institute)}
      <Typography.Text>
        {user?.institute?.isActive ? <VerifiedIcon /> : null}
      </Typography.Text> */}
      <div id="recaptcha-container"></div>
    </div>
  );
};

export default UsersForm;
