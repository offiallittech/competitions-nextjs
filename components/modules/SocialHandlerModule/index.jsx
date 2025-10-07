import { Button, Image, Input } from "antd";
import AppModal from "../../AppModal";
import SocialInput from "./SocialInput";
import { useEffect, useState } from "react";
import { compareArrays } from "../../../utility/common";

const SocialHandlerModule = ({
  userLinks,
  isVisible,
  editData,
  onClose,
  onSubmit,
}) => {
  const [socials, setSocials] = useState({
    facebook: {
      link: userLinks?.find((link) => link?.social_type === "FACEBOOK")?.link
        ? userLinks?.find((link) => link?.social_type === "FACEBOOK")?.link
        : "",
      img: "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713255297514_Frame_239292_2.png",
      social_type: "FACEBOOK",
    },
    instagram: {
      link: userLinks?.find((link) => link?.social_type === "INSTAGRAM")?.link
        ? userLinks?.find((link) => link?.social_type === "INSTAGRAM")?.link
        : "",
      img: "https://rethink-competitions.s3.amazonaws.com/1713251106398_Frame_239292.png",
      social_type: "INSTAGRAM",
    },
    linkedin: {
      link: userLinks?.find((link) => link?.social_type === "LINKEDIN")?.link
        ? userLinks?.find((link) => link?.social_type === "LINKEDIN")?.link
        : "",
      img: "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713255226220_Frame_239292_1.png",
      social_type: "LINKEDIN",
    },
    youtube: {
      link: userLinks?.find((link) => link?.social_type === "YOUTUBE")?.link
        ? userLinks?.find((link) => link?.social_type === "YOUTUBE")?.link
        : "",
      img: "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713255374072_Frame_239292_3.png",
      social_type: "YOUTUBE",
    },
    twitter: {
      link: userLinks?.find((link) => link?.social_type === "TWITTER")?.link
        ? userLinks?.find((link) => link?.social_type === "TWITTER")?.link
        : "",
      img: "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713255428880_Frame_239292_4.png",
      social_type: "TWITTER",
    },
    links: !!userLinks?.filter((item) => item?.social_type === "LINK")?.length
      ? userLinks?.filter((item) => item?.social_type === "LINK")
      : [
          {
            link: "",
            img: "",
            social_type: "LINK",
          },
        ],
  });

  useEffect(() => {
    if (!!userLinks?.length && editData) {
      setSocials({
        facebook: userLinks?.find((link) => link?.social_type === "FACEBOOK")
          ? userLinks?.find((link) => link?.social_type === "FACEBOOK")
          : {
              link: "",
              img: "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713255297514_Frame_239292_2.png",
              social_type: "FACEBOOK",
            },
        instagram: userLinks?.find((link) => link?.social_type === "INSTAGRAM")
          ? userLinks?.find((link) => link?.social_type === "INSTAGRAM")
          : {
              link: "",
              img: "https://rethink-competitions.s3.amazonaws.com/1713251106398_Frame_239292.png",
              social_type: "INSTAGRAM",
            },
        linkedin: userLinks?.find((link) => link?.social_type === "LINKEDIN")
          ? userLinks?.find((link) => link?.social_type === "LINKEDIN")
          : {
              link: "",
              img: "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713255226220_Frame_239292_1.png",
              social_type: "LINKEDIN",
            },
        youtube: userLinks?.find((link) => link?.social_type === "YOUTUBE")
          ? userLinks?.find((link) => link?.social_type === "YOUTUBE")
          : {
              link: "",
              img: "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713255374072_Frame_239292_3.png",
              social_type: "YOUTUBE",
            },
        twitter: userLinks?.find((link) => link?.social_type === "TWITTER")
          ? userLinks?.find((link) => link?.social_type === "TWITTER")
          : {
              link: "",
              img: "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713255428880_Frame_239292_4.png",
              social_type: "TWITTER",
            },
        links: !!userLinks?.filter((item) => item?.social_type === "LINK")
          ?.length
          ? userLinks?.filter((item) => item?.social_type === "LINK")
          : [
              {
                link: "",
                img: "",
                social_type: "LINK",
              },
            ],
      });
    }
  }, [userLinks]);

  const handleSubmit = () => {
    let socialMediaArray = Object.keys(socials).map((key) => ({
      link: socials[key]?.link,
      img: socials[key]?.img,
      social_type: socials[key]?.social_type,
    }));
    socialMediaArray = socialMediaArray?.filter(
      (item) => item?.img || item?.link || item?.social_type
    );
    const linksArray = socials.links.map((linkObj) => ({
      link: linkObj?.link,
      img: linkObj?.img,
      social_type: linkObj?.social_type,
    }));
    const allMediaArray = [...socialMediaArray, ...linksArray];
    onSubmit(allMediaArray);
  };

  const handleLinkAdd = (link, index) => {
    const newLinks = socials?.links?.map((item, idx) =>
      idx === index
        ? {
            ...item,
            link,
            img: `https://www.google.com/s2/favicons?domain=${link}&sz=256`,
          }
        : item
    );

    setSocials((prev) => ({
      ...prev,
      links:
        !!newLinks?.filter(
          (it) => !it?.img?.includes("https://www.google.com/s2/favicons")
        )?.length || socials?.links?.length >= 3
          ? newLinks
          : [
              ...newLinks,
              {
                link: "",
                img: "",
                social_type: "LINK",
              },
            ],
    }));
  };

  const handleLinkRemove = (index) => {
    const newLinks = socials?.links?.filter((item, idx) => idx !== index);

    !!socials?.links?.filter(
      (item, idx) => !item?.img?.includes("https://www.google.com/s2/favicons")
    )?.length
      ? newLinks
      : [
          ...newLinks,
          {
            link: "",
            img: "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713255473346_Frame_239358.png",
            social_type: "LINK",
          },
        ];

    setSocials((prev) => ({
      ...prev,
      links: !!newLinks?.filter(
        (it) => !it?.img?.includes("https://www.google.com/s2/favicons")
      )?.length
        ? newLinks
        : [
            ...newLinks,
            {
              link: "",
              img: "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713255473346_Frame_239358.png",
              social_type: "LINK",
            },
          ],
    }));
  };

  const getDisability = () => {
    let socialMediaArray = Object.keys(socials).map((key) => ({
      link: socials[key]?.link,
      img: socials[key]?.img,
      social_type: socials[key]?.social_type,

      _id: socials[key]?._id,
    }));
    socialMediaArray = socialMediaArray?.filter(
      (item) => item?.img || item?.link || item?.social_type
    );
    const linksArray = socials.links.map((linkObj) => ({
      link: linkObj?.link,
      img: linkObj?.img,
      social_type: linkObj?.social_type,
      _id: linkObj?._id,
    }));
    const allMediaArray = [...socialMediaArray, ...linksArray];

    return compareArrays(allMediaArray, userLinks);
  };

  return (
    <AppModal
      className="profileSocialModal"
      isVisible={isVisible}
      onCancel={() => {
        onClose();
      }}
      destroyOnClose={true}
    >
      <div className="profileSocialModalContent">
        <div className="profileSocialModalHeader">
          <strong className="title">Add your Social Media Handles</strong>
          <p>Connect your profile to your social media and Portfolio Handles</p>
        </div>
        <div className="profileSocialModalBody">
          <div className="profileSocialRow">
            <SocialInput
              type={"Instagram"}
              image={socials?.instagram?.img}
              url={socials?.instagram?.link}
              onChange={(e) =>
                setSocials((prev) => ({
                  ...prev,
                  instagram: {
                    ...prev?.instagram,
                    link: e || "",
                  },
                }))
              }
              handleLinkRemove={(e) =>
                setSocials((prev) => ({
                  ...prev,
                  instagram: {
                    ...prev?.instagram,
                    link: e || "",
                  },
                }))
              }
            />
          </div>
          <div className="profileSocialRow">
            <SocialInput
              type={"LinkedIn"}
              image={socials?.linkedin?.img}
              url={socials?.linkedin?.link}
              onChange={(e) =>
                setSocials((prev) => ({
                  ...prev,
                  linkedin: {
                    ...prev?.linkedin,
                    link: e || "",
                  },
                }))
              }
              handleLinkRemove={(e) =>
                setSocials((prev) => ({
                  ...prev,
                  linkedin: {
                    ...prev?.linkedin,
                    link: e || "",
                  },
                }))
              }
            />
          </div>
          <div className="profileSocialRow">
            <SocialInput
              type={"Facebook"}
              image={socials?.facebook?.img}
              url={socials?.facebook?.link}
              onChange={(e) =>
                setSocials((prev) => ({
                  ...prev,
                  facebook: {
                    ...prev?.facebook,
                    link: e || "",
                  },
                }))
              }
              handleLinkRemove={(e) =>
                setSocials((prev) => ({
                  ...prev,
                  facebook: {
                    ...prev?.facebook,
                    link: e || "",
                  },
                }))
              }
            />
          </div>
          <div className="profileSocialRow">
            <SocialInput
              type={"Youtube"}
              image={socials?.youtube?.img}
              url={socials?.youtube?.link}
              onChange={(e) =>
                setSocials((prev) => ({
                  ...prev,
                  youtube: {
                    ...prev?.youtube,
                    link: e || "",
                  },
                }))
              }
              handleLinkRemove={(e) =>
                setSocials((prev) => ({
                  ...prev,
                  youtube: {
                    ...prev?.youtube,
                    link: e || "",
                  },
                }))
              }
            />
          </div>
          <div className="profileSocialRow">
            <SocialInput
              type={"Twitter"}
              image={socials?.twitter?.img}
              url={socials?.twitter?.link}
              onChange={(e) =>
                setSocials((prev) => ({
                  ...prev,
                  twitter: {
                    ...prev?.twitter,
                    link: e || "",
                  },
                }))
              }
              handleLinkRemove={(e) =>
                setSocials((prev) => ({
                  ...prev,
                  twitter: {
                    ...prev?.twitter,
                    link: e || "",
                  },
                }))
              }
            />
          </div>
          <span className="seperator">OR</span>
          {socials?.links?.map((link, index) => (
            <div className="profileSocialRow">
              <SocialInput
                key={Math.floor(Math.random() * 100) + 1}
                type={"Link"}
                url={link?.link}
                image={
                  link?.img
                    ? link?.img
                    : "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1713255473346_Frame_239358.png"
                }
                onChange={(e) => handleLinkAdd(e, index)}
                handleLinkRemove={() => handleLinkRemove(index)}
              />
            </div>
          ))}
        </div>
        <div className="profileSocialModalFooter">
          <Button type="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="primary"
            disabled={
              editData
                ? getDisability()
                : !(
                    !!Object.values(socials)
                      ?.filter((val) => !Array.isArray(val))
                      .filter((social) => social.link)?.length ||
                    !!socials.links.filter((link) => link.link)?.length
                  )
            }
            onClick={handleSubmit}
          >
            {editData ? "Update" : "Save"}
          </Button>
        </div>
      </div>
    </AppModal>
  );
};

export default SocialHandlerModule;
