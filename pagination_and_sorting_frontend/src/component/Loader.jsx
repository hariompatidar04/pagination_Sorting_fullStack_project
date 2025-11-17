import { TailSpin } from "react-loader-spinner";

export const Loader = ({ text }) => {
  return (
    <div className="flex justify-center items-center w-screen  mt-10">
      <div className="flex flex-col items-center">
        <TailSpin
          visible={true}
          height="80"
          width="80"
          color="#99FFFF"
          ariaLabel="tail-spin-loading"
          radius="1"
          wrapperStyle={{}}
          wrapperClass=""
        />
        <p>{text ? text : "Please wait..."}</p>
      </div>
    </div>
  );
};

export default Loader;
