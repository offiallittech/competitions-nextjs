import { Button, Image, Typography } from "antd";
import { useState } from "react";
import CreateResourceModal from "./createResourceModal";
import { addOrUpdateSubmissionSettings } from "../../../../../requests/round";
import { getSingleRound } from "../../../../../Redux/Actions";
import { useDispatch } from "react-redux";
import ResourceDetails from "./ResourceDetails";

const EmptyState = ({ competition, setAddResources }) => {
  return (
    <div className="tasksContentPlaceholder">
      <div className="tasksContentPlaceholderInner">
        <div className="tasksContentPlaceholderImage">
          <Image
            src="https://rethink-competitions.s3.amazonaws.com/1715759172298_image_514.png"
            alt="empty Image"
            preview={false}
          />
        </div>
        {competition?.status != "CONCLUDED" ? (
          <>
            <Typography.Text className="tasksContentPlaceholderText">
              Upload Lectures, Documents and Resources to Support Your Task
            </Typography.Text>
            <Button type="primary" onClick={() => setAddResources(true)}>
              Add Resources
            </Button>{" "}
          </>
        ) : (
          "You did not setup any Lectures for this round"
        )}
      </div>
    </div>
  );
};

const ResourceTabModule = ({ round, competition }) => {
  const dispatch = useDispatch();
  const [addResources, setAddResources] = useState(false);

  return (
    <div>
      {!!round?.submissionsSettings?.resources?.length ? (
        <ResourceDetails
          resources={round?.submissionsSettings?.resources}
          setAddResources={setAddResources}
        />
      ) : (
        <EmptyState
          competition={competition}
          setAddResources={setAddResources}
        />
      )}
      <CreateResourceModal
        key={addResources}
        round={round}
        isVisible={addResources}
        onCancel={() => setAddResources(false)}
        onSave={async (data) => {
          const response = await addOrUpdateSubmissionSettings(
            round.competitionRoundCode,
            {
              submissionsSettings: {
                ...round?.submissionsSettings,
                resources: data,
              },
              isResourceUpdate: true,
            }
          );
          if (response) {
            dispatch(getSingleRound(response));
            setAddResources(false);
          }
        }}
      />
    </div>
  );
};

export default ResourceTabModule;
