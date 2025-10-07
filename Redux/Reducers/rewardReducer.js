import {
  SET_DISABLE,
  SET_MEDALS,
  SET_PLACES,
  SET_PRIZES,
  SET_REWARD,
  SET_TROPHIES,
} from "../actionTypes";

const INITIAL_STATE = {
  places: [],
  prizes: [],
  trophies: [],
  medals: [],
  disable: true,
};

const reducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case SET_REWARD:
      return {
        ...state,
        places: action.reward.places,
        prizes: action.reward.prizes,
        trophies: action.reward.trophies,
        medals: action.reward.medals,
        disable: true,
      };
    case SET_PRIZES:
      return {
        ...state,
        prizes: action?.prizes,
        disable: false,
      };
    case SET_TROPHIES:
      return {
        ...state,
        trophies: action?.trophies,
        disable: false,
      };
    case SET_MEDALS:
      return {
        ...state,
        medals: action?.medals,
        disable: false,
      };
    case SET_PLACES:
      return {
        ...state,
        places: action?.places,
        disable: false,
      };
    case SET_DISABLE:
      return {
        ...state,
        disable: action?.disable,
      };
    default:
      return state;
  }
};

export default reducer;
