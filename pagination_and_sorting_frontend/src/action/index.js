import api from "../api/api";

export const fetchProduct = (queryString) => async (dispatch) => {
  try {

    //Loading...
    dispatch({
      type:"IS_FETCHING",
    });

    //let assume fetching is done get ther result
    const { data } = await api.get(`/public/products?${queryString}`);
    dispatch({
      type: "FETCH_PRODUCTS",
      payload: data.content,
      pageNumber: data.pageNumber,
      pageSize: data.pageSize,
      totalElements: data.totalElements,
      totalPages: data.totalPages,
      lastPage: data.lastPage,
    });
    


    //Loading done process Completed
    dispatch({
      type:"IS_SUCCESS",
    })

  } 
  catch (error) {
    //in case Error Occured
    dispatch({
      type:"IS_ERROR",
      payload:error?.response?.data?.message || "failed to fetch data",
    })
  }
};


export const fetchCategory = (queryString) => async (dispatch) => {
  try {

    //Loading...
    dispatch({
      type:"CATEGORY_LOADER",
    });

    //let assume fetching is done get ther result
    const {data} = await api.get(`/public/categories`);
    dispatch({
      type:"FETCH_CATEGORIES",
      payload: data.content,
      pageNumber: data.pageNumber,
      pageSize: data.pageSize,
      totalElements: data.totalElements,
      totalPages: data.totalPages,
      lastPage: data.lastPage,
    });


    //Loading done process Completed
    dispatch({
      type:"CATEGORY_SUCCESS",
    })

  } 
  catch (error) {
    //in case Error Occured
    dispatch({
      type:"IS_ERROR",
      payload:error?.response?.data?.message || "failed to fetch data",
    })
  }
};

