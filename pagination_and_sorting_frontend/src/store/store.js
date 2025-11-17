import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../reducer/productReducer";
import { errorReducer } from "../reducer/errorReducer";

export const store = configureStore({
  reducer: {
    product: productReducer,
    errors: errorReducer,
  },
});

export default store;
