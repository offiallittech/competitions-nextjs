import { Avatar, Button, Image } from "antd";
import { useEffect, useState } from "react";
import AddBrandModal from "../Rounds/tasks/addBrandModal";
import {
  ArrowLinkLongIcon,
  CrossCircleIcon,
  EditPencilIcon,
} from "../../../../utility/iconsLibrary";
import { useDispatch } from "react-redux";

const Agency = ({ data, setAgency }) => {
  return (
    <div className="brandedAddedBlock">
      <div className="brandedAddedHead">
        <div className="brandInfo">
          <div className="brandImage">
            <Image src={data?.logo} />
            {data?.url ? (
              <div
                className="linkIcon"
                onClick={() => window.open(data?.url, "_blank")}
              >
                <ArrowLinkLongIcon />
              </div>
            ) : null}
          </div>
          <div className="brandTextbox">
            Powered by
            <strong className="name">
              {data?.name} <span className="tag">EPIC Agency Sponsor</span>
            </strong>
          </div>
        </div>
        <div className="buttonsWrap">
          <Button className="buttonEdit" onClick={() => setAgency(true)}>
            <EditPencilIcon /> Edit Details
          </Button>
        </div>
      </div>
      {data?.description ? (
        <div className="brandedAddedDescription">{data?.description}</div>
      ) : null}
    </div>
  );
};

const AgencySection = ({ data, updateCompetition }) => {
  const [agencyData, setAgencyData] = useState(null);
  const [agency, setAgency] = useState(false);

  useEffect(() => {
    if (data) {
      setAgencyData(data);
    }
  }, [data]);

  return (
    <div className="agencyPartnerBlock">
      {!agencyData ? (
        <div className="agencyPartnerBar">
          <div className="agencyPartnerBarinfo">
            <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1721934501728_epic.png" />
            <div className="textbox">
              <strong className="name">EPIC Partner</strong>
              <div className="textInfo">
                Showcase the Agency sponsoring this EPIC
              </div>
            </div>
          </div>
          <div className="buttonAddWrap">
            <Button className="buttonAdd" onClick={() => setAgency(true)}>
              Add
            </Button>
          </div>
        </div>
      ) : (
        <Agency data={agencyData} setAgency={setAgency} />
      )}
      <AddBrandModal
        key={agencyData}
        type="AGENCY"
        data={agencyData}
        isVisible={agency}
        onClose={() => setAgency(false)}
        onSave={(data) => {
          setAgencyData(data);
          setAgency(false);
          updateCompetition({ agency: data });
        }}
      />
    </div>
  );
};

export default AgencySection;
