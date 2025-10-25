import { IoSearch } from "react-icons/io5";
export default function Info (){
    return(
                <div className="info">
        <div className="ques flex justify-center mt-16">
          <h1 className="text-[52px] w-[320px] md:w-[500px] lg:w-[731px] text-center font-bold font-BricolageGrotesque text-white ">How’s the sky looking today?</h1>
        </div>
    <div className="relative gap-4 mt-16 flex flex-wrap justify-center">
        <span className="absolute top-4 text-[20px] left-1.5 md:left-[45px] lg:left-[180px] xl:left-80 cursor-pointer flex items-center text-gray-400"><IoSearch /></span>
        <input type="text" placeholder="Search for a place..." className="w-full md:w-[526px] pl-10 pr-4 py-3 rounded-lg text-[20px] font-medium font-DMSans bg-[#262540] text-white placeholder-gray-400 focus:outline-none" />
        <button className="bg-[#4658D9] hover:bg-[#262540] cursor-pointer transition duration-500 p-3 text-white rounded-lg w-full md:w-[114px] font-DMSans font-medium text-[20px] ">Search</button>
    </div>
        </div>
    )
}