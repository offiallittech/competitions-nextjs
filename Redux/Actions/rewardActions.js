import {
  SET_DISABLE,
  SET_MEDALS,
  SET_PLACES,
  SET_PRIZES,
  SET_REWARD,
  SET_TROPHIES,
} from "../actionTypes";

export const setRewardData = (reward) => {
  return (dispatch) => {
    dispatch({
      type: SET_REWARD,
      reward,
    });
  };
};

export const setRewardPrizes = (prizes) => {
  return (dispatch) => {
    dispatch({
      type: SET_PRIZES,
      prizes,
    });
  };
};
export const setRewardTrophies = (trophies) => {
  return (dispatch) => {
    dispatch({
      type: SET_TROPHIES,
      trophies,
    });
  };
};
export const setRewardMedals = (medals) => {
  return (dispatch) => {
    dispatch({
      type: SET_MEDALS,
      medals,
    });
  };
};
export const setRewardPlaces = (places) => {
  return (dispatch) => {
    dispatch({
      type: SET_PLACES,
      places,
    });
  };
};

export const setDisable = (disable) => {
  return (dispatch) => {
    dispatch({
      type: SET_DISABLE,
      disable,
    });
  };
};
