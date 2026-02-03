import React from "react";
import dashboardCompany from "@/public/companies/Dashboard-Company.png";
import Image from "next/image";

const PostingGraph = () => {
  return (
    <div className="bg-blue hover:bg-hoverBlue rounded-2xl px-8 pt-24 lg:px-20 mt-20 ">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        <div className="flex-1 text-white ">
          <h3 className="text-3xl lg:text-5xl font-bold mb-4">
            Start posting <br />
            jobs today
          </h3>
          <p className="text-lg mb-6 opacity-90">
            Start posting jobs for only $10.
          </p>
          <button className="bg-white text-[#4640DE] font-bold px-6 py-3 hover:rounded-lg hover:bg-gray-100 transition-colors">
            Sign Up For Free
          </button>
        </div>
        <Image src={dashboardCompany} alt="dashboardCompany" />
      </div>
    </div>
  );
};

export default PostingGraph;
