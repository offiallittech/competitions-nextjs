import { Avatar, Input, Tooltip, Typography } from "antd";
import { useEffect } from "react";
import AppNameAvater from "../../../../AppAvatar/AppNameAvater";
import {
  CheckedGreenIcon,
  CrossCircleIcon,
  DotsIcon,
} from "../../../../../utility/iconsLibrary";
import moment from "moment";

const RegistrationTable = ({
  data,
  setSelectedContainers,
  selection,
  index,
  handleContainer,
}) => {
  return (
    <div className="registrationTableRow">
      {/* <div className="tableIdBox">
        {competition?.status !== "CONCLUDED" && (
          <label className="tableIdCheckbox">
            <Input
              type="checkbox"
              checked={!!selectedContiners?.length || selection}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelection(true);
                  // const selections = [];
                  // registrationData.forEach((item) => {
                  //   item.isSelected = true;
                  //   selections.push(item.containerCode);
                  // });
                  // setSelectedContainers(selections);
                } else {
                  setSelection(false);
                  registrationData.forEach((item) => {
                    item.isSelected = false;
                  });
                  setSelectedContainers([]);
                }
              }}
            />
            <span className="customChecbox"></span>
            <span className="tableIdNumber">{index + 1}</span>
          </label>
        )}
        <div className="textOverflow">{data?.containerCode}</div>
      </div> */}
      <div className={`tableIdBox ${!data?.containerName && "invisible"}`}>
        {selection && (
          <label className="tableIdCheckbox">
            <Input
              type="checkbox"
              checked={data.isSelected}
              onChange={(e) => {
                if (e.target.checked) {
                  data.isSelected = true;
                  setSelectedContainers((prev) => [
                    ...prev,
                    ...[data.containerCode],
                  ]);
                } else {
                  data.isSelected = false;
                  setSelectedContainers((prev) =>
                    prev.filter((item) => item != data.containerCode)
                  );
                }
              }}
            />
            <span className="customChecbox"></span>
            <span className="tableIdNumber">{data?.index + 1}</span>
          </label>
        )}
        <span className="userAvatar">
          {typeof data?.image === "string" ? (
            <Avatar src={data?.image} />
          ) : (
            data?.image?.emoji
          )}
        </span>
        <Tooltip title={data?.containerName}>
          <div className="textOverflow" onClick={() => handleContainer(data)}>
            {data?.containerName}
          </div>
        </Tooltip>
      </div>
      <div className="registrationTableRowContent">
        {/* {data?.users?.map((item) => ( */}
        <div className="registrationTableRowContentRow">
          <div className="tableNameBox">
            <div
              className="flex items-center space-x-2"
              onClick={() => handleContainer(data)}
            >
              <AppNameAvater user={data?.user} />
              <Tooltip
                title={`${data?.user?.firstName} ${data?.user?.lastName}`}
              >
                <div className="textOverflow">
                  {data?.user?.firstName} {data?.user?.lastName}
                </div>
              </Tooltip>
            </div>
          </div>
          <div className="tableEmailBox">
            <Tooltip title={data?.user?.email}>
              <div
                className="textOverflow"
                onClick={() => handleContainer(data)}
              >
                {data?.user?.email}
              </div>
            </Tooltip>
          </div>
          <div className="tablePhoneBox">
            <div className="textOverflow" onClick={() => handleContainer(data)}>
              {data?.user?.phoneNumber?.code &&
              data?.user?.phoneNumber?.number ? (
                <Tooltip
                  title={`${data?.user?.phoneNumber?.code} ${data?.user?.phoneNumber?.number}`}
                >
                  {data?.user?.phoneNumber?.code}{" "}
                  {data?.user?.phoneNumber?.number}
                </Tooltip>
              ) : (
                <div />
              )}
            </div>
          </div>
          <div className="tableOrganisationBox">
            <Tooltip title={data?.user?.institute}>
              <div
                className="textOverflow"
                onClick={() => handleContainer(data)}
              >
                {data?.user?.institute}
              </div>
            </Tooltip>
          </div>
          <div className="tableRegisteredBox">
            <Tooltip
              title={
                data?.user?.createdAt
                  ? moment(data?.user?.createdAt).format("DD/MM/YYYY hh:mm A")
                  : ""
              }
            >
              <div
                className="textOverflow"
                onClick={() => handleContainer(data)}
              >
                {data?.user?.createdAt
                  ? moment(data?.user?.createdAt).format("DD/MM/YYYY hh:mm A")
                  : null}
              </div>
            </Tooltip>
          </div>
          <div className="tableStatusBox">
            <div className="textOverflow" onClick={() => handleContainer(data)}>
              {data?.user.status == "DENIED" ? (
                <div className="registrationStatusText">
                  <CrossCircleIcon className="iconCancle" />{" "}
                  <span className="statusText textOverflow">Denied</span>
                </div>
              ) : data?.user.status == "ONBOARDED" ? (
                <div className="registrationStatusText">
                  <CheckedGreenIcon className="iconChecked" />{" "}
                  <span className="statusText textOverflow">Registered</span>
                </div>
              ) : (
                <div className="registrationStatusText">
                  <DotsIcon className="iconInvited" />{" "}
                  <span className="statusText textOverflow">Invited</span>
                </div>
              )}
            </div>
          </div>
          <div className="tableListBox">
            <div className="textOverflow" onClick={() => handleContainer(data)}>
              {data?.list}
            </div>
          </div>
        </div>
        {/* // ))} */}
      </div>
    </div>
  );
};

export default RegistrationTable;
