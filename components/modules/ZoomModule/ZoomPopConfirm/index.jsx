import { Popconfirm } from "antd";

const ZoomPopConfirm = ({
  showCancel,
  okText,
  okType,
  onConfirm,
  title,
  children,
}) => {
  return (
    <Popconfirm
      overlayClassName={"cancelMeetingPopover"}
      showCancel={showCancel}
      okText={okText}
      okType={okType}
      onConfirm={onConfirm}
      title={title}
    >
      {children}
    </Popconfirm>
  );
};

export default ZoomPopConfirm;
