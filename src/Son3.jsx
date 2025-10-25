import Myimg3 from "./assets/photo 3.png";
import Myimg4 from "./assets/photo 4.png";
import Myimg5 from "./assets/photo 5.png";
import Myimg6 from "./assets/photo 6.png";
import Myimg7 from "./assets/photo 7.png";
import Myimg8 from "./assets/photo 8.png";
import Myimg9 from "./assets/photo 9.png";
export default function Son3(){
  let mainStyle = "p-4 gap-4 bg-[#262540] border-1 border-[#3C3B5E] rounded-lg";
  let imgStyle = "w-[60px]";
  let degStyle = "deg flex justify-between";
  let p3Style = "text-[18px] text-center font-DMSans font-medium";
  let p4Style = "text-4 font-DMSans font-medium";
    return(
                  <div className="son3 w-full md:w-[720px] lg:w-[800px] flex flex-col text-white mt-12 gap-5">
            <p className="text-[20px] font-DMSans font-semibold">
              Daily forecast
            </p>
            <div className="grid grid-cols-2 md:grid-cols-7 gap-5">
            <div className={mainStyle}>
              <p className={p3Style}>Tue</p>
              <img className={imgStyle} src={Myimg4} />
              <div className={degStyle}>
                <p className={p4Style}>20°</p>
                <p className={p4Style}>14°</p>
              </div>
            </div>

            <div className={mainStyle}>
              <p className={p3Style}>Wed</p>
              <img className={imgStyle} src={Myimg5} />
              <div className={degStyle}>
                <p className={p4Style}>21°</p>
                <p className={p4Style}>15°</p>
              </div>
            </div>

            <div className={mainStyle}>
              <p className={p3Style}>Thu</p>
              <img className={imgStyle} src={Myimg3} />
              <div className={degStyle}>
                <p className={p4Style}>24°</p>
                <p className={p4Style}>14°</p>
              </div>
            </div>

            <div className={mainStyle}>
              <p className={p3Style}>Fri</p>
              <img className={imgStyle} src={Myimg6} />
              <div className={degStyle}>
                <p className={p4Style}>25°</p>
                <p className={p4Style}>13°</p>
              </div>
            </div>

            <div className={mainStyle}>
              <p className={p3Style}>Sat</p>
              <img className={imgStyle} src={Myimg7} />
              <div className={degStyle}>
                <p className={p4Style}>21°</p>
                <p>15°</p>
              </div>
            </div>

            <div className={mainStyle}>
              <p className={p3Style}>Sun</p>
              <img className={imgStyle} src={Myimg8} />
              <div className={degStyle}>
                <p className={p4Style}>25°</p>
                <p>16°</p>
              </div>
            </div>

            <div className={mainStyle}>
              <p className={p3Style}>Mon</p>
              <img className={imgStyle} src={Myimg9} />
              <div className={degStyle}>
                <p className={p4Style}>24°</p>
                <p>15°</p>
              </div>
            </div>
            </div>
          </div>
    )
}