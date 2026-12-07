import { useState } from "react";

const Subscribe = () => {
  const [email, setemail] = useState("");
  const [error, seterror] = useState("");
  const [success, setsuccess] = useState(false);

  const ValidateEmail = (val) => {
    if (!val || !val.trim()) {
      return "Email is Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) {
      return "Enter a valid email address";
    }
    return "";
  };

  const handlechange = (e) => {
    setemail(e.target.value);
    setsuccess(false);
    if (error) {
      seterror(ValidateEmail(e.target.value));
    }
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    const validationError = ValidateEmail(email);
    seterror(validationError);
    if (!validationError) {
      setemail("");
      setsuccess(true);
    } else {
      setsuccess(false);
    }
  };

  return (
    <>
      <section className="overflow-x-clip">
        <div className="w-full max-w-[569px] xl:ml-[391px] xl:mr-[406px] 2xl:mx-auto mt-16 xl:mt-[132.58px] sm:mt-[100px] mx-auto font-libre px-4 md:px-0">
          <h1 className="w-full lg:w-[519px] h-auto lg:h-[45px] xl:text-[36px] md:text-[32px] sm:text-[28px] text-[24px] leading-tight lg:leading-none lg:ml-[33px] lg:mr-[17px] text-center lg:text-left text-[rgba(55,75,92,1)] font-normal">
            Subscribe to Our Newsletter
          </h1>
          <p className="text-center block text-[14px] sm:text-[16px] xl:mt-[20px] md:mt-[16px] sm:mt-[14px] mt-[12px]  leading-normal lg:leading-none w-full lg:w-[518px] h-auto lg:h-[40px] text-[rgba(55,75,92,1)] font-normal lg:ml-[33px] lg:mr-[18px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            <br />
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          {error && (
            <p role="alert" className="text-red-500 text-sm text-center py-0.5">
              {error}
            </p>
          )}
          {success && (
            <p
              role="status"
              className="text-green-600 text-sm text-center py-0.5"
            >
              Thank you for subscribing!
            </p>
          )}
          <form
            onSubmit={handlesubmit}
            className="flex md:flex-row flex-col mt-8 sm:mt-[54px] h-[52px] sm:h-[69px] relative"
            noValidate
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="focus-visible:ring-2 focus-visible:ring-[rgba(255,145,0,1)] focus:outline-none focus-visible:ring-offset-2 pt-0 pb-0 sm:pt-[22px] sm:pb-[25px] pl-5 sm:pl-[39.68px] pr-[110px] sm:pr-[180px] xl:pr-[299.32px] text-[12px] sm:text-[18px]  leading-none font-normal w-full h-[52px] sm:h-[69px] text-[rgba(55,75,92,1)] bg-[rgba(246,245,241,1)] rounded-l-full rounded-r-full"
              onChange={handlechange}
              value={email}
              aria-label="Email address"
              aria-invalid
            />
            <button
              type="submit"
              className=" cursor-pointer w-[100px] sm:w-[167px] h-[52px] sm:h-[69px] absolute top-0 pt-0 pb-0 sm:pt-[22px] sm:pb-[25px] px-0 sm:pl-[39.68px] sm:pr-[37.54px] text-[14px] sm:text-[18px]  leading-5 text-white right-0 xl:right-auto xl:left-[402px] font-normal bg-[rgba(255,145,0,1)] rounded-l-full rounded-r-full outline-none"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Subscribe;
