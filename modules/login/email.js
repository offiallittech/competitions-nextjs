import { Button, Form, Image, Layout, Spin, Typography } from "antd";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { FormField, AppBar } from "../../components";
import styles from "./login.module.scss";

import {
  AppleFilled,
  FacebookFilled,
  GoogleCircleFilled,
  LinkedinFilled,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { notify } from "../../Redux/Actions";

import Api from "../../services";
import { passwordRule, phoneRules } from "../../utility/validatationRules";
import { routes } from "../../utility/config";
import { getQueryParamsToString } from "../../utility/common";
import OtpVerificationModal from "../../components/modules/OtpVerificationModal";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../../services/firebase.config";
import { PHONE_EXISTS } from "../../Redux/actionTypes";

const Email = ({
  onSubmit,
  email,
  onEmailNotFound,
  onResetPassword = () => null,
  setEmail,
  form,
  redirect,
}) => {
  const { Header, Content } = Layout;
  const [, forceUpdate] = useState({});
  const dispatch = useDispatch();

  const phoneExists = useSelector((state) => state.phone);

  const router = useRouter();
  const [isVerifiedState, setIsVerifiedState] = useState(true);
  const [loading, setLoading] = useState(false);

  const [otp, setOtp] = useState();
  const [phoneCode, setPhoneCode] = useState("+91");
  const [phone, setPhone] = useState();
  const [otpVerified, setOtpVerified] = useState(false);
  const [open, setOpen] = useState(false);

  const [isPhoneAvailable, setIsPhoneAvailable] = useState(false);
  const [isPhoneUnique, setIsPhoneUnique] = useState(false);

  const [isVerificationLoading, setIsVerificationLoading] = useState(false);

  useEffect(() => {
    forceUpdate({});
  }, []);

  // useEffect(() => {
  //   if (loginDetail) {
  //     form.setFieldsValue("email", loginDetail.email);
  //     form.setFieldsValue("password", loginDetail.password);
  //     form.setFieldsValue("isPhoneVerified", loginDetail.otpVerified);
  //     form.setFieldsValue("phoneCode", loginDetail.phoneCode);
  //     form.setFieldsValue("phone", loginDetail.phone);
  //   }
  // }, [loginDetail]);

  useEffect(() => {
    if (email && form) {
      form.setFieldsValue({ email: email.trim() });
    }
    if (email) {
      setPhone(null);
      setPhoneCode("+91");
      setOtpVerified(null);
      // setIsPhoneAvailable(true);
      // dispatch({
      //   type: PHONE_EXISTS,
      //   phoneExists: false,
      // });
      // setIsPhoneUnique(false);
    }
  }, [email]);

  const onFinish = async (values) => {
    if (validPhone) {
      setLoading(true);
      if (!phoneExists.phoneExists) {
        if (!phone || !otpVerified) {
          dispatch(
            notify({
              type: "info",
              message: "Please verify your phone number.",
            })
          );
          setLoading(false);
          return false;
        } else {
          await onSubmit(
            {
              email: values.email,
              password: values.password,
              isPhoneVerified: otpVerified,
              phoneCode,
              phone,
            },
            redirect
          );
          setLoading(false);
          return false;
        }
      }

      try {
        const response = await Api.post(`/user/checkEmail`, {
          email: values.email,
        });

        if (response.code) {
          if (!response.result.isVerified) {
            // set isVerifiedState to false to show resend otp link button
            setIsVerifiedState(false);
            document
              .getElementById("resendOtpArea")
              .scrollIntoView({ behavior: "smooth" });
            return;
          }

          // if (
          //   !response.result?.phoneNumber?.code ||
          //   !response.result?.phoneNumber?.number
          // ) {
          //   dispatch(
          //     notify({
          //       type: "info",
          //       message: "Please verify your phone number.",
          //     })
          //   );
          //   setIsPhoneAvailable(true);
          //   setLoading(false);
          //   return false;
          // }

          await onSubmit(
            {
              email: values.email,
              password: values.password,
              isPhoneVerified: otpVerified,
              phoneCode,
              phone,
            },
            redirect
          );

          setLoading(false);
        } else {
          await dispatch(
            notify({
              type: "info",
              message:
                "It seems that you don't have an account with us. Please sign up to continue.",
            })
          );
          await onEmailNotFound(values.email);
        }
        setLoading(false);
      } catch (error) {
        dispatch(notify({ type: "error", message: error.message }));
        setLoading(false);
      }
    }
  };

  // this function resend otp email to complete registration process
  const resendOtp = async () => {
    try {
      const payload = { email: form.getFieldValue("email") };
      const response = await Api.post("/user/resend-otp", {
        email: payload.email,
      });

      if (response.code) {
        dispatch(notify({ type: "success", message: response.message }));

        // setting isVerifiedState to true to hide resend otp link button
        setIsVerifiedState(true);

        const redirectTo =
          routes.registerOtp + getQueryParamsToString({ email: payload.email });
        router.replace(redirectTo);

        form.resetFields();
        return;
      }

      throw new Error(response.message);
    } catch (error) {
      dispatch(notify({ type: "error", message: error.message }));
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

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
  //   // setIsVerificationLoading(true);
  //   const response = await Api.post("/user/checkPhone", {
  //     phone: phone,
  //     phoneCode: phoneCode ? phoneCode : "+91",
  //     email: form.getFieldValue("email"),
  //   });
  //   if (!response?.result && response?.code) {
  //     setIsPhoneUnique(true);
  //     // if (otpReq) requestOtp(`${phoneCode ? phoneCode : "+91"} ${phone}`);

  //     // setIsVerificationLoading(false);
  //   } else {
  //     // setIsVerificationLoading(false);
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
    setIsVerificationLoading(true);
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
        setOpen(true);
        setIsVerificationLoading(false);
        window.confirmationResult = response;
      })
      .catch((error) => {
        setIsVerificationLoading(false);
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

  const [validPhone, setValidPhone] = useState(true);

  return (
    <Layout>
      <Header>
        <AppBar />
      </Header>
      <Content>
        <div className="slamittLogoIntro">
          <Image
            preview={false}
            src="https://rethink-competitions.s3.amazonaws.com/1715096747379_logo.png"
            alt="Slamitt"
          />
        </div>
        <div className="userFormContent loginPage">
          <div id="recaptcha-container" />
          <div className="userFormContainer">
            <div className={[styles.formContainer].join(" ")}>
              <div className={[styles.formHolder].join(" ")}>
                <Typography.Title className={styles.headingOne}>
                  LOGIN
                </Typography.Title>

                <ul className={[styles.socialNetworks].join(" ")}>
                  <li>
                    <Button
                      className={styles.socialButton}
                      shape="circle"
                      icon={<AppleFilled />}
                    />
                  </li>
                  <li>
                    <Button
                      className={styles.socialButton}
                      shape="circle"
                      icon={<LinkedinFilled />}
                    />
                  </li>
                  <li>
                    <Button
                      className={styles.socialButton}
                      shape="circle"
                      icon={<FacebookFilled />}
                    />
                  </li>
                  <li>
                    <Button
                      className={styles.socialButton}
                      shape="circle"
                      icon={<GoogleCircleFilled />}
                    />
                  </li>
                </ul>

                <h6 className={[styles.formLabel].join(" ")}>
                  Login with Email
                </h6>
                <Form
                  name="basic"
                  labelCol={{ span: 8 }}
                  // wrapperCol={{ span: 16 }}
                  initialValues={{ email: email, remember: true }}
                  onFinish={onFinish}
                  onFinishFailed={onFinishFailed}
                  autoComplete="off"
                  form={form}
                  onChange={(e) => {
                    if (e.target.type === "email") {
                      setEmail(e.target.value);
                    }
                  }}
                >
                  <FormField
                    type="email"
                    placeholder={"Email"}
                    onBlur={async (val) => {
                      const response = await Api.post(`/user/checkEmail`, {
                        email: val,
                      });
                      if (
                        response.code &&
                        response?.result?.phoneNumber?.code &&
                        response?.result?.phoneNumber?.number
                      ) {
                        dispatch({
                          type: PHONE_EXISTS,
                          phoneExists: true,
                        });
                      }
                    }}
                  />
                  <FormField
                    type="password"
                    placeholder={"Password"}
                    name="password"
                    rules={passwordRule}
                  />
                  <Button
                    className="forgetPasswordLink"
                    type="link"
                    onClick={onResetPassword}
                  >
                    Forgot Password
                  </Button>
                  {!phoneExists.phoneExists && (
                    <FormField
                      otpVerified={otpVerified}
                      setOtpVerified={setOtpVerified}
                      type="phone"
                      placeholder={"Phone"}
                      name="phone"
                      rules={phoneRules}
                      setVerificationModal={setOpen}
                      phoneCode={phoneCode}
                      setPhoneCode={setPhoneCode}
                      phone={phone}
                      setPhone={setPhone}
                      // checkIfPhoneIsTaken={checkIfPhoneIsTaken}
                      setIsVerificationLoading={setIsVerificationLoading}
                      isVerificationLoading={isVerificationLoading}
                      // isPhoneUnique={isPhoneUnique}
                      requestOTP={requestOtp}
                      validPhone={validPhone}
                      setValidPhone={setValidPhone}
                    />
                  )}
                  {!validPhone && (
                    <span className="phoneNumerValitionError">
                      Your Phone no. needs to consist of a minimum of 10 digits
                    </span>
                  )}
                  <Form.Item
                    // wrapperCol={{ offset: 8, span: 16 }}
                    shouldUpdate
                  >
                    {() => (
                      <Button
                        type="primary"
                        htmlType="submit"
                        shape="round"
                        disabled={
                          email
                            ? !email
                            : !form.isFieldsTouched(true) ||
                              !!form
                                .getFieldsError()
                                .filter(({ errors }) => errors.length).length
                        }
                      >
                        {loading ? <div className="loader-icon" /> : "login"}
                      </Button>
                    )}
                  </Form.Item>
                </Form>
                {!isVerifiedState && (
                  <h6
                    id="resendOtpArea"
                    className={[styles.formLabel].join(" ")}
                    style={{ padding: "30px 0" }}
                  >
                    You have an unverified account with Slamitt.
                    <br />
                    <Button
                      type="link"
                      onClick={resendOtp}
                      style={{
                        padding: "0 5px 0 0",
                        color: "#6808fe",
                        fontSize: "inherit",
                        fontWeight: "bold",
                      }}
                    >
                      Click here{" "}
                    </Button>{" "}
                    to request verification OTP.
                  </h6>
                )}
              </div>
            </div>
          </div>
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
        </div>
      </Content>
    </Layout>
  );
};

export default Email;
