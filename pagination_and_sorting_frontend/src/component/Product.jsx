import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Filter from "./Filter";
import useProductFilter from "../payload/product/useProductFilter";
import { fetchCategory } from "../action";
import Loader from "./Loader";
import Paginations from "./Pagination";
import { motion } from "framer-motion";

export const Product = () => {
  const { isLoading, errorMessage } = useSelector((state) => state.errors);
  const {
    products = [],
    categories = [],
    pagination = {},
  } = useSelector((state) => state.product);
  const dispatch = useDispatch();

  useProductFilter();

  useEffect(() => {
    dispatch(fetchCategory());
  }, [dispatch]);

  return (
    <div className="w-full p-4 space-y-6">
      {/* Filter Section */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Filter categories={categories} />
      </motion.div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {isLoading ? (
          <Loader text="Products Loading..." />
        ) : errorMessage ? (
          <div className="flex justify-center items-center w-full">
            <Alert severity="error" className="w-fit">
              <AlertTitle>Error</AlertTitle>
              {errorMessage}
            </Alert>
          </div>
        ) : products.length > 0 ? (
          products.map((item) => (
            <motion.div
              key={item.productId}
              whileHover={{ scale: 1.03 }}
              className="bg-white shadow-md rounded-xl p-4 border border-gray-100 hover:border-blue-400 hover:shadow-lg transition min-h-[120px]"
            >
              <h1 className="text-blue-900 font-semibold text-lg truncate">
                {item.productName}
              </h1>
              <p className="text-gray-600 text-sm line-clamp-2">
                {item.description}
              </p>
              <h2 className="text-green-500 font-bold mt-2">₹{item.price}</h2>
            </motion.div>
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full py-10">
            No products available.
          </p>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-center py-4">
        <Paginations
          numberOFPages={pagination.totalPages || 1}
          totalProducts={pagination.totalElements || 0}
        />
      </div>
    </div>
  );
};

export default Product;
