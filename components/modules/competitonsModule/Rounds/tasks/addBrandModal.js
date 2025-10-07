import { Button, Input } from "antd";
import AppModal from "../../../../AppModal";
import AppCustomPicker from "../../../../AppCustomPicker";
import { useEffect, useState } from "react";
import { ErrorNewIcon, LinkIcon } from "../../../../../utility/iconsLibrary";
import { isValidURL } from "../../../../../utility/common";
import Api from "../../../../../services";
import AppSelect from "../../../../AppSelect";

const AddBrandModal = ({
  type = "BRAND",
  data,
  isVisible,
  onClose,
  onSave,
}) => {
  const [brand, setBrand] = useState({
    logo: "",
    name: "",
    url: "",
    description: "",
  });
  const [validLink, setValidLink] = useState(true);
  const [option, setOption] = useState([]);

  const handleAutoFill = async (name) => {
    const res = await Api.get(
      `${type === "BRAND" ? "/round/brand-list" : "/competition/agency-list"}`
    );
    if (res?.result) {
      setOption(
        res?.result?.map((agency, i) => ({
          ...agency,
          label: agency?.name,
          value: `${agency?.name}-${i}`,
        }))
      );
    }
  };

  useEffect(() => {
    handleAutoFill();
    if (data?.logo || data?.url || data?.name || data?.description)
      setBrand(data);
  }, [data]);

  const onCancel = () => {
    setBrand(data);
    onClose();
  };

  return (
    <AppModal
      className="addBrandModal"
      isVisible={isVisible}
      onCancel={onCancel}
      destroyOnClose={true}
    >
      <div className="addBrandModalContent">
        <div className="addBrandModalHeder">
          <strong className="addBrandModalTitle">
            {type === "AGENCY"
              ? "Showcase your Agency Sponsor"
              : "Level up challenges!"}
          </strong>
          <p>
            {type === "AGENCY"
              ? "Feature an Agency that helped collate these Challenges"
              : "Feature the Brand for which this challenge has been set up"}
          </p>
        </div>
        <div
          className={`addBrandModalForm ${
            type === "AGENCY" ? "agencyClass" : ""
          }`}
        >
          <AppCustomPicker
            imageOnly
            defaultValue={{ type: "LINK", url: brand?.logo }}
            onImageSelected={(img) =>
              setBrand((prev) => ({ ...prev, logo: img?.url }))
            }
          />
          {/* <Input
            placeholder={`${type === "AGENCY" ? "Agency" : "Brand"} Name*`}
            value={brand?.name}
            onChange={(e) =>
              setBrand((prev) => ({ ...prev, name: e.target.value }))
            }
          /> */}
          <AppSelect
            placeholder={`${type === "AGENCY" ? "Agency" : "Brand"} Name*`}
            // value={option?.find((ag) => ag?._id === brand?._id)}
            value={brand?.name ? { label: brand?.name } : null}
            option={option}
            onChange={(e) => {
              const agency = option?.find((ag, i) => `${ag?.name}-${i}` === e);
              if (agency?.name) setBrand(agency);
              else
                setBrand({
                  logo: "",
                  name: "",
                  url: "",
                  description: "",
                });
            }}
            onPressEnter={(e) => {
              if (e.key === "Enter" && e.target.value.trim() === "") return;

              if (
                e.key === "Enter" &&
                !e.target.value.trim().match(/^[^a-zA-Z0-9]+$/)
              ) {
                setBrand((prev) => ({ ...prev, name: e.target.value }));
                console.log(e.target.value);
              }
            }}
            allowClear={true}
            notFoundContent={null}
            showArrow={false}
            showSearch={true}
            searchForLabel={true}
          />
          <div className="linkField">
            <LinkIcon className="linkIcon" />
            <Input
              placeholder="Link to website/LinkedIn"
              value={brand?.url}
              onChange={(e) => {
                if (!isValidURL(e.target.value)) setValidLink(false);
                else setValidLink(true);
                setBrand((prev) => ({ ...prev, url: e.target.value }));
              }}
            />
            {!validLink && brand?.url ? (
              <span className="error-message">
                <ErrorNewIcon /> Enter a valid link
              </span>
            ) : null}
          </div>
          <textarea
            className="ant-input"
            placeholder="add a description within 60 words "
            value={brand?.description}
            onChange={(e) => {
              const newValue = e.target.value;
              const words = newValue.trim().split(" ");

              if (words?.length <= 60)
                setBrand((prev) => ({ ...prev, description: e.target.value }));
            }}
          />
        </div>
        <div className="addBrandModalFooter">
          {(data?.logo || data?.url || data?.name || data?.description) &&
          type === "AGENCY" ? (
            <Button type="secondary" onClick={() => onSave(null)}>
              Reset
            </Button>
          ) : null}
          <Button
            type="secondary"
            onClick={() => {
              onCancel();
              onClose();
            }}
          >
            CANCEL
          </Button>
          <Button
            type="primary"
            disabled={
              !brand?.name?.trim() || !brand?.logo || (brand?.url && !validLink)
            }
            onClick={() =>
              !brand?.name || !brand?.logo ? null : onSave(brand)
            }
          >
            SAVE
          </Button>
        </div>
      </div>
    </AppModal>
  );
};

export default AddBrandModal;
