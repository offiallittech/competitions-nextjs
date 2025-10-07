import { Avatar, Button, Image, Input, Modal, Select } from "antd";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import moment from "moment";
import { useRouter } from "next/router";
import { memo, useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import OtpInput from "react-otp-input";
import { useDispatch, useSelector } from "react-redux";
import { notify } from "../../../../Redux/Actions";
import Api from "../../../../services";
import { auth } from "../../../../services/firebase.config";
import {
  ArrowBackIcon,
  BagIcon,
  EditPencilIcon,
  ExplainCircleIcon,
  EyeViewIcon,
  HeartIcon,
  HeartOutlineIcon,
  InfoCircleIcon,
  LikedIcon,
  PinIcon,
  ShareIcon,
  VerifiedIcon,
} from "../../../../utility/iconsLibrary";
import RewardDrawer from "../../../RewardDrawer";
import CustomChildModal from "../RewardsModals/CustomChildModal";
import {
  FacebookShareButton,
  FacebookIcon,
  WhatsappShareButton,
  WhatsappIcon,
  LinkedinShareButton,
  LinkedinIcon,
  TwitterShareButton,
  TwitterIcon,
  EmailShareButton,
  EmailIcon,
} from "react-share";
import { toast } from "react-toastify";
import {
  decodeBase64,
  encodeBase64,
  generateTransactionID,
} from "../../../../utility/common";
import AppModal from "../../../AppModal";
import { PHONEPE_MERCHANT_ID } from "../../../../utility/constants";

const RewardDetail = memo(
  ({ rewardDetail, handleLiked, userCoins, likedRewards }) => {
    const dispatch = useDispatch();
    const router = useRouter();

    const user = useSelector((state) => state.auth.user);

    const [rewardsList, setRewardsList] = useState([]);
    const [isOpenDrawer, setOpenDrawer] = useState(false);
    const [checkoutStep, setCheckoutStep] = useState(1);
    const [readMore, setReadMore] = useState(false);

    const toggleReadMore = () => setReadMore((prev) => !prev);

    const [purchaseModal, setPurchaseModal] = useState(false);
    const [otp, setOtp] = useState();
    const [phone, setPhone] = useState();
    const [isEditable, setIsEditable] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);

    const [addresses, setAddresses] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState();
    const [addAddress, setAddAddress] = useState({});
    const [state, setState] = useState(null);
    const [city, setCity] = useState(null);

    const [claimInvalid, setClaimInvalid] = useState(false);

    const toggleClaimValidation = () => setClaimInvalid((prev) => !prev);

    const [paymentBtnLoading, setPaymentBtnLoading] = useState(false);

    const shareableUrl =
      process.env.NEXT_PUBLIC_NEXT_URL +
      "/auth/dashboard?rewardId=" +
      rewardDetail.productCode;

    const [shareModal, setShareModal] = useState(false);

    const processingRewardClaim = async (token) => {
      const data = decodeBase64(token);

      const statusResponse = await Api.get(
        `/payment/checkStatus/${data.merchantTransactionId}`
      );

      if (statusResponse?.code && statusResponse?.result) {
        setPurchaseModal(true);
        await Api.post("/rewardStore/claim", {
          productCode: data.productCode,
          addressCode: data.addressCode,
          phoneNumber: data.phoneNumber,
          isPhoneVerified: data.isPhoneVerified,
          deliveryCharges: data.deliveryCharges,
          totalAmount: data.totalAmount,
          transactionId: statusResponse?.result?.transaction?._id,
        });
      }
    };

    useEffect(() => {
      if (router.query.claim) setOpenDrawer(true);

      if (router.query.token) {
        processingRewardClaim(router.query.token);
      }
    }, [router]);

    const handleRewardViews = async (productCode) => {
      const res = await Api.get(`/rewardStore/products/${productCode}/views`);
    };

    const getRewardsByCategory = async (categoryCode) => {
      const res = await Api.get(`/rewardStore/products/all/${categoryCode}`);
      if (res?.code && !!res?.result?.length) setRewardsList(res?.result);
    };

    const getAllAddressesAdded = async () => {
      const res = await Api.get(`/user/addresses`);
      if (res?.code && !!res?.result?.length) setAddresses(res?.result);
    };

    useEffect(() => {
      if (rewardDetail?.categoryCode) {
        getRewardsByCategory(rewardDetail?.categoryCode);
      }
      if (rewardDetail?.productCode) {
        handleRewardViews(rewardDetail?.productCode);
      }
      getAllAddressesAdded();
      const container = document.getElementById("scrolling-id");
      container.scrollIntoView({ behavior: "smooth" });
      // container.scrollTo({
      //   top: 0,
      //   behavior: "smooth",
      // });
    }, [rewardDetail]);

    const generateRecaptcha = () => {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
          callback: (response) => {
            // reCAPTCHA solved, allow signInWithPhoneNumber.
          },
        }
      );
    };

    const requestOtp = async (phoneNumber) => {
      if (phoneNumber?.length === 13) {
        if (!window.recaptchaVerifier) generateRecaptcha();
        let appVerifier = window.recaptchaVerifier;
        await signInWithPhoneNumber(auth, phoneNumber, appVerifier)
          .then((response) => {
            dispatch(
              notify({
                message: `OTP sent Successfully to ${phoneNumber}`,
                type: "success",
              })
            );
            window.confirmationResult = response;
            setCheckoutStep(4);
          })
          .catch((error) => console.log("ee", error));
      } else {
        dispatch(
          notify({
            message: `Enter a valid phone number`,
            type: "info",
          })
        );
      }
    };

    const verifyOtp = (otp) => {
      if (otp?.length === 6) {
        let confirmationResult = window.confirmationResult;
        confirmationResult
          .confirm(otp)
          .then((result) => {
            setCheckoutStep(2);
            setOtpVerified(true);
            dispatch(
              notify({
                message: `OTP Verified successfully`,
                type: "success",
              })
            );
            setOtp("");
          })
          .catch((error) => {
            setOtp("");
            dispatch(
              notify({
                message: `Wrong OTP`,
                type: "info",
              })
            );
          });
      }
    };

    const responsive = {
      desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 3,
        paritialVisibilityGutter: 0,
      },
      tablet: {
        breakpoint: { max: 1024, min: 699 },
        items: 2,
        paritialVisibilityGutter: 50,
      },
      mobile: {
        breakpoint: { max: 699, min: 0 },
        items: 1,
        paritialVisibilityGutter: 30,
      },
    };

    const indianStates = [
      {
        label: "Andaman and Nicobar Islands",
        value: "Andaman and Nicobar Islands",
      },
      { label: "Andhra Pradesh", value: "Andhra Pradesh" },
      { label: "Arunachal Pradesh", value: "Arunachal Pradesh" },
      { label: "Assam", value: "Assam" },
      { label: "Bihar", value: "Bihar" },
      { label: "Chandigarh", value: "Chandigarh" },
      { label: "Chhattisgarh", value: "Chhattisgarh" },
      {
        label: "Dadra and Nagar Haveli and Daman and Diu",
        value: "Dadra and Nagar Haveli and Daman and Diu",
      },
      { label: "Delhi", value: "Delhi" },
      { label: "Goa", value: "Goa" },
      { label: "Gujarat", value: "Gujarat" },
      { label: "Haryana", value: "Haryana" },
      { label: "Himachal Pradesh", value: "Himachal Pradesh" },
      { label: "Jammu and Kashmir", value: "Jammu and Kashmir" },
      { label: "Jharkhand", value: "Jharkhand" },
      { label: "Karnataka", value: "Karnataka" },
      { label: "Kerala", value: "Kerala" },
      { label: "Ladakh", value: "Ladakh" },
      { label: "Lakshadweep", value: "Lakshadweep" },
      { label: "Madhya Pradesh", value: "Madhya Pradesh" },
      { label: "Maharashtra", value: "Maharashtra" },
      { label: "Manipur", value: "Manipur" },
      { label: "Meghalaya", value: "Meghalaya" },
      { label: "Mizoram", value: "Mizoram" },
      { label: "Nagaland", value: "Nagaland" },
      { label: "Odisha", value: "Odisha" },
      { label: "Puducherry", value: "Puducherry" },
      { label: "Punjab", value: "Punjab" },
      { label: "Rajasthan", value: "Rajasthan" },
      { label: "Sikkim", value: "Sikkim" },
      { label: "Tamil Nadu", value: "Tamil Nadu" },
      { label: "Telangana", value: "Telangana" },
      { label: "Tripura", value: "Tripura" },
      { label: "Uttar Pradesh", value: "Uttar Pradesh" },
      { label: "Uttarakhand", value: "Uttarakhand" },
      { label: "West Bengal", value: "West Bengal" },
    ];

    const indianCities = [
      { label: "Mumbai", value: "Mumbai" },
      { label: "Delhi", value: "Delhi" },
      { label: "Bangalore", value: "Bangalore" },
      { label: "Kolkata", value: "Kolkata" },
      { label: "Chennai", value: "Chennai" },
      { label: "Hyderabad", value: "Hyderabad" },
      { label: "Pune", value: "Pune" },
      { label: "Ahmedabad", value: "Ahmedabad" },
      { label: "Surat", value: "Surat" },
      { label: "Jaipur", value: "Jaipur" },
      { label: "Lucknow", value: "Lucknow" },
      { label: "Kanpur", value: "Kanpur" },
      { label: "Nagpur", value: "Nagpur" },
      { label: "Visakhapatnam", value: "Visakhapatnam" },
      { label: "Indore", value: "Indore" },
      { label: "Thane", value: "Thane" },
      { label: "Bhopal", value: "Bhopal" },
      { label: "Patna", value: "Patna" },
      { label: "Vadodara", value: "Vadodara" },
      { label: "Ghaziabad", value: "Ghaziabad" },
      { label: "Ludhiana", value: "Ludhiana" },
      { label: "Coimbatore", value: "Coimbatore" },
      { label: "Agra", value: "Agra" },
      { label: "Madurai", value: "Madurai" },
      { label: "Nashik", value: "Nashik" },
      { label: "Vijayawada", value: "Vijayawada" },
      { label: "Faridabad", value: "Faridabad" },
      { label: "Meerut", value: "Meerut" },
      { label: "Rajkot", value: "Rajkot" },
      { label: "Varanasi", value: "Varanasi" },
      { label: "Srinagar", value: "Srinagar" },
      { label: "Aurangabad", value: "Aurangabad" },
      { label: "Dhanbad", value: "Dhanbad" },
      { label: "Amritsar", value: "Amritsar" },
      { label: "Navi Mumbai", value: "Navi Mumbai" },
      { label: "Allahabad", value: "Allahabad" },
      { label: "Ranchi", value: "Ranchi" },
      { label: "Howrah", value: "Howrah" },
      { label: "Jabalpur", value: "Jabalpur" },
      { label: "Gwalior", value: "Gwalior" },
      { label: "Vijayawada", value: "Vijayawada" },
      { label: "Jodhpur", value: "Jodhpur" },
      { label: "Raipur", value: "Raipur" },
      { label: "Kota", value: "Kota" },
      { label: "Guwahati", value: "Guwahati" },
      { label: "Chandigarh", value: "Chandigarh" },
      { label: "Thiruvananthapuram", value: "Thiruvananthapuram" },
      { label: "Solapur", value: "Solapur" },
      { label: "Hubli-Dharwad", value: "Hubli-Dharwad" },
      { label: "Tiruchirappalli", value: "Tiruchirappalli" },
      { label: "Bareilly", value: "Bareilly" },
      { label: "Moradabad", value: "Moradabad" },
      { label: "Mysore", value: "Mysore" },
      { label: "Tiruppur", value: "Tiruppur" },
      { label: "Gurgaon", value: "Gurgaon" },
      { label: "Aligarh", value: "Aligarh" },
      { label: "Jalandhar", value: "Jalandhar" },
      { label: "Bhubaneswar", value: "Bhubaneswar" },
      { label: "Salem", value: "Salem" },
      { label: "Warangal", value: "Warangal" },
      { label: "Guntur", value: "Guntur" },
      { label: "Saharanpur", value: "Saharanpur" },
      { label: "Gorakhpur", value: "Gorakhpur" },
      { label: "Bhiwandi", value: "Bhiwandi" },
      { label: "Kochi (Cochin)", value: "Kochi (Cochin)" },
      { label: "Jammu", value: "Jammu" },
      { label: "Jamshedpur", value: "Jamshedpur" },
      { label: "Mangalore", value: "Mangalore" },
      { label: "Kollam", value: "Kollam" },
      { label: "Noida", value: "Noida" },
      { label: "Firozabad", value: "Firozabad" },
      { label: "Bhilai", value: "Bhilai" },
      { label: "Cuttack", value: "Cuttack" },
      { label: "Ajmer", value: "Ajmer" },
      { label: "Jamnagar", value: "Jamnagar" },
      { label: "Bhavnagar", value: "Bhavnagar" },
      { label: "Udaipur", value: "Udaipur" },
      { label: "Amravati", value: "Amravati" },
      { label: "Malegaon", value: "Malegaon" },
      { label: "Kolhapur", value: "Kolhapur" },
      { label: "Akola", value: "Akola" },
      { label: "Ujjain", value: "Ujjain" },
      { label: "Gulbarga", value: "Gulbarga" },
      { label: "Siliguri", value: "Siliguri" },
      { label: "Jhansi", value: "Jhansi" },
      { label: "Ulhasnagar", value: "Ulhasnagar" },
      { label: "Nellore", value: "Nellore" },
      { label: "Jammu", value: "Jammu" },
      { label: "Sangli-Miraj & Kupwad", value: "Sangli-Miraj & Kupwad" },
      { label: "Belgaum", value: "Belgaum" },
      { label: "Jamnagar", value: "Jamnagar" },
      { label: "Ambattur", value: "Ambattur" },
      { label: "Rourkela", value: "Rourkela" },
      { label: "Kota", value: "Kota" },
      { label: "Raichur", value: "Raichur" },
      { label: "Jalgaon", value: "Jalgaon" },
      { label: "Malegaon", value: "Malegaon" },
      { label: "Bhagalpur", value: "Bhagalpur" },
      { label: "Jhansi", value: "Jhansi" },
      { label: "Mathura", value: "Mathura" },
    ];

    // Check if all the properties of an object are empty or not
    function areAllPropertiesNotEmpty(obj) {
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          if (!obj[key]) {
            return false;
          }
        }
      }
      return true;
    }

    const onSaveAddress = async () => {
      const res = await Api.post("/user/createAddress", addAddress);
      if (res?.code && res?.result) {
        setAddAddress(null);
        getAllAddressesAdded();
        setCheckoutStep(2);
      }
    };

    const onPurchaseReward = async () => {
      setPaymentBtnLoading(true);
      const merchantTransactionId = generateTransactionID(PHONEPE_MERCHANT_ID);
      const payload = {
        merchantTransactionId,
        productCode: rewardDetail?.productCode,
        addressCode: selectedAddress?.addressCode,
        phoneNumber: `+91${phone}`,
        isPhoneVerified: otpVerified,
        deliveryCharges: 0,
        totalAmount: 0,
      };

      const encodedPayload = encodeBase64(payload);

      const res = await Api.post("/payment/initiatePayment", {
        merchantTransactionId, // MT7850590068188104
        amount: 100,
        redirectUrl:
          process.env.NEXT_PUBLIC_NEXT_URL +
          "/auth/dashboard?rewardId=" +
          rewardDetail?.productCode +
          "&token=" +
          encodedPayload,
        redirectMode: "REDIRECT",
      });
      if (res?.code && res?.result) {
        setPaymentBtnLoading(false);
        window.location.replace(
          res.result.data.instrumentResponse.redirectInfo.url
        );
      } else {
        setPaymentBtnLoading(false);
        dispatch(notify({ type: "error", message: res?.message }));
      }
      // const res = await Api.post(`/rewardStore/claim`, payload);
      // if (res?.code) {
      //   setPurchaseModal(true);
      //   setOpenDrawer(false);
      //   setOtpVerified(false);
      //   setSelectedAddress(null);
      //   setPhone("");
      // }
    };

    const ButtonGroup = ({ next, previous, goToSlide, ...rest }) => {
      const {
        carouselState: { currentSlide, totalItems, slidesToShow },
      } = rest;

      return (
        <div className="carouselButtonGroup">
          <Button
            className={currentSlide === 0 ? "disabled" : ""}
            onClick={() => previous()}
          >
            <ArrowBackIcon />
          </Button>
          <Button
            onClick={() => next()}
            className={
              currentSlide === totalItems - slidesToShow ? "disabled" : ""
            }
          >
            <ArrowBackIcon />
          </Button>
          {/* <Button onClick={() => goToSlide(currentSlide + 1)}>
            {" "}
            Go to any slide{" "}
          </Button> */}
        </div>
      );
    };

    const filterStates = () => {
      return indianStates.filter(
        (option) =>
          option.label.toLowerCase().includes(state?.toLowerCase()) || !state
      );
    };
    const filterCities = () => {
      return indianCities.filter(
        (option) =>
          option.label.toLowerCase().includes(city?.toLowerCase()) || !city
      );
    };

    useEffect(() => {
      if (user) {
        setPhone(user?.phoneNumber?.number);
        setOtpVerified(user?.isPhoneVerified);
      }
    }, [user]);
    return (
      <>
        <div className="rewardExploreDetailContent">
          <div className="rewardProductExplore">
            <div className="rewardProductImages">
              {rewardDetail?.gallery?.map((file) => (
                <div className="imageHolder">
                  {file?.mediaType === "IMAGE" ? (
                    <Image src={file?.mediaSource} alt="image" />
                  ) : (
                    <video src={file?.mediaSource} controls />
                  )}
                  {/* <span className="playButton">
                <PlayIcon />
              </span> */}
                </div>
              ))}

              {/* <div className="imageHolder">
            <img
              src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1692895085587_image02.jpg"
              alt="Image Description"
            />
          </div> */}
            </div>
            <div className="rewardProductDetails">
              <div className="rewardProductDetailsInfo">
                <h1 className="productHeading">{rewardDetail?.detail}</h1>
                <strong className="itemType">{rewardDetail?.brand}</strong>
                <ul className="metaItems">
                  <li
                    className="text"
                    onClick={() => handleLiked(rewardDetail?.productCode)}
                  >
                    {!likedRewards?.filter(
                      (item) => item?.productCode === rewardDetail?.productCode
                    )?.length ? (
                      <HeartOutlineIcon className="heartIcon" />
                    ) : (
                      <span className="anticon heartIcon">
                        <HeartIcon />
                      </span>
                    )}{" "}
                    <span>
                      {!likedRewards?.filter(
                        (item) =>
                          item?.productCode === rewardDetail?.productCode
                      )?.length
                        ? "Mark as Favourite"
                        : "Remove from Favourite"}
                    </span>
                  </li>
                  <li onClick={() => setShareModal(true)}>
                    <ShareIcon className="shareIcon" />{" "}
                    <span className="text">Share</span>
                  </li>
                </ul>
                <div className="textbox">
                  {rewardDetail?.description?.length < 500
                    ? rewardDetail?.description
                    : readMore
                    ? rewardDetail?.description
                    : rewardDetail?.description?.slice(0, 500) + "..."}
                </div>
                {rewardDetail?.description?.length > 500 && (
                  <span className="readMoreLink" onClick={toggleReadMore}>
                    {readMore ? "Read Less" : "Read More"}
                  </span>
                )}
                <div className="itemExploreInfoWrap">
                  <div className="itemInfoStats">
                    <span className="textViews">
                      <EyeViewIcon />{" "}
                      {rewardDetail?.views === 1
                        ? rewardDetail?.views + " View"
                        : rewardDetail?.views + " Views"}
                    </span>
                    <span className="textlikes">
                      <LikedIcon />{" "}
                      {rewardDetail?.likes === 1
                        ? rewardDetail?.likes + " Like"
                        : rewardDetail?.likes + " Likes"}
                    </span>
                  </div>
                  <span className="itemInfoStats">
                    <BagIcon /> {rewardDetail?.orders?.length || 0}/
                    {rewardDetail?.total} claimed
                  </span>
                </div>
                <div className="likedDrawerItemButton">
                  <Button
                    className={`buttonClaim ${
                      rewardDetail?.claimCoins > userCoins &&
                      "buttonClaimDisabled"
                    }`}
                    // disabled={rewardDetail?.claimCoins > userCoins}
                    onClick={() => {
                      if (rewardDetail?.claimCoins > userCoins) {
                        // toggleClaimValidation();
                        setClaimInvalid(true);
                      } else if (
                        rewardDetail?.orders?.length >= rewardDetail?.total
                      )
                        dispatch(
                          notify({
                            type: "info",
                            message: "All the rewards have been claimed!",
                          })
                        );
                      else setOpenDrawer(true);
                    }}
                  >
                    Claim for{" "}
                    <img
                      src="https://rethink-competitions.s3.amazonaws.com/1692726095439_image_151.png"
                      alt="Image Description"
                    />{" "}
                    {rewardDetail?.claimCoins}
                  </Button>
                </div>
                {claimInvalid && (
                  <p className="claimCoinsStatus">
                    {/* <img
                      src="https://rethink-competitions.s3.amazonaws.com/1695198863111_Group_3874.png"
                      alt="Not found"
                    /> */}
                    <ExplainCircleIcon /> Earn{" "}
                    <span className="purpleText">
                      {" "}
                      {(rewardDetail?.claimCoins - userCoins).toFixed(2)}
                    </span>{" "}
                    more coins to be able to avail this Reward
                  </p>
                )}
              </div>
              {!!rewardDetail?.orders?.length && (
                <div className="itemClaimedBlock">
                  <strong className="title">Claimed By</strong>
                  <Carousel responsive={responsive} autoplay={false}>
                    {rewardDetail?.orders?.map((item) => (
                      <div className="itemClaimedBox">
                        <div className="itemClaimedAvatar">
                          {item?.user?.imageURL ? (
                            <Avatar src={item?.user?.imageURL} />
                          ) : (
                            <Avatar
                              src={
                                "https://rethink-competitions.s3.ap-south-1.amazonaws.com/1655749770162_defaultimage.png"
                              }
                            />
                            // <AppNameAvater
                            //   user={{
                            //     firstName: item?.user?.fName,
                            //     lastName: item?.user?.lName,
                            //   }}
                            // />
                          )}
                        </div>
                        <div className="itemClaimedTextbox">
                          <strong className="userName">
                            {item?.user?.fName} {item?.user?.lName}
                          </strong>
                          <time className="date">
                            {moment(item?.createdAt).format("DD MMM, YYYY")}
                          </time>
                        </div>
                      </div>
                    ))}
                  </Carousel>
                </div>
              )}
            </div>
          </div>
          {!!rewardsList?.filter(
            (item) => item?.productCode !== rewardDetail?.productCode
          )?.length && (
            <div className="similarRewardsBlock">
              <div className="similarRewardsBlockHeader">
                <h2>Similar Rewards</h2>
                <p>
                  People who viewed {rewardDetail?.title} also viewed these
                  products
                </p>
              </div>
              <div className="similarRewardsBlockSlider">
                <Carousel
                  responsive={responsive}
                  autoplay={false}
                  arrows={false}
                  customButtonGroup={<ButtonGroup />}
                >
                  {rewardsList
                    ?.filter(
                      (item) => item?.productCode !== rewardDetail?.productCode
                    )
                    ?.map((data) => (
                      <div
                        className="rewardExploreListItem textWhite"
                        onClick={() => {
                          // toggleClaimValidation();
                          setClaimInvalid(false);
                          router.push(
                            `/auth/dashboard?rewardId=${data?.productCode}`
                          );
                        }}
                      >
                        <div className="rewardImage">
                          <img src={data?.cardImage} alt="Image Description" />
                        </div>
                        <div className="rewardImageCaption">
                          <div className="rewardInfoHead">
                            <span className="textViews">
                              <EyeViewIcon />
                              {data?.views}
                            </span>
                            <strong className="itemTitle">{data?.title}</strong>
                            <span className="itemType">{data?.brand}</span>
                          </div>
                          <div className="rewardInfoFoot">
                            <div className="rewardPoints">
                              <img
                                src="https://rethink-competitions.s3.amazonaws.com/1692726095439_image_151.png"
                                alt="Image Description"
                              />
                              {data?.claimCoins}
                            </div>
                            <div className="buttonLiked">
                              <HeartOutlineIcon />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                </Carousel>
              </div>
            </div>
          )}
          <RewardDrawer
            closable={false}
            open={isOpenDrawer}
            onClose={() => setOpenDrawer(false)}
          >
            {checkoutStep === 1 && (
              <div className="rewardCheckoutDrawer productDetailsDrawer">
                <div className="likedDrawerScroller">
                  <div className="rewardCheckoutDrawerWrap">
                    <div className="rewardCheckoutDrawerHeader">
                      <div className="rewardCheckoutDrawerImage">
                        <Image src={rewardDetail?.boxImage} />
                      </div>
                      <div className="rewardCheckoutDrawerHeaderTextbox">
                        <h1 className="productTitle">{rewardDetail?.detail}</h1>
                        <strong className="brandName">
                          {rewardDetail?.brand}
                        </strong>
                        {/* <div className="earnedCoins">
                          <div className="iconImg">
                            <img
                              src="https://rethink-competitions.s3.amazonaws.com/1692726095439_image_151.png"
                              alt="Image Description"
                            />
                          </div>
                          <span className="points">
                            {rewardDetail?.claimCoins}
                          </span>
                        </div> */}
                      </div>
                    </div>
                    <div className="rewardCheckoutDrawerContent">
                      <div className="cartItemRow">
                        <div className="cartItemTextbox">
                          <strong className="title">Product Total</strong>
                          <span className="taxNote">*Inclusive of Taxes</span>
                        </div>
                        <div className="cartItemPrice">
                          <div className="earnedCoins">
                            <div className="iconImg">
                              <img
                                src="https://rethink-competitions.s3.amazonaws.com/1692726095439_image_151.png"
                                alt="Image Description"
                              />
                            </div>
                            <span className="points">
                              {rewardDetail?.claimCoins}
                            </span>
                          </div>
                        </div>
                      </div>
                      {/* <div className="cartItemRow">
                        <div className="cartItemTextbox">
                          <strong className="title">Delivery Fee</strong>
                        </div>
                        <div className="cartItemPrice">
                          <strong className="price">₹ 100</strong>
                        </div>
                      </div> */}
                      <div className="cartItemRow cartItemRowTotal">
                        <div className="cartItemTextbox">
                          <strong className="title">Amount Payable</strong>
                        </div>
                        <div className="cartItemPrice">
                          <div className="rewardWallet">
                            {/* <img src="https://rethink-competitions.s3.amazonaws.com/1692284689449_image_527.png" /> */}
                            <img
                              src="https://rethink-competitions.s3.amazonaws.com/1692726095439_image_151.png"
                              alt="Image Description"
                            />
                            <span className="text">
                              {rewardDetail?.claimCoins}
                              {/* {userCoins?.toFixed(2)} */}
                              {/* <span> -{rewardDetail?.claimCoins}</span>{" "} */}
                            </span>
                          </div>
                          {/* <strong className="price">₹ 100</strong> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="rewardCheckoutDrawerFooter">
                  <Button
                    className="buttonCheckout"
                    onClick={() => setCheckoutStep(2)}
                  >
                    Checkout
                  </Button>
                </div>
              </div>
            )}
            {checkoutStep === 2 && (
              <div className="rewardCheckoutDrawer innerCheckoutDrawer">
                <div className="rewardCheckoutDrawerBackHead">
                  <ArrowBackIcon
                    className="iconBack"
                    onClick={() => setCheckoutStep(1)}
                  />
                  <strong className="subtitle">Billing</strong>
                </div>
                <div className="likedDrawerScroller">
                  <div className="rewardCheckoutDrawerWrap">
                    <div className="rewardCheckoutDrawerHeader">
                      <div className="rewardCheckoutDrawerImage">
                        <Image src={rewardDetail?.boxImage} />
                      </div>
                      <div className="rewardCheckoutDrawerHeaderTextbox">
                        <h1 className="productTitle">{rewardDetail?.detail}</h1>
                        <strong className="brandName">
                          {rewardDetail?.brand}
                        </strong>
                        {/* <div className="earnedCoins">
                          <div className="iconImg">
                            <img
                              src="https://rethink-competitions.s3.amazonaws.com/1692726095439_image_151.png"
                              alt="Image Description"
                            />
                          </div>
                          <span className="points">
                            {rewardDetail?.claimCoins}
                          </span>
                        </div> */}
                      </div>
                    </div>
                    <div className="rewardCheckoutDrawerContent">
                      <div className="shippingBlock">
                        <strong className="title">
                          Select Delivery Address
                        </strong>
                        {addresses?.map((item) => (
                          <div className="addressBox">
                            <Button
                              className={`btnSelect ${
                                selectedAddress?.addressCode ===
                                  item?.addressCode && "activeAddress"
                              }`}
                              onClick={() => setSelectedAddress(item)}
                            >
                              Select
                            </Button>
                            <address>
                              <PinIcon />
                              <span>
                                {item?.house}, {item?.city}, {item?.state}
                              </span>
                            </address>
                            <span className="text">{item?.street}</span>
                            <span className="text">{item?.pinCode}</span>
                          </div>
                        ))}
                      </div>
                      <div className="buttonWrap">
                        <Button
                          className="buttonOutline"
                          onClick={() => setCheckoutStep(3)}
                        >
                          + Add Address
                        </Button>
                      </div>
                      <div className="shippingBlock">
                        <div className="shippingWrap">
                          <strong className="title">
                            Enter Contact Detail
                          </strong>
                          {otpVerified ? (
                            <Button
                              className="buttonPhoneEdit"
                              id="sign-in-button"
                              onClick={() => {
                                setIsEditable(true);
                                setOtpVerified(false);
                              }}
                            >
                              <EditPencilIcon />
                            </Button>
                          ) : null}
                        </div>
                        <div className="shippingNumberInput">
                          <strong className="code">91</strong>
                          <div className="inputWrap">
                            <Input
                              type="number"
                              value={phone}
                              onChange={(e) =>
                                !otpVerified ? setPhone(e.target.value) : null
                              }
                              placeholder="00000 00000"
                            />
                          </div>

                          {!otpVerified ? (
                            <Button
                              className="btnVerify"
                              id="sign-in-button"
                              onClick={() => requestOtp(`+91${phone}`)}
                            >
                              verify
                            </Button>
                          ) : (
                            <VerifiedIcon />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="rewardCheckoutDrawerFooter">
                  <Button
                    className="buttonCheckout"
                    disabled={!selectedAddress || !otpVerified}
                    // onClick={() => setCheckoutStep(5)}
                    onClick={() => {
                      setTimeout(() => {
                        setOpenDrawer(false);
                        setPurchaseModal(true);
                      }, 2000);
                    }}
                  >
                    Confirm Purchase
                  </Button>
                </div>
              </div>
            )}
            {checkoutStep === 3 && (
              <div className="rewardCheckoutDrawer innerCheckoutDrawer">
                <div className="rewardCheckoutDrawerBackHead">
                  <ArrowBackIcon
                    className="iconBack"
                    onClick={() => setCheckoutStep(2)}
                  />
                  <strong className="subtitle">Add New Address</strong>
                </div>
                <div className="likedDrawerScroller">
                  <div className="rewardCheckoutDrawerWrap">
                    <div className="rewardCheckoutDrawerContent">
                      <div className="rewardCheckoutAddressForm">
                        <div className="rewardCheckoutAddressFormFiled">
                          <label>House/flat/floor No.</label>
                          <Input
                            type="text"
                            placeholder="Eg: No. 64, 5th Floor, E block"
                            value={addAddress?.house}
                            onChange={(e) =>
                              setAddAddress((prev) => ({
                                ...prev,
                                house: e.target.value,
                              }))
                            }
                          />
                        </div>
                        <div className="rewardCheckoutAddressFormFiled">
                          <label>Apartment/Road/Area</label>
                          <Input
                            type="text"
                            placeholder="Eg: Sannidhi Apartments, Rajkumar Road, Rajajinagar"
                            value={addAddress?.street}
                            onChange={(e) =>
                              setAddAddress((prev) => ({
                                ...prev,
                                street: e.target.value,
                              }))
                            }
                          />
                        </div>
                        <div className="rewardCheckoutAddressFormFiled">
                          <label>State</label>
                          <Select
                            options={filterStates()}
                            placeholder="Eg: No. 64, 5th Floor, E block"
                            showSearch
                            onSearch={(e) => {
                              setState(e);
                            }}
                            value={
                              addAddress?.state
                                ? {
                                    label: addAddress?.state,
                                    value: addAddress?.state,
                                  }
                                : null
                            }
                            onChange={(e) =>
                              setAddAddress((prev) => ({
                                ...prev,
                                state: e,
                              }))
                            }
                            onBlur={(e) => {
                              e.preventDefault();
                            }}
                            onKeyDown={(e) => {
                              if (!filterStates()?.length) {
                                if (
                                  e.key === "Enter" &&
                                  e.target.value.trim() === ""
                                )
                                  return;
                                e.key === "Enter" &&
                                  !e.target.value
                                    .trim()
                                    .match(/^[^a-zA-Z0-9]+$/) &&
                                  setAddAddress((prev) => ({
                                    ...prev,
                                    state: e.target.value,
                                  }));
                              }
                            }}
                          />
                        </div>
                        <div className="rewardCheckoutAddressFormFiled cityField">
                          <label>City</label>
                          <Select
                            options={filterCities()}
                            placeholder="Your City"
                            showSearch
                            notFoundContent={null}
                            onSearch={(e) => {
                              setCity(e);
                            }}
                            value={
                              addAddress?.city
                                ? {
                                    label: addAddress?.city,
                                    value: addAddress?.city,
                                  }
                                : null
                            }
                            onChange={(e) =>
                              setAddAddress((prev) => ({
                                ...prev,
                                city: e,
                              }))
                            }
                            onBlur={(e) => {
                              e.preventDefault();
                            }}
                            onKeyDown={(e) => {
                              if (!filterCities()?.length) {
                                if (
                                  e.key === "Enter" &&
                                  e.target.value.trim() === ""
                                )
                                  return;
                                e.key === "Enter" &&
                                  !e.target.value
                                    .trim()
                                    .match(/^[^a-zA-Z0-9]+$/) &&
                                  setAddAddress((prev) => ({
                                    ...prev,
                                    city: e.target.value,
                                  }));
                              }
                            }}
                            // placeholder="Your City"
                            // options={filterCities}
                            // showSearch
                            // onSearch={(e) => {
                            //   setCity(e);
                            // }}
                            // value={
                            //   addAddress?.city
                            //     ? {
                            //         label: addAddress?.city,
                            //         value: addAddress?.city,
                            //       }
                            //     : null
                            // }
                            // onChange={(e) =>
                            //   setAddAddress((prev) => ({
                            //     ...prev,
                            //     city: e,
                            //   }))
                            // }
                            // onBlur={(e) => {
                            //   e.preventDefault();
                            // }}
                            // onKeyDown={(e) => {
                            //   if (!filterStates()?.length) {
                            //     if (
                            //       e.key === "Enter" &&
                            //       e.target.value.trim() === ""
                            //     )
                            //       return;
                            //     e.key === "Enter" &&
                            //       !e.target.value
                            //         .trim()
                            //         .match(/^[^a-zA-Z0-9]+$/) &&
                            //       setAddAddress((prev) => ({
                            //         ...prev,
                            //         city: e.target.value,
                            //       }));
                            //   }
                            // }}
                          />
                        </div>
                        <div className="rewardCheckoutAddressFormFiled pinField">
                          <label>Pin Code</label>
                          <Input
                            type="number"
                            value={addAddress?.pinCode}
                            onChange={(e) =>
                              setAddAddress((prev) => ({
                                ...prev,
                                pinCode: e.target.value,
                              }))
                            }
                            placeholder="000 000"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="rewardCheckoutDrawerFooter">
                  <Button
                    className="buttonCheckout"
                    disabled={!areAllPropertiesNotEmpty(addAddress)}
                    onClick={onSaveAddress}
                  >
                    Save Address
                  </Button>
                </div>
              </div>
            )}
            {checkoutStep === 4 && (
              <div className="rewardCheckoutDrawer innerCheckoutDrawer">
                <div className="rewardCheckoutDrawerBackHead">
                  <ArrowBackIcon
                    className="iconBack"
                    onClick={() => setCheckoutStep(2)}
                  />
                  <strong className="subtitle">OTP Verification</strong>
                </div>
                <div className="likedDrawerScroller">
                  <div className="rewardCheckoutDrawerWrap">
                    <div className="rewardCheckoutDrawerContent">
                      <div className="shippingBlock optForm">
                        <strong className="title">
                          Verify with OTP sent to +91 {phone}
                        </strong>
                        <div className="optInputGroup">
                          <OtpInput
                            className="optInputFiled"
                            hasErrored={false}
                            numInputs={6}
                            onChange={(e) => {
                              setOtp(e);
                              verifyOtp(e);
                            }}
                            value={otp}
                            shouldAutoFocus
                          />
                        </div>
                        <span
                          className="linkText"
                          onClick={() => requestOtp(`+91${phone}`)}
                        >
                          Resend OTP
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {checkoutStep === 5 && (
              <div className="rewardCheckoutDrawer productDetailsDrawer">
                <div className="likedDrawerScroller">
                  <div className="rewardCheckoutDrawerWrap">
                    <div className="rewardCheckoutDrawerHeader">
                      <div className="rewardCheckoutDrawerImage">
                        {/* <Image src={rewardDetail?.image} /> */}
                        <Image src={rewardDetail?.boxImage} />
                      </div>
                      <div className="rewardCheckoutDrawerHeaderTextbox">
                        <h1 className="productTitle">{rewardDetail?.detail}</h1>
                        <strong className="brandName">
                          {rewardDetail?.brand}
                        </strong>
                        {/* <div className="earnedCoins">
                          <div className="iconImg">
                            <img
                              src="https://rethink-competitions.s3.amazonaws.com/1692726095439_image_151.png"
                              alt="Image Description"
                            />
                          </div>
                          <span className="points">
                            {rewardDetail?.claimCoins}
                          </span>
                        </div> */}
                      </div>
                    </div>
                    <div className="rewardCheckoutDrawerContent">
                      <div className="cartItemRow">
                        <div className="cartItemTextbox">
                          <strong className="title">Product Total</strong>
                          <span className="taxNote">*Inclusive of Taxes</span>
                        </div>
                        <div className="cartItemPrice">
                          <div className="earnedCoins">
                            <div className="iconImg">
                              <img
                                src="https://rethink-competitions.s3.amazonaws.com/1692726095439_image_151.png"
                                alt="Image Description"
                              />
                            </div>
                            <span className="points">
                              {rewardDetail?.claimCoins}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="cartItemRow cartItemRowTotal">
                        <div className="cartItemTextbox">
                          <strong className="title">Amount Payable</strong>
                        </div>
                        <div className="cartItemPrice">
                          <div className="rewardWallet">
                            {/* <img src="https://rethink-competitions.s3.amazonaws.com/1692284689449_image_527.png" /> */}
                            <img
                              src="https://rethink-competitions.s3.amazonaws.com/1692726095439_image_151.png"
                              alt="Image Description"
                            />
                            <span className="text">
                              {rewardDetail?.claimCoins}
                              {/* {userCoins}{" "} */}
                              {/* <span> -{rewardDetail?.claimCoins}</span>{" "} */}
                            </span>
                          </div>
                          {/* <strong className="price">
                            ₹ 100
                          </strong> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {user?.email === "kundan@litschool.in" ||
                user?.email === "a.saboorpu01@gmail.com" ? (
                  <div className="rewardCheckoutDrawerFooter">
                    <Button
                      className="buttonCheckout"
                      onClick={onPurchaseReward}
                    >
                      {paymentBtnLoading ? (
                        <div className="loader-icon" />
                      ) : (
                        "Confirm Purchase"
                      )}
                    </Button>
                  </div>
                ) : null}
              </div>
            )}
          </RewardDrawer>
          <div id="recaptcha-container"></div>
          {/* <CustomChildModal
        open={purchaseModal}
        closable={false}
        onOk={() => {
          setPurchaseModal(false);
          setCheckoutStep(1);
        }}
        onCancel={() => {
          setPurchaseModal(false);
          setCheckoutStep(1);
        }}
        footer={null}
      >
        <div className="rewardFormSubmitStatus">
          <div className="submitStatusImage">
            <img src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1693509428156_iconsuccess.png" />
          </div>
          <strong className="title">Your purchase was successful!</strong>
          <span className="subtitle">
            Your purchase details have been mailed to you.
          </span>
        </div>
      </CustomChildModal> */}

          <AppModal
            isVisible={shareModal}
            onOk={() => setShareModal(false)}
            onCancel={() => setShareModal(false)}
            className="rewardFormSubmitModal"
          >
            <div className="shareModalContent">
              <strong className="shareModalTitle">Share Reward</strong>
              <ul className="socialNetworksShares">
                <li>
                  <FacebookShareButton url={shareableUrl}>
                    <FacebookIcon round={true} size={36} />
                  </FacebookShareButton>
                </li>
                <li>
                  <WhatsappShareButton url={shareableUrl}>
                    <WhatsappIcon round={true} size={36} />
                  </WhatsappShareButton>
                </li>
                <li>
                  <LinkedinShareButton url={shareableUrl}>
                    <LinkedinIcon round={true} size={36} />
                  </LinkedinShareButton>
                </li>
                <li>
                  <TwitterShareButton url={shareableUrl}>
                    <TwitterIcon round={true} size={36} />
                  </TwitterShareButton>
                </li>
                <li>
                  <EmailShareButton url={shareableUrl}>
                    <EmailIcon round={true} size={36} />
                  </EmailShareButton>
                </li>
              </ul>
              <div className="shareModalCopyInput">
                <input className="inputField" value={shareableUrl} readOnly />
                <button
                  className="buttonCopy"
                  onClick={() => {
                    navigator.clipboard.writeText(shareableUrl);
                    toast.success("Reward url copied.");
                    setShareModal(false);
                  }}
                >
                  <span className="copyIcon"></span>
                </button>
              </div>
            </div>
          </AppModal>
          <CustomChildModal
            open={purchaseModal}
            closable={false}
            onOk={() => {
              setPurchaseModal(false);
              setCheckoutStep(1);
            }}
            onCancel={() => {
              setPurchaseModal(false);
              setCheckoutStep(1);
            }}
            footer={null}
          >
            <div className="rewardFormSubmitStatus holdStatusBlock">
              <div className="submitStatusImage">
                {/* <img src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694707205510_imgtruck.png" /> */}
                <img src="https://rethink-competitions.s3.amazonaws.com/1719901719867_Group_238966.png" />
                <div className="productImage">
                  {/* <img src="https://rethink-competitions.s3.ap-south-1.amazonaws.com/1694707523697_imgpro.jpg" /> */}
                  <img src={rewardDetail?.boxImage} />
                </div>
              </div>
              <strong className="title">
                {/* Hold on tight! Your reward is on its way */}
                Your purchase was successful!
              </strong>
              <span className="subtitle">
                {/* All rewards claimed by you will show up within your profile. */}
                Your purchase details have been mailed to you.
              </span>
            </div>
          </CustomChildModal>
        </div>
      </>
    );
  }
);

export default RewardDetail;
