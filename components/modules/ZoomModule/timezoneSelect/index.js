import { Avatar, Image, Select } from "antd";
const TimezoneSelect = ({
  option,
  onChange,
  placeholder,
  dropdownRender,
  className,
  defaultValue,
  bordered,
  showArrow,
  mode,
  value,
  showSearch,
  disabled = false,
  onSelect,
  notFoundContent,
  allowClear,
}) => {
  return (
    <>
      {value &&
        value?.image &&
        (typeof value.image == "object" ? (
          <span className="dropEmojiWrap">{value.image.emoji}</span>
        ) : (
          <Avatar className="dropImageWrap" size="small" src={value.image} />
        ))}
      <Select
        disabled={disabled}
        showSearch={showSearch}
        bordered={bordered}
        dropdownRender={dropdownRender}
        mode={mode === "tags" ? mode : null}
        style={{ width: "100%" }}
        placeholder={placeholder}
        onChange={onChange}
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
            <Select.Option key={item.value} value={item.value}>
              {typeof item.image == "object" && (
                <span className="dropEmojiWrap">{item.image.emoji}</span>
              )}
              {item.image && <Avatar size="small" src={item.image} />}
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

export default TimezoneSelect;
