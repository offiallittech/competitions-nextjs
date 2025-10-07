import { Avatar, Image, Select } from "antd";
import AppNameAvater from "../AppAvatar/AppNameAvater";
import { useRef } from "react";
const AppSelect = ({
  option,
  onChange,
  onPressEnter,
  placeholder,
  dropdownRender,
  className,
  defaultValue,
  bordered,
  showArrow,
  mode,
  open,
  value,
  showSearch,
  onSearch,
  disabled = false,
  onSelect,
  notFoundContent,
  allowClear,
  showNameAvatar = false,
}) => {
  const ref = useRef();
  return (
    <>
      {value ? (
        typeof value.image == "object" ? (
          <span className="dropEmojiWrap">{value.image.emoji}</span>
        ) : value.image ? (
          <Avatar className="dropImageWrap" size="small" src={value.image} />
        ) : showNameAvatar ? (
          <span className="lecturesResourcesAvatarInitials">
            <AppNameAvater
              user={{
                firstName: value?.label?.split(" ")?.[0],
                lastName: value?.label?.split(" ")?.[1]
                  ? value?.label?.split(" ")?.[1]
                  : "",
              }}
            />
          </span>
        ) : null
      ) : null}
      <Select
        ref={ref}
        disabled={disabled}
        open={open}
        showSearch={showSearch}
        onSearch={onSearch}
        bordered={bordered}
        dropdownRender={dropdownRender}
        mode={mode === "tags" ? mode : null}
        style={{ width: "100%" }}
        placeholder={placeholder}
        onChange={(e) => {
          onChange(e);
          ref.current.blur();
        }}
        onKeyDown={onPressEnter}
        defaultValue={defaultValue}
        className={className}
        showArrow={showArrow}
        value={value}
        onSelect={onSelect}
        notFoundContent={notFoundContent}
        allowClear={allowClear}
      >
        {option &&
          option.map((item, index) => (
            <Select.Option key={`${item.value}`} value={item?.value}>
              {typeof item.image == "object" && (
                <span className="dropEmojiWrap">{item.image.emoji}</span>
              )}
              {item.image ? (
                <Avatar size="small" src={item.image} />
              ) : showNameAvatar ? (
                <AppNameAvater
                  user={{
                    firstName: item?.label?.split(" ")?.[0],
                    lastName: item?.label?.split(" ")?.[1]
                      ? item?.label?.split(" ")?.[1]
                      : "",
                  }}
                />
              ) : null}
              {item.label}
              {item?.assignedTo ? (
                item?.assignedTo === "1st Place" ? (
                  <Avatar
                    className="placementIcon firstPlace"
                    size="small"
                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1684419254600_image_444_2.png"
                  />
                ) : item?.assignedTo === "2nd Place" ? (
                  <Avatar
                    className="placementIcon secondPlace"
                    size="small"
                    src="https://rethink-competitions.s3.amazonaws.com/1685464874140_medal.png"
                  />
                ) : item?.assignedTo === "3rd Place" ? (
                  <Avatar
                    className="placementIcon"
                    size="small"
                    src="https://rethink-competitions.s3.amazonaws.com/1684418825982_image_445_1.png"
                  />
                ) : (
                  <Avatar
                    className="placementIcon firstPlace"
                    size="small"
                    src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1684418869052_image_444_1.png"
                  />
                )
              ) : null}
            </Select.Option>
          ))}
      </Select>
    </>
  );
};

export default AppSelect;
