import { Avatar, Button } from "antd";
import {
  EyeViewIcon,
  HeartIcon,
  BagIcon,
  LikedIcon,
} from "../../../../utility/iconsLibrary";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { notify } from "../../../../Redux/Actions";
import { useEffect, useState } from "react";

const LikedReward = ({
  product,
  handleRemoveLiked,
  userCoins,
  likes,
  orders,
}) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [data, setData] = useState(product);
  useEffect(() => {
    setData(product);
  }, [product]);

  return (
    <div className="likedDrawerItem">
      <div className="likedDrawerItemImage">
        <img src={data?.boxImage} alt={data?.name} />
        {/* <img
          src={
            data?.gallery?.filter((item) => item?.mediaType === "IMAGE")?.[0]
              ?.mediaSource
              ? data?.gallery?.filter(
                  (item) => item?.mediaType === "IMAGE"
                )?.[0]?.mediaSource
              : data?.cardImage
          }
          alt={data?.name}
        /> */}
        <span
          className="btnLiked"
          onClick={() => handleRemoveLiked(data?.productCode)}
        >
          <LikedIcon />
        </span>
      </div>
      <div className="likedDrawerItemTextbox">
        <div className="likedDrawerItemTextHead">
          <strong className="itemTitle">{data?.title}</strong>
          <span className="itemType">{data?.brand}</span>
          <div className="itemExploreInfoWrap">
            <div className="itemInfoStats">
              <span className="textViews">
                <EyeViewIcon />{" "}
                {data?.views == 1 ? "1 View" : `${data?.views} Views`}
              </span>
              <span className="textlikes">
                <LikedIcon /> {(likes || 0) === 1 ? "1 Like" : `${likes} Likes`}
              </span>
            </div>
            <span className="itemInfoStats">
              <BagIcon /> {orders?.length || 0}/{data?.total} claimed
            </span>
          </div>
        </div>
        <div className="likedDrawerItemButton">
          <Button
            className="buttonClaim"
            onClick={() => {
              if (data?.claimCoins > userCoins)
                dispatch(
                  notify({
                    type: "info",
                    message: "You don't have enough slam coins",
                  })
                );
              else if (data?.claimCoins === userCoins)
                dispatch(
                  notify({
                    type: "info",
                    message: "All the rewards have been claimed!",
                  })
                );
              else
                router.push(
                  `/auth/dashboard?rewardId=${data?.productCode}&claim=${true}`
                );
            }}
          >
            Claim for{" "}
            <img
              src="https://rethink-competitions.s3.amazonaws.com/1692726095439_image_151.png"
              alt="Image Description"
            />{" "}
            {data?.claimCoins}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LikedReward;
