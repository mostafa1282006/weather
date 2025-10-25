import Header from "./Header";
import Info from "./Info";
import SectionMean from "./SectionMean";
export default function App() {
  return (
    <div className="hero-section flex justify-center bg-[#02012C] w-full lg:w-[1250px] xl:w-full px-4 lg:px-3 py-4 md:py[24px] lg:py-12">
      <div className="container">
        <Header />
        <Info />
      <SectionMean/>
    </div>
    </div>
  );
}
