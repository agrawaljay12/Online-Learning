import HeaderLogo from "../../assets/image/HeaderLogo.png";
import Library from "../../assets/image/Library.png";

const Blog = () => {
  const margins = ["mt-[11.53px]", "mt-[12.53px]", "mt-[12.53px]"];

  return (
    <>
      <article className="overflow-x-clip">
        <div className="w-full max-w-[1015px] xl:ml-[188px] 2xl:mx-auto lg:w-auto xl:w-full  xl:mr-[163px] mt-16 sm:mt-24 xl:mt-[133px] mx-auto px-4 sm:px-6 lg:px-0 font-libre">
          <img src={HeaderLogo} alt="" className="block mx-auto" />
          <div className="mx-auto font-libre">
            <span className=" whitespace-nowrap w-full max-w-[273px] block mx-auto text-center  text-[rgba(55,75,92,1)] text-[28px] sm:text-[34px] xl:text-[36px] font-normal leading-[45px] pt-[17.18px]">
              Read Our Blog
            </span>
            <p className=" cursor-text w-full max-w-[450px] mx-auto lg:ml-[247px] lg:mr-[240px] text-center  text-[rgba(55,75,92,1)] text-[14px] sm:text-[16px] font-normal leading-[20px] pt-[19.53px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing <br />
              elit sed do eiusmod tempor incididunt ut labore et <br /> dolore
              magna aliqua.
            </p>
            {/* grid */}
            <div className="grid lg:grid-cols-[328px_328px_328px] w-full max-w-[984px] md:grid-cols-2 grid-cols-1 gap-y-6 xl:gap-y-0 xl:mt-[60px] mt-10 mx-auto xl:mx-0">
              {margins.map((marginclass, index) => (
                <div
                  key={index}
                  className={`w-full max-w-[278px] mx-auto bg-white shadow-lg rounded-3xl border-[2px] border-white ${marginclass}`}
                >
                  <img src={Library} alt="" className="w-[278px] h-[195px]" />
                  <span className="block whitespace-nowrap text-[rgba(214,126,9,1)] text-[18px] font-normal leading-[22px] pt-[21.47px] pl-[73.67px] pr-[73.33px]">
                    Blog Post One
                  </span>
                  <p className="text-center  text-[rgba(55,75,92,1)] text-[14px] font-normal leading-[17px] pt-[10.53px] pl-[35px] pr-[25px] pb-[17.47px]">
                    Lorem ipsum dolor sit amet <br /> consectetur adipiscing
                    elit sed <br />
                    do eiusmod.
                  </p>
                  <a
                    href="#"
                    className=" whitespace-nowrap w-[79px] text-[rgba(55,75,92,1)] text-[14px] font-normal leading-[17px] pl-25 pr-25"
                  >
                    Read More
                  </a>
                  <div className="border-t-2 mt-[11.5px] mb-[16.5px] ml-[121.5px] mr-[120.5px] border-[rgba(0,219,208,1)]"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

export default Blog;
