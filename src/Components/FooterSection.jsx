import Panwing_Left from "../assets/pngwingleft.svg";
import Panwing_Right from "../assets/pngwingright.svg";
import Footer_bg from "../assets/fotter_image.svg";
import Coffee_Background from "../assets/Background.svg";
import Facebook from "../assets/facebook.svg";
import Insta from "../assets/insta.svg";
import Youtube from "../assets/youtube.svg";
import Twitter from "../assets/twitter.svg";

function FooterSection() {
  return (
    <>
      <section className="relative w-full mt-20">
        <img
          src={Coffee_Background}
          className="w-full object-cover h-[400px]"
          alt="image"
        />
        <div className="absolute top-0 left-0 z-20 w-full h-full flex items-center justify-center">
          <div className="flex flex-col items-center justify-center">
            <h1 className="text-lg md:text-2xl lg:text-4xl text-white font-bold">
              Subscribe to get the Latest News
            </h1>
            <p className="text-[10px] md:text-lg mt-5 text-white">
              Don’t miss out on our latest news, updates, tips and special
              offers
            </p>
            <div className="bg-white rounded-sm flex mt-5 sm:w-75">
              <input
                className="outline-none px-2"
                type="text"
                placeholder="Enter Your mail"
              />
              <button className="bg-[#F9C06A] text-amber-900 text-lg -ml-14 md:-ml-0 rounded-tr-sm rounded-br-sm px-3 py-3">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="hidden md:flex md:justify-between w-full absolute top-0 mt-30 z-10">
          <img src={Panwing_Left} alt="image" />
          <img src={Panwing_Right} alt="image" />
        </div>
      </section>

      <footer className="relative w-full bg-[#442808]">
        <img
          src={Footer_bg}
          className="w-full lg:h-[500px] object-cover opacity-50"
          alt="image"
        />
        <div className="absolute top-0 left-0 z-10 lg:flex justify-evenly w-full mt-40">
          <div className="flex flex-col text-white cursor-pointer">
            <h1 className="text-3xl">Bean Scene</h1>
            <p className="mt-5 text-sm w-80">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book.
            </p>
            <div className="flex gap-5 mt-5">
              <img src={Facebook} alt="icon" />
              <img src={Insta} alt="icon" />
              <img src={Youtube} alt="icon" />
              <img src={Twitter} alt="icon" />
            </div>
          </div>
          <div className="flex flex-col text-white cursor-pointer">
            <h1 className="text-3xl">About</h1>
            <ul className="list-unstyled text-decoration-none mt-5">
              <li>Menu</li>
              <li className="mt-2">Features</li>
              <li className="mt-2">News & Blogs</li>
              <li className="mt-2">Help & Supports</li>
            </ul>
          </div>
          <div className="flex flex-col text-white cursor-pointer">
            <h1 className="text-3xl">Company</h1>
            <ul className="space-y-2 mt-5">
              <li>How we work</li>
              <li className="mt-2">Terms of services</li>
              <li className="mt-2">Pricing</li>
              <li className="mt-2">FAQ</li>
            </ul>
          </div>
          <div className="flex flex-col text-white cursor-pointer">
            <h1 className="text-3xl">Contact Us</h1>
            <ul className="list-unstyled text-decoration-none mt-5">
              <li className="w-72">
                Akshya Nagar 1st Block 1st Cross, Rammurthy nagar,
                Bangalore-560016
              </li>
              <li className="mt-2">+1 202-918-2132</li>
              <li className="mt-2">beanscene@mail.com</li>
              <li className="mt-2">www.beanscene.com</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}

export default FooterSection;
