import "./SectionMean.css";
import Son3 from "./Son3";
import Myimg3 from "./assets/photo 3.png";
import Myimg10 from "./assets/photo 10.png";
import Myimg9 from "./assets/photo 9.png";
import Myimg8 from "./assets/photo 8.png";
import Myimg6 from "./assets/photo 6.png";
import { FaAngleDown } from "react-icons/fa";
export default function SectionMean() {
  let stateStyle =
    "state p-4 flex flex-col gap-[24px] bg-[#262540] border-1 border-[#3C3B5E] rounded-lg";
  let p1Style = "text-[18px] font-DMSans font-medium";
  let p2Style = "text-[32px] font-DMSans font-[300]";
    let imgStyle = "w-[60px]";
  return (
    <div className="main flex flex-col lg:flex-row gap-8">
      <div className="left ">
        <div className="parent mt-12">
          <div className="son1 flex flex-col md:flex-row h-[286px] text-white">
            <div className="left  w-full md:w-[378px] lg:w-[458px] flex gap-3 flex-col h-full justify-center items-center md:items-start px-6">
              <h3 className="text-[28px] font-DMSans font-bold">
                Berlin, Germany
              </h3>
              <p className="text-[18px] font-DMSans font-light">
                Tuesday, Aug 5, 2025{" "}
              </p>
            </div>
            <div className="right flex grow justify-around items-center">
              <img className="w-[120px] h-[120px]" src={Myimg3} />
              <h1 className="text-[96px] font-semibold italic font-DMSans">
                20°
              </h1>
            </div>
          </div>
          <div className="son2 mt-5 text-white grid grid-cols-2 md:grid-cols-4 gap-5 w-full md:w-[720px] lg:w-[800px]">
            <div className={stateStyle}>
              <p className={p1Style}>Feels Like</p>
              <p className={p2Style}>18°</p>
            </div>
            <div className={stateStyle}>
              <p className={p1Style}>Humidity</p>
              <p className={p2Style}>46°</p>
            </div>
            <div className={stateStyle}>
              <p className={p1Style}>Wind</p>
              <p className={p2Style}>14 km/h</p>
            </div>
            <div className={stateStyle}>
              <p className={p1Style}>Precipitation</p>
              <p className={p2Style}>0 mm</p>
            </div>
          </div>
          <Son3 />
        </div>
      </div>

      <div className="right grow">
        <div className="parent bg-[#262540] rounded-xl py-4 mt-12 px-6 text-white">
          <div className="top flex justify-between gap-5 items-center">
            <h1 className="text-[20px] font-DMSans font-semibold">
              Hourly forecast
            </h1>
            <div className="flex gap-2 items-center bg-[#3C3B5E] px-4 py-2 rounded-lg">
              <p className="p-0 text-[16px] font-medium font-DMSans">Tuesday</p>
              <FaAngleDown className="cursor-pointer" />
            </div>
          </div>

          <div className="botoom mt-4 flex flex-col gap-4">
            <div className="state flex justify-between items-center px-3 bg-[#302F4A] rounded-lg border border-[#3C3B5E]">
              <div className=" flex gap-2 items-center ">
                <img className={imgStyle} src={Myimg10} />
                <p>3 PM</p>
              </div>
              <p>20°</p>
            </div>

            <div className="state flex justify-between items-center px-3 bg-[#302F4A] rounded-lg border border-[#3C3B5E]">
              <div className=" flex gap-2 items-center ">
                <img className={imgStyle} src={Myimg6} />
                <p>4 PM</p>
              </div>
              <p>20°</p>
            </div>

            <div className="state flex justify-between items-center px-3 bg-[#302F4A] rounded-lg border border-[#3C3B5E]">
              <div className=" flex gap-2 items-center ">
                <img className={imgStyle} src={Myimg3} />
                <p>5 PM</p>
              </div>
              <p>20°</p>
            </div>

            <div className="state flex justify-between items-center px-3 bg-[#302F4A] rounded-lg border border-[#3C3B5E]">
              <div className=" flex gap-2 items-center ">
                <img className={imgStyle} src={Myimg10} />
                <p>6 PM</p>
              </div>
              <p>19°</p>
            </div>

            <div className="state flex justify-between items-center px-3 bg-[#302F4A] rounded-lg border border-[#3C3B5E]">
              <div className=" flex gap-2 items-center ">
                <img className={imgStyle} src={Myimg8} />
                <p>7 PM</p>
              </div>
              <p>18°</p>
            </div>

            <div className="state flex justify-between items-center px-3 bg-[#302F4A] rounded-lg border border-[#3C3B5E]">
              <div className=" flex gap-2 items-center ">
                <img className={imgStyle} src={Myimg9} />
                <p>8 PM</p>
              </div>
              <p>18°</p>
            </div>

            <div className="state flex justify-between items-center px-3 bg-[#302F4A] rounded-lg border border-[#3C3B5E]">
              <div className=" flex gap-2 items-center ">
                <img className={imgStyle} src={Myimg8} />
                <p>9 PM</p>
              </div>
              <p>17°</p>
            </div>

            <div className="state flex justify-between items-center px-3 bg-[#302F4A] rounded-lg border border-[#3C3B5E]">
              <div className=" flex gap-2 items-center ">
                <img className={imgStyle} src={Myimg10} />
                <p>10 PM</p>
              </div>
              <p>17°</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
