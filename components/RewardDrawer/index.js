// import { Drawer } from "antd";
import Drawer from "react-modern-drawer";
import "react-modern-drawer/dist/index.css";
import { ArrowBackIcon } from "../../utility/iconsLibrary";

const RewardDrawer = ({
  children,
  open,
  onClose,
  placement = "right",
  closeIcon,
  closable,
  title,
}) => {
  return (
    <div>
      <Drawer
        open={open}
        onClose={onClose}
        direction={placement}
        size={500}
        className="likeditemsDrawer"
      >
        <div className="rewardCheckoutDrawerBackHead" onClick={onClose}>
          <span className="iconBack">
            {closeIcon}
          </span>
          <strong className="subtitle">{title}</strong>
        </div>
        {children}
      </Drawer>
      {/* <Drawer
        rootClassName="likeditemsDrawer"
        title={title}
        closable={closable}
        closeIcon={closeIcon}
        placement={placement}
        open={open}
        onClose={onClose}
        key={placement}
        getContainer={false}
      >
        {children}
      </Drawer> */}
    </div>
  );
};

export default RewardDrawer;
