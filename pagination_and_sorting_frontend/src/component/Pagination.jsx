import Pagination from "@mui/material/Pagination";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

export const Paginations = ({ numberOFPages, totalProducts }) => {
  const [searchParams] = useSearchParams();
  const params = new URLSearchParams(searchParams);
  const pathname = useLocation().pathname;
  const navigate = useNavigate();
  const paramValue = searchParams.get("page")
    ? Number(searchParams.get("page"))
    : 1;
  const onChageHandler = (event, value) => {
    params.set("page", value);
    navigate(`${pathname}?${params}`);
  };

  return (
    <Pagination
      count={numberOFPages}
      color="primary"
      page={paramValue}
      defaultPage={1}
      siblingCount={0}
      boundaryCount={2}
      onChange={onChageHandler}
    />
  );
};

export default Paginations;
