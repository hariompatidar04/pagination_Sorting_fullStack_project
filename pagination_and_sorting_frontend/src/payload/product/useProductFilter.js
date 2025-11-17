import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchProduct } from "../../action";

const useProductFilter = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    const currentPage = searchParams.get("page")
      ? Number(searchParams.get("page"))
      : 1;

    params.set("pageNumber", currentPage - 1);
    const categoryParams = searchParams.get("category") || null;
    const keywordParams = searchParams.get("keyword") || null;
    const orderByParams = searchParams.get("orderBy") || null;
    const sortByParams = searchParams.get("sortBy") || null;

    if (sortByParams) params.set("sortBy", sortByParams);
    if (orderByParams) params.set("orderBy", orderByParams);
    if (categoryParams) params.set("category", categoryParams);
    if (keywordParams) params.set("keyword", keywordParams);

    const queryString = params.toString();
    console.log("QUERY STRING : " + queryString);
    dispatch(fetchProduct(queryString));
  }, [searchParams, dispatch]);
};
export default useProductFilter;
