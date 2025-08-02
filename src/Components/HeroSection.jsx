import HeroImg from "../assets/coffee_image.svg";
import Coffee_Cup from "../assets/cup.svg";
import Right_Branch from "../assets/Right_Branch.svg";
import Coffee_Bean from "../assets/coffee_bean.svg";
import Cup from "../assets/Coffee_cup.svg";
import Coffee_Background from "../assets/Background.svg";
import Cards from "./Cards";
import Navbar from "./Navbar";
import FooterSection from "./FooterSection";

function HeroSection() {
  return (
    <>
      <div className="relative">
        <img className="w-full object-cover h-screen" src={HeroImg} alt="" />
        <div className="absolute top-0 z-10 mt-40 md:mt-50 md:ml-10 ml-5 flex flex-col">
          <span className="text-sm md:text-xl text-white font-bold">
            We’ve got your morning covered with
          </span>
          <h1 className="text-white text-[60px] md:text-[100px] lg:text-[150px] -ml-3">
            Coffee
          </h1>
          <span className="text-sm md:text-xl text-white font-bold w-1/2">
            It is best to start your day with a cup of coffee. Discover the best
            flavours coffee you will ever have. We provide the best for our
            customers.
          </span>
          <button className="bg-[#F9C06A] text-sm md:text-xl rounded-full mt-3 md:mt-5 px-3 md:px-5 py-2 hover:bg-[#edc383] w-fit">
            Order now
          </button>
        </div>
        <div className="absolute top-0 z-10 w-full">
          <Navbar />
        </div>
      </div>
      {/* discover the best coffee */}
      <div className="lg:flex lg:justify-between mt-20 lg:mt-30 mx-5 lg:mx-10">
        <div className="flex flex-col">
          <h1 className="text-2xl lg:text-4xl text-amber-950 font-bold">
            Discover the best coffee
          </h1>
          <span className="text-sm lg:text-xl text-[#707070] mt-5 lg:w-3/4">
            Bean Scene is a coffee shop that provides you with quality coffee
            that helps boost your productivity and helps build your mood. Having
            a cup of coffee is good, but having a cup of real coffee is greater.
            There is no doubt that you will enjoy this coffee more than others
            you have ever tasted.
          </span>
          <button className="bg-[#F9C06A] text-sm md:text-xl rounded-full mt-3 md:mt-5 px-3 md:px-5 py-2 hover:bg-[#edc383] w-fit">
            Learn More
          </button>
        </div>
        <img src={Coffee_Cup} className="lg:-mt-25 mb-15 lg:mb-0" alt="image" />
      </div>
      <Cards />
      {/* next section */}
      <div className="relative w-full overflow-x-hidden">
        <img
          src={Coffee_Background}
          className="w-full object-cover h-[550px]"
          alt=""
        />
        <div className="absolute bottom-0 right-0 z-0">
          <img src={Coffee_Bean} className="w-full" alt="" />
        </div>
        <div className="md:flex md:justify-between items-center px-5 md:px-10 py-5 md:py-0 absolute top-0 z-10 w-full">
            <div className="flex flex-col">
              <h1 className="text-2xl lg:text-4xl text-white font-bold w-2/3">
                Get a chance to have an Amazing morning
              </h1>
              <span className="text-sm lg:text-xl text-white mt-5 md:w-2/3">
                We are giving you are one time opportunity to experience a
                better life with coffee.
              </span>
              <button className="bg-[#F9C06A] text-sm md:text-xl rounded-full mt-3 md:mt-5 px-3 md:px-5 py-2 hover:bg-[#edc383] w-fit">
                Order Now
              </button>
            </div>
            <img src={Cup} className="h-60 md:h-100 lg:h-auto m-auto lg:mr-30 md:mt-25 lg:mt-10" alt="image" />
          </div>
      </div>
      <FooterSection />
    </>
  );
}

export default HeroSection;
