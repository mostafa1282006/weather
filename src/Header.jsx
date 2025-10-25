import Myimg1 from "./assets/photo 1.png";
import { IoSettingsOutline } from "react-icons/io5";
import { FaAngleDown } from "react-icons/fa";
export default function Header(){
    return(
    <header className="flex items-center justify-between text-white">
        <div className="logo flex items-center gap-2.5">
            <img src={Myimg1} />
            <h1 className=" font-BricolageGrotesque font-bold text-[22px]">Weather Now</h1>
        </div>
        <div className="units bg-[#262540] rounded-lg p-3 flex items-center gap-2.5">
            <IoSettingsOutline /> 
            <p className="font-DMSans text-16 font-medium">Units</p>
            <FaAngleDown className="cursor-pointer" />
         </div>
    </header>
    )
}