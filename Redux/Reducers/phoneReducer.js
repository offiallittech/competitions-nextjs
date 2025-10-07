import { PHONE_EXISTS } from "../actionTypes";

const INITIAL_STATE = {
  phoneExists: true,
};
const reducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case PHONE_EXISTS:
      return {
        ...state,
        phoneExists: action.phoneExists,
      };
    default:
      return state;
  }
};

export default reducer;
