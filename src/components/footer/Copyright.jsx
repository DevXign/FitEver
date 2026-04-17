import { Link } from "react-router-dom";

function Copyright() {
  return (
    <div className="font-medium text-gray-300">
      <p className=" ">
        All Rights Reserved | &copy; <span>{new Date().getFullYear()}</span> FitEver
      </p>
      <p>
        Designed by{" "}
        <span className="text-red font-bold">DevXign</span>
      </p>
    </div>
  );
}

export default Copyright;
