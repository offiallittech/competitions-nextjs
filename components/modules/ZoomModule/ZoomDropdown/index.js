import { DownOutlined } from "@ant-design/icons";
import { Dropdown, Image, Menu } from "antd";

const ZoomDropdown = ({
  label,
  menu,
  iconShow,
  onClick,
  className = "",
  disabled = false,
}) => {
  const menuList = (
    <Menu className="zoomDropDown" onClick={onClick}>
      {menu.map((item, index) => (
        <Menu.Item
          className={item?.className}
          key={index}
          disabled={item?.disabled}
          icon={
            item?.image ? (
              <Image
                preview={false}
                src={item?.image}
                height={20}
                width={20}
                alt="categories"
              />
            ) : item?.icon ? (
              item?.icon
            ) : (
              item?.image?.emoji
            )
          }
        >
          <a target="_blank" rel="noopener noreferrer" href={item?.url}>
            {item?.label}
          </a>
        </Menu.Item>
      ))}
    </Menu>
  );

  return (
    <Dropdown
      disabled={disabled}
      className={className}
      overlay={menuList}
      trigger={["click"]}
      placement="bottomRight"
      arrow={{ pointAtCenter: true }}
    >
      <a
        className="ant-dropdown-link"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        {label} {iconShow && <DownOutlined />}
      </a>
    </Dropdown>
  );
};

export default ZoomDropdown;
