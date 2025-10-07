import { Avatar, Image, Select } from "antd";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";
const ZoomSelect = ({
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
      <Select
        disabled={disabled}
        showSearch={showSearch}
        bordered={bordered}
        dropdownRender={dropdownRender}
        // mode={mode === "tags" ? mode : null}
        mode="multiple"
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
        // tagRender={tagRender}
      >
        {option &&
          option.map((item, index) => (
            <Select.Option key={item.value} value={item.value}>
              <div className="zoomAttendeesItem">
                <div className="zoomAttendeesItemUser">
                  <div className="zoomAttendeesItemUserAvatar">
                    {item?.imageURL ? (
                      <Avatar src={item?.imageURL} />
                    ) : (
                      <AppNameAvater
                        user={{
                          firstName: item?.label?.split(" ")?.[0],
                          lastName: item?.label?.split(" ")?.[1],
                        }}
                      />
                    )}
                  </div>
                  <div className="zoomAttendeesItemUserTextbox">
                    <div className="zoomAttendeesItemUsername">
                      {item?.label}
                    </div>
                    <div className="zoomAttendeesItemUseremail">
                      {item?.value}
                    </div>
                  </div>
                </div>
                <div className="zoomAttendeesItemUserCode">
                  <div className="zoomAttendeesItemUserCodeAvatar">
                    {typeof item?.containerImage === "string" ? (
                      <Avatar src={item?.containerImage} />
                    ) : (
                      item?.containerImage?.emoji
                    )}
                  </div>
                  <div className="zoomAttendeesItemUserCodeName">
                    {item?.containerName}
                  </div>
                </div>
              </div>
            </Select.Option>
          ))}
      </Select>
    </>
  );
};

export default ZoomSelect;
