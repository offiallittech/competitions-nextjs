import { Button, Form, Input, Select } from "antd";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Api from "../../services";
import { capitalize } from "../../utility/common";
import {
  CheckedGreenIcon,
  EditPencilIcon,
  MailIcon,
} from "../../utility/iconsLibrary";
import { emailRule } from "../../utility/validatationRules";

const FormField = ({
  otpVerified,
  setOtpVerified,
  phoneCode,
  setPhoneCode,
  phone,
  setPhone,
  type,
  placeholder,
  name,
  dependencies,
  rules,
  prefix,
  suffix,
  label,
  defaultValue,
  onKeyDown,
  disabled,
  value,
  readOnly,
  bordered,
  onPressEnter,
  minLength,
  onBlur = false,
  setVerificationModal,
  checkIfPhoneIsTaken,
  setIsVerificationLoading,
  isVerificationLoading,
  isPhoneUnique,
  requestOTP,
  validPhone,
  setValidPhone,
}) => {
  const [emailValidateType, setEmailValidateType] = useState("onBlur");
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

  useEffect(() => {
    getCountries();
  }, []);

  const [filteredCountries, setFilteredCountries] = useState([]);

  const onCountrySearch = (value) => {
    if (value)
      setFilteredCountries(
        countries?.filter?.((country) => String(country?.code)?.includes(value))
      );
    else setFilteredCountries([]);
  };

  switch (type) {
    case "email":
      return (
        <Form.Item
          name="email"
          rules={rules || emailRule}
          validateTrigger={emailValidateType}
        >
          <Input
            type="email"
            placeholder={placeholder}
            suffix={suffix || <MailIcon />}
            defaultValue={defaultValue}
            onInput={(e) =>
              (e.target.value = e.target.value.toLocaleLowerCase())
            }
            disabled={disabled}
            onPressEnter={(e) => {
              if (onPressEnter) onPressEnter(e.target.value);
            }}
            onBlur={(e) => {
              if (onBlur) {
                onBlur(e.target.value);
              }
              setEmailValidateType("onChange");
            }}
            readOnly={readOnly}
          />
        </Form.Item>
      );
    case "password":
      return (
        <Form.Item name={name} dependencies={dependencies} rules={rules}>
          <Input.Password
            minLength={minLength}
            placeholder={placeholder}
            readOnly={readOnly}
          />
        </Form.Item>
      );
    case "phone":
      return (
        <Form.Item
          name={name}
          rules={rules}
          label={label}
          initialValue={defaultValue}
        >
          <div
            className={`verifyNumberBlock ${
              otpVerified && "verifyNumberBlockDisabled"
            }`}
          >
            <div id="recaptcha-container" />
            <Select
              disabled={otpVerified}
              showArrow={false}
              showSearch={true}
              onSearch={onCountrySearch}
              filterOption={false}
              value={phoneCode}
              onSelect={(e) => {
                setPhoneCode(e);
              }}
              defaultValue="+91"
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
              className="inputstyle"
              type={"number"}
              placeholder="00000 00000"
              prefix={prefix}
              suffix={suffix}
              value={phone}
              onChange={(e) => {
                if (e.target.value.length < 10) setValidPhone(false);
                else if (e.target.value >= 10) setValidPhone(true);
                if (e.target.value.length < 11) {
                  setPhone(e.target.value);
                }
              }}
              // onBlur={() => checkIfPhoneIsTaken(false)}
              // onInput={(e) => (e.target.value = capitalize(e.target.value))}
              onKeyDown={onKeyDown}
              disabled={otpVerified}
              readOnly={readOnly}
              // defaultValue={defaultValue}
              bordered={bordered}
              onPressEnter={onPressEnter}
              maxLength={10}
            />
            {otpVerified ? (
              <>
                <button
                  className="buttonPhoneEdit"
                  onClick={(e) => {
                    e.preventDefault();
                    setOtpVerified(false);
                  }}
                >
                  <EditPencilIcon />
                </button>
                <CheckedGreenIcon className="verifiedIcon" />
              </>
            ) : (
              <Button
                // disabled={!isPhoneUnique || !validPhone}
                disabled={!validPhone}
                className="buttoNumberVerify"
                onClick={async () => {
                  requestOTP(`${phoneCode}${phone}`);
                  // setIsVerificationLoading(true);
                  // checkIfPhoneIsTaken(true);
                  // setVerificationModal(true);
                }}
              >
                {isVerificationLoading ? (
                  <div className="loader-icon" />
                ) : (
                  "verify"
                )}
              </Button>
            )}
          </div>
        </Form.Item>
      );
    case "text":
      return (
        <Form.Item
          name={name}
          rules={rules}
          label={label}
          initialValue={defaultValue}
        >
          <Input
            className="inputstyle"
            type={"text"}
            placeholder={placeholder}
            prefix={prefix}
            suffix={suffix}
            onInput={(e) => (e.target.value = capitalize(e.target.value))}
            onKeyDown={onKeyDown}
            disabled={disabled}
            readOnly={readOnly}
            defaultValue={defaultValue}
            bordered={bordered}
            onPressEnter={onPressEnter}
          />
        </Form.Item>
      );
    default:
      return <p>No such input type present</p>;
  }
};

export default FormField;
