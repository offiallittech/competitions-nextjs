import LikedReward from "../LikedReward";

const LikedRewards = ({ data, handleRemoveLiked, userCoins }) => {
  return (
    <div className="likedDrawerScroller">
      <div className="likedDrawerItemWrapper">
        {data?.map((item, idx) => (
          <LikedReward
            key={idx}
            product={item?.product ? item?.product : item}
            likes={item?.likes}
            orders={item?.orders}
            handleRemoveLiked={handleRemoveLiked}
            userCoins={userCoins}
          />
        ))}
      </div>
    </div>
  );
};

export default LikedRewards;
