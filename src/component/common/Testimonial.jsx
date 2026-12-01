import InvertedComma from "../../assets/image/InvertedComma.png";
import Client from "../../assets/image/Client.png";
import { useState } from "react";
const Slides = [
  {
    id: 1,
    invertedimage: InvertedComma,
    image: Client,
    name: "Jane Deo",
    rating: 4,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt\n ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed \n do eiusmod tempor. ",
  },
  {
    id: 2,
    invertedimage: InvertedComma,
    image: Client,
    name: "John Doe",
    rating: 5,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt\n ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed \n do eiusmod tempor. ",
  },
  {
    id: 3,
    invertedimage: InvertedComma,
    image: Client,
    name: "Jane Doe",
    rating: 4,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt\n ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed \n do eiusmod tempor. ",
  },
  {
    id: 4,
    invertedimage: InvertedComma,
    image: Client,
    name: "Jane Doe",
    rating: 3,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt\n ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed \n do eiusmod tempor. ",
  },
];

const Testimonial = () => {
  const [activeIndex, SetactiveIndex] = useState(0);
  const currentIndex = Slides[activeIndex];

  return (
    <>
      <section className="overflow-x-clip">
        <div className="w-full max-w-[1187px] lg:w-[905px] lg:h-[500px] xl:h-[520px] xl:w-auto h-auto xl:ml-[90px] xl:mr-[89px] mt-16 sm:mt-20 lg:mt-[92.7px] md:mx-auto 2xl:mx-auto relative md:px-0 px-4">
          <div className=" absolute xl:w-[203px] xl:h-[203px] lg:w-[183px] lg:h-[183px] top-[35px] border-t-30 border-l-30 opacity-25 border-[rgba(255,145,0,1)] hidden lg:block"></div>
          <div className="xl:ml-[203px] mt-[16.93px] w-full max-w-[759px] lg:w-[650px] xl:w-[759px] mx-auto lg:mx-0 lg:ml-[60px]">
            <img
              src={currentIndex.invertedimage}
              alt="Inverted Comma"
              className="block mx-auto lg:mx-0 lg:ml-[350px] "
            />
            <img
              src={currentIndex.image}
              alt="Client"
              className="block mx-auto lg:mx-0 lg:ml-[321px] mt-[23.74px]"
            />
            <h3 className="whitespace-nowrap text-center font-libre font-normal xl:text-[26px] md:text-[22px] sm:text-[20px] text-[18px] leading-[32px] w-full lg:text-left lg:ml-[329px] mt-[16.93px] lg:w-[119px] mt-[16.93px]">
              {currentIndex.name}
            </h3>
            <div
              className="flex justify-center gap-1.5 lg:justify-start lg:ml-[315.85px] lg:mr-[317.27px] mt-[17.07px] w-full lg:w-[125.89px] h-[19.89px]"
              aria-label={`${currentIndex.rating} out of 5 stars`}
            >
              {[1, 2, 3, 4, 5].map((_, index) => (
                <span
                  key={index}
                  className={
                    index < currentIndex.rating
                      ? "w-[19.89px] h-[19.89px] text-[rgba(0,219,208,1)]"
                      : "w-[19.89px] h-[19.89px] text-[rgba(0,220,210,0.3)]"
                  }
                >
                  ☆
                </span>
              ))}
            </div>
            <p className=" mt-[23px] text-center text-[rgba(55,75,92,1)] font-libre font-normal xl:text-[16px] md:text-[14px] sm:text-[12px] text-[10px] leading-none xl:w-[759px] w-full xl:h-[95px] h-auto lg:mr-[21px] lg:ml-[1px]">
              {currentIndex.description}
            </p>
            <div className="flex justify-center lg:justify-start mb-10 lg:mb-[60px] lg:ml-[348px] lg:mr-[367px] mt-[31px] w-full lg:w-[125.89px] h-[19.89px] gap-1.5 rounded-full">
              {Slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => SetactiveIndex(index)}
                  aria-label={`Go to Slides ${index + 1}`}
                  className={`w-[11px] h-[11px] border border-[rgba(0,219,208,1)] transition-all duration-150 rounded-full ${
                    activeIndex === index ? " bg-[rgba(0,219,208,1)]" : ""
                  }`}
                ></button>
              ))}
            </div>
          </div>
          <div className="absolute xl:w-[203px] xl:h-[203px] lg:w-[183px] lg:h-[183px] right-[89px] top-[317px] xl:left-[984px] lg:left-[720px] border-b-30 border-r-30 opacity-25 border-[rgba(255,145,0,1)] hidden lg:block"></div>
        </div>
      </section>
    </>
  );
};

export default Testimonial;
