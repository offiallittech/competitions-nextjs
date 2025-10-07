import { Modal } from "antd";

const AppModal = ({
  onOk,
  onCancel,
  isVisible,
  children,
  className,
  destroyOnClose = false,
  footer = null,
  closable = true,
}) => {
  return (
    <Modal
      className={className}
      title={null}
      centered
      visible={isVisible}
      onOk={onOk}
      onCancel={onCancel}
      footer={footer}
      destroyOnClose={destroyOnClose}
      zIndex={1049}
      closable={closable}
    >
      {{ ...children }}
    </Modal>
  );
};

export default AppModal;
