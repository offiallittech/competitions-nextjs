import { Button, Image, Input } from "antd";
import { useEffect, useState } from "react";
import { isValidURL } from "../../../../utility/common";
import {
  CrossCircleIcon,
  CrossThickIcon,
} from "../../../../utility/iconsLibrary";
import Link from "next/link";

const SocialInput = ({ type, url, image, onChange, handleLinkRemove }) => {
  const [added, setAdded] = useState(false);
  const [link, setLink] = useState("");
  useEffect(() => {
    if (url) {
      setAdded(true);
      setLink(url);
    }
  }, [url]);
  const handleChange = (e) => {
    setAdded(false);
    setLink(e.target.value);
  };

  return (
    <>
      <div className="profileSocialField">
        <Image src={image} alt={type} />
        <Input
          placeholder="Enter Profile Link here..."
          value={link}
          onChange={handleChange}
        />

        {isValidURL(link) &&
        !added &&
        (type !== "Link"
          ? link?.toLowerCase()?.includes(type?.toLowerCase())
          : true) ? (
          <Button
            className="addButton"
            onClick={() => {
              setAdded(true);
              onChange(link);
            }}
          >
            Add
          </Button>
        ) : null}
        {link && added ? (
          <span
            className="deleteButton"
            onClick={() => {
              setLink("");
              handleLinkRemove();
            }}
          >
            <CrossThickIcon />
          </span>
        ) : null}
      </div>
      {link && !isValidURL(link) ? (
        <span className="errorMessage">
          {type === "Link"
            ? "Enter a valid link"
            : `Enter a valid profile link for ${type}`}
        </span>
      ) : link &&
        type !== "Link" &&
        !link?.toLowerCase()?.includes(type?.toLowerCase()) ? (
        <span className="errorMessage">
          {`Enter a valid profile link for ${type}`}
        </span>
      ) : null}
    </>
  );
};

export default SocialInput;
