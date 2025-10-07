import { Modal } from "antd";
import OtpInput from "react-otp-input";
import AppModal from "../../AppModal";

const OtpVerificationModal = ({
  open,
  setOpen,
  otp,
  setOtp,
  verifyOtp,
  phoneCode,
  phone,
  requestOtp,
}) => {
  return (
    <AppModal
      className="otpVerificationModal"
      isVisible={open}
      onCancel={() => setOpen(false)}
    >
      <div className="otpVerificationModalContent">
        <strong className="title">
          Verify with OTP sent to {phoneCode} {phone}
        </strong>
        <div className="optInputGroup">
          <OtpInput
            className="optInputFiled"
            hasErrored={false}
            numInputs={6}
            onChange={(e) => {
              setOtp(e);
              verifyOtp(e);
            }}
            value={otp}
            shouldAutoFocus
          />
        </div>
        <span
          className="resendOtpLink"
          onClick={() => requestOtp(`${phoneCode}${phone}`)}
        >
          Resend OTP
        </span>
      </div>
    </AppModal>
  );
};

export default OtpVerificationModal;
