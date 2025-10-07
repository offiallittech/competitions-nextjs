import { Modal } from "antd";
import AppModal from "../../../../AppModal";

const CustomChildModal = ({ children, open, onOk, onCancel }) => {
  return (
    <AppModal
      isVisible={open}
      onOk={onOk}
      onCancel={onCancel}
      className="rewardFormSubmitModal"
    >
      {children}
    </AppModal>
  );
};

export default CustomChildModal;
