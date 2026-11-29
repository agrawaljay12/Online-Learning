import OnlineLearning from "../../assets/image/OnlineLearning.png";
import LearningAnalysis from "../../assets/image/LearningAnalysis.png";

const Section = () => {
  return (
    <>
      <section className="overflow-x-clip">
        <div className="w-full max-w-[1114px] lg:max-w-none lg:w-[84.48vw] xl:w-full xl:max-w-[1114px] h-auto xl:h-[433px] lg:ml-[9.22vw] xl:ml-[126px] lg:mt-[6.44vw] xl:mt-[88px] md:mt-[70px] mt-[50px] flex lg:flex-row flex-col lg:gap-[5.72%] xl:gap-[66px] sm:gap-y-[50px] gap-y-10 lg:px-0 md:px-5 px-4 2xl:mx-auto">
          {/* left content */}
          <div className="mx-auto lg:h-[264px] h-auto lg:mx-0 w-full text-center lg:text-left max-w-[499px] lg:max-w-none lg:w-[43.24%] lg:flex-none lg:min-w-0 xl:w-[499px] mt-[33px] lg:mt-[6.33%] xl:mt-[73px]">
            <h1 className="font-lato w-full xl:w-[402px] block xl:leading-[43px] lg:leading-[3.15vw] md:leading-[39px] leading-[34px] text-[rgba(55,75,92,1)] font-normal xl:text-4xl lg:text-[2.635vw] md:text-3xl sm:text-2xl text-xl">
              New Learning Experience
            </h1>
            <span className="font-lato whitespace-nowrap block font-normal xl:text-[56px] lg:text-[4.1vw] md:text-5xl sm:text-4xl text-3xl xl:leading-[67px] lg:leading-[4.9vw] md:leading-[63px] leading-[59px] w-full xl:w-[314px] text-[rgba(55,75,92,1)]">
              Online Learn
            </span>
            <p className="font-libre text-[rgba(55,75,92,1)] xl:text-[20px] lg:text-[1.464vw] md:text-lg sm:text-[16px] text-[14px] font-normal xl:leading-[25px] lg:leading-[1.83vw] leading-[25px] pt-[13px]">
              Lorem ipsum dolor sit amet, consectetur <br />
              adipiscing elit, sed do eiusmod tempor
            </p>
            <button className="whitespace-nowrap w-full sm:w-[220px] lg:w-[16.1vw] xl:w-[220px] h-[54px] lg:h-[3.95vw] xl:h-[54px] font-bold text-lg lg:text-[1.318vw] xl:text-lg font-libre bg-[rgba(255,145,0,1)] pt-[15px] pb-[17px] lg:py-0 xl:pt-[15px] xl:pb-[17px] text-white pl-[48px] pr-[51px] lg:px-0 xl:pl-[48px] xl:pr-[51px] rounded-lg ml-[2px] mt-[38px] lg:mt-[2.78vw] xl:mt-[38px] mb-0">
              Explore Now
            </button>
          </div>

          {/* right content */}
          <div className="w-full max-w-[288px] min-[375px]:max-w-[320px] sm:max-w-[549px] h-[300px] sm:h-[430px] lg:h-auto lg:w-[51.04%] lg:max-w-none lg:aspect-[589/433] lg:flex-none lg:min-w-0 xl:aspect-auto xl:w-[589px] mx-auto lg:mx-0 relative lg:mt-[6px] mt-0">
            <img
              src={OnlineLearning}
              alt=""
              className="w-[220px] h-[220px] sm:w-[385px] sm:h-[384px] lg:w-[66.7%] lg:h-auto lg:aspect-square xl:w-[393px] xl:h-[392px] xl:aspect-auto"
            />
            <img
              src={LearningAnalysis}
              alt=""
              className="w-[220px] h-[220px] sm:w-[385px] sm:h-[384px] lg:w-[66.7%] lg:h-auto lg:aspect-square xl:w-[393px] xl:h-[393px] xl:aspect-auto absolute top-[24px] sm:top-[40px] left-[68px] min-[375px]:left-[100px] sm:left-[196px] lg:top-[9.2%] lg:left-[33.3%] lg:bottom-auto xl:top-[40px] xl:left-[196px] bottom-[10px]"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Section;