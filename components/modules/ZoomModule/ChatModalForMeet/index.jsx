import { Avatar } from "antd";
import AppModal from "../../../AppModal";
import AppNameAvater from "../../../AppAvatar/AppNameAvater";
import { PlayOutlineIcon } from "../../../../utility/iconsLibrary";

const ChatModalForMeet = ({ isVisible, closeHandler }) => {
  return (
    <AppModal className="meetChatModal" isVisible={isVisible} onCancel={closeHandler}>
      <div className="meetChatModalWrapper">
        <div className="meetChatModalHeader">
          <div className="meetChatModalHeaderAvatar">
            <Avatar src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1707756519242_camera.png" />
          </div>
          <div className="meetChatModalHeaderTextbox">
            <div className="meetChatModalHeaderPrimary">
              <strong className="meetChatModalHeaderTitle">Meeting Name</strong>
              <span className="meetChatModalButtonRecord">
                <PlayOutlineIcon />
                Recorded Meeting
              </span>
            </div>
            <div className="meetChatModalDateTime">
            <Avatar src="https://rethink-competitions.s3.amazonaws.com/1708025287297_calendar.png" />
              2:30 pm - 4:30 pm, 12th June, 2024
            </div>
          </div>
        </div>
        <div className="meetChatModalContent">
          <div className="meetChatBlock">
            <div className="meetChatBox">
              <div className="messageDate">12th June, 2024</div>
              <div className="meetChatBoxHolder">
                <div className="meetChatBoxAvatar">
                  <AppNameAvater
                    user={{
                      firstName: "A",
                      lastName: "G",
                    }}
                  />
                </div>
                <div className="meetChatBoxMessage">
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
                  porro quas labore quos beatae nisi necessitatibus ea, soluta saepe
                  ullam ipsum at voluptatibus aut, iste fugit animi, ut repellat
                  perspiciatis!</p>
                  <span className="messageTime">2:30 pm</span>
                </div>
              </div>
            </div>
            <div className="meetChatBox">
              <div className="messageDate">12th June, 2024</div>
              <div className="meetChatBoxHolder">
                <div className="meetChatBoxAvatar">
                  <AppNameAvater
                    user={{
                      firstName: "A",
                      lastName: "G",
                    }}
                  />
                </div>
                <div className="meetChatBoxMessage">
                  <p>Lorem ipsum dolor sit amet. Et asperiores voluptatibus sit laborum aspernatur ut placeat rerum ea corrupti quasi eum nisi vero <a href="#">https://www.loremipzum.com/en/text-generator</a> vel velit consequatur.</p>
                  <span className="messageTime">2:32 pm</span>
                </div>
              </div>
            </div>
            <div className="meetChatBox">
              <div className="messageDate">12th June, 2024</div>
              <div className="meetChatBoxHolder">
                <div className="meetChatBoxAvatar">
                  <AppNameAvater
                    user={{
                      firstName: "A",
                      lastName: "G",
                    }}
                  />
                </div>
                <div className="meetChatBoxMessage">
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
                  porro quas labore quos beatae nisi necessitatibus ea, soluta saepe
                  ullam ipsum at voluptatibus aut, iste fugit animi, ut repellat
                  perspiciatis!</p>
                  <span className="messageTime">2:40 pm</span>
                </div>
              </div>
            </div>
            <div className="meetChatBox reverse">
              <div className="messageDate">12th June, 2024</div>
              <div className="meetChatBoxHolder">
                <div className="meetChatBoxAvatar">
                  <AppNameAvater
                    user={{
                      firstName: "A",
                      lastName: "G",
                    }}
                  />
                </div>
                <div className="meetChatBoxMessage">
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
                  porro quas labore quos beatae nisi necessitatibus ea, soluta saepe
                  ullam ipsum at voluptatibus aut, iste fugit animi, ut repellat
                  perspiciatis!</p>
                  <span className="messageTime">2:40 pm</span>
                </div>
              </div>
            </div>
            <div className="meetChatBox">
              <div className="messageDate">12th June, 2024</div>
              <div className="meetChatBoxHolder">
                <div className="meetChatBoxAvatar">
                  <AppNameAvater
                    user={{
                      firstName: "A",
                      lastName: "G",
                    }}
                  />
                </div>
                <div className="meetChatBoxMessage">
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
                  porro quas labore quos beatae nisi necessitatibus ea, soluta saepe
                  ullam ipsum at voluptatibus aut, iste fugit animi, ut repellat
                  perspiciatis!</p>
                  <span className="messageTime">2:45 pm</span>
                </div>
              </div>
            </div>
            <div className="meetChatBox reverse">
              <div className="messageDate">12th June, 2024</div>
              <div className="meetChatBoxHolder">
                <div className="meetChatBoxAvatar">
                  <AppNameAvater
                    user={{
                      firstName: "A",
                      lastName: "G",
                    }}
                  />
                </div>
                <div className="meetChatBoxMessage">
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
                  porro quas labore quos beatae nisi necessitatibus ea, soluta saepe
                  ullam ipsum at voluptatibus aut, iste fugit animi, ut repellat
                  perspiciatis!</p>
                  <span className="messageTime">2:45 pm</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppModal>
  );
};

export default ChatModalForMeet;
