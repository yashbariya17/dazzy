import { AnimatePresence, motion, usePresenceData, wrap } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import { forwardRef, useCallback, useState } from "react";
import AnimatedNumber from "../../components/AnimatedNumber";
import { TextAnimation } from "../../components/TextAnimation";
import { Link } from "react-router";
import Autoplay from "embla-carousel-autoplay";
import "./home.css";
import VideoSlider from "../../components/Swiper";
import { useNavigate } from "react-router";

type ProductsType = {
  name: string;
  url: string;
  className?: string;
}[];

const ByBrands = [
  "endon",
  "dairy kiss",
  "d love",
  "3 stix",
  "big star",
  "truffle",
  "choco bon",
  "double paan",
  "bolivia",
  "gold",
  "delite",
  "dr. teddy",
  "kiss zone",
  "double mango",
  "emporio",
  "cocos",
  "big rolle",
  "oh! wow",
];
export const ProductsList: ProductsType = [
  {
    name: "chocolate bar",
    url: "/images/1stimg.webp",
  },
  {
    name: "centerfilled chocolate",
    url: "/images/2ndimg.webp",
  },
  {
    name: "decorative chocolate",
    url: "/images/DECORATIVE-CHOCOLATE.webp",
  },
  {
    name: "Crunchy chocolate",
    url: "/images/4thimg.webp",
    className: "left-[0px]",
  },
  {
    name: "nought bar",
    url: "/images/5thimg.webp",
  },
  {
    name: "wafer rolls",
    url: "/images/6thimg.webp",
  },
  {
    name: "candy",
    url: "/images/CANDY.webp",
  },
  {
    name: "toffee",
    url: "/images/TOFFEE.webp",
    className: "left-[25px] top-[10px]",
  },
  {
    name: "lollipop",
    url: "/images/10thimg.webp",
  },
  {
    name: "jelly",
    url: "/images/JELLY.webp",
  },
];

const Home = () => {
  const autoplayOptions = { delay: 2000, stopOnInteraction: false };
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay(autoplayOptions),
  ]);
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const [] = useEmblaCarousel({ loop: true });
  const navigate = useNavigate();
  const [aboutModal, setAboutModal] = useState(false);
  const [emblaSlideRef, emblaSlideApi] = useEmblaCarousel({
    loop: true,
    align: "start",
  });

  const scrollSlidePrev = useCallback(
    () => emblaSlideApi?.scrollPrev(),
    [emblaSlideApi]
  );
  const scrollSlideNext = useCallback(
    () => emblaSlideApi?.scrollNext(),
    [emblaSlideApi]
  );

  const handleRedirect = (productName: string) => {
    navigate(`/products?p=${encodeURIComponent(productName)}`);
  };

  return (
    <>
      <div className="w-full overflow-x-hidden">
        <AnimatePresence mode="wait">
          {aboutModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              transition={{
                duration: 0.3,
              }}
              className="bg-[rgba(0,0,0,0.3)] fixed h-screen w-full z-10 top-0 flex justify-center items-center"
              onClick={() => {
                setAboutModal(false);
                document.body.style.overflow = "auto";
              }}
            >
              <motion.section
                className="rounded-xl max-w-[90%]"
                animate={{
                  backgroundColor: "#f4f1ea",
                }}
                transition={{
                  delay: 0.3,
                }}
              >
                <motion.img
                  layoutId="aboutImage"
                  className="w-[600px] max-w-full h-auto rounded-lg"
                  src="/images/25ywarsdashboard.webp"
                  transition={{
                    duration: 0.3,
                  }}
                />
                <motion.div
                  className="*:text-center space-y-3 grid"
                  initial={{ gridTemplateRows: "0fr" }}
                  animate={{
                    gridTemplateRows: "1fr",
                  }}
                  transition={{
                    delay: 0.4,
                  }}
                >
                  <div className="overflow-hidden">
                    <TextAnimation text="25 Years" />
                    <p className="font-bold uppercase">
                      experience in food industries
                    </p>
                    <p className="text-wrap w-[500px] mx-auto pb-2">
                      Founded in 2001, Dazzy is a family-owned confectionery
                      house producing high-quality sugar candies and moulded
                      chocolate specialties. With decades of experience, Dazzy
                      is now one of the largest and most trusted confectionery
                      manufacturers in the world.
                    </p>
                  </div>
                </motion.div>
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>
        <section className="">
          <VideoSlider />
        </section>

        <section className="bg-[#eb0029]">
          <div className="max-w-[1000px] uppercase text-white  mx-auto font-semibold grid grid-cols-2 *:text-center md:flex justify-center md:gap-16 text-[12px] md:text-lg py-2 flex-col md:flex-row gap-2 items-center">
            <p>fssai & iso certified</p>
            <p>25+ year experience</p>
            <p>100%veg</p>
            <p>pan india delivery</p>
          </div>
        </section>
        <section className="pt-8 bg-[#f4f1ea] ">
          <TextAnimation text="Our Products" />
          <p
            className="text-center mt-2 text-gray-500 "
            style={{ wordSpacing: "2px" }}
          >
            A Wide Range Of Confectionery Items
          </p>

          <div
            className="bg-[#f4f1ea] mt-[8rem] h-auto lg:h-[550px] w-full bg-cover bg-bottom bg-no-repeat"
            style={{ backgroundImage: "url('/images/rooftop.webp')" }}
          >
            <div className="max-w-[1000px] mx-auto grid grid-cols-2 justify-items-center md:grid-cols-4 lg:grid-cols-5 grid-rows-2 justify-center px-5 gap-y-[8rem] gap-x-[4rem] relative -top-10">
              {ProductsList.map((i) => (
                <div
                  key={i.name}
                  onClick={() => handleRedirect(i.name)} // 👈 redirect with query param
                  className="cursor-pointer bg-white relative w-[150px] flex justify-center gap-2 rounded-lg shadow-2xl items-center pt-6 pb-2 hover:shadow-xl transition-shadow"
                >
                  <motion.img
                    initial={{ opacity: 0, y: "-75%" }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                    src={i.url}
                    alt={i.name}
                    loading="lazy"
                    decoding="async"
                    className={`h-[100px] absolute top-0 -translate-y-[80%] ${i.className}`}
                  />
                  <p className="text-center uppercase text-gray-600 w-[60%]">
                    {i.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className=" bg-[#f4f1ea] ">
          <TextAnimation text="Our Brands" />
          <p
            className="text-center mt-2 text-gray-500 "
            style={{
              wordSpacing: "2px",
            }}
          >
            A Wide Range Of Confectionery Items
          </p>

          <div className=" w-[54%] lg:w-[80%] max-w-[1000px] mx-auto relative mt-10 ">
            <div className="overflow-hidden relative " ref={emblaRef}>
              <div className="flex -ml-4">
                {Array(18)
                  .fill("")
                  .map((_, index) => (
                    <div
                      className="relative flex-[0_0_100%]  lg:flex-[0_0_20%] md:pl-4 flex justify-center"
                      key={index}
                    >
                      <img
                        src={`/images/logos/${index + 1}.webp`}
                        alt={`Slide ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                        onClick={() =>
                          navigate("byBrands", { state: ByBrands[index] })
                        }
                        className="w-28 object-contain aspect-auto transition duration-300 transform hover:scale-110"
                      />
                    </div>
                  ))}
              </div>
            </div>
            <button
              onClick={scrollPrev}
              className="absolute top-1/2 -translate-x-full -translate-y-1/2 bg-[#eb0029] aspect-square h-12 font-bold text-white text-4xl rounded-full flex items-center justify-center"
              aria-label="Previous"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={scrollNext}
              className="absolute top-1/2 left-full   -translate-y-1/2 bg-[#eb0029] text-white aspect-square h-12 font-bold text-4xl rounded-full flex items-center justify-center"
              aria-label="Next"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
          <section className="relative isolate ">
            <div className="absolute h-full w-full bg-[#E90028]  -left-[20%] md:-left-[60%] rounded-tr-[250px] z-[-1] "></div>
            <section className="md:h-[650px] lg:h-[550px] max-w-[1000px] mx-auto  lg:mr-auto  mt-16 md:mt-8 lg:mt-16 grid md:grid-cols-2">
              <motion.img
                layoutId="aboutImage"
                src="/images/25ywarsdashboard.webp"
                loading="lazy"
                decoding="async"
                className="w-[90%] sm:w-[70%] md:w-[90%] xl:w-[600px] xl:-translate-x-[30%] !max-w-max md:my-auto  mx-auto lg:mr-auto lg:ml-0 my-8 "
              />
              <div className="bg-[#f4f1ea] pt-8 md:ml-auto flex ">
                <div className="justify-self-center items-center self-center !h-fit mx-auto md:h-auto lg:mb-10">
                  <h2 className="font-bold capitalize text-5xl text-[#eb0029] tracking-wider">
                    25 Years
                  </h2>
                  <p className="font-bold uppercase">
                    of experience in food industries
                  </p>
                  <p className="lg:w-[400px] text-wrap w-[300px]">
                    Founded in 2001, Dazzy is a family-owned confectionery house
                    producing high-quality sugar candies and moulded chocolate
                    specialties. With decades of experience, Dazzy is now one of
                    the largest and most trusted confectionery
                    manufacturers in the world.
                  </p>
                  {/* <MouseComponent className="my-4 sm:mb-10 lg:mb-0 rounded-lg "> */}
                  <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: "#c70022" }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#eb0029] text-white px-4 py-2 my-2 rounded"
                  >
                    <Link to="/about-us" className="block">
                      Read More
                    </Link>
                  </motion.button>

                  {/* </MouseComponent> */}
                </div>
              </div>
            </section>
          </section>
        </section>
        <div className="w-full bg-[#f4f1ea] flex justify-center items-center">
          <img
            src="/videos/SUPER DELICIOUS TASTES CHOCOLATEY.gif"
            className="w-full"
            alt="Chocolatey Animation"
          />
        </div>
        <section className="pt-8 bg-[#f4f1ea] ">
          <TextAnimation text="Best Sellers" />
          <p
            className="text-center mt-2 text-gray-500 "
            style={{
              wordSpacing: "2px",
            }}
          >
            A Wide Range Of Confectionery Items
          </p>

          <div className="w-[54%] md:w-[85%] max-w-[1000px] mx-auto relative md:mt-10">
            <div className="overflow-hidden" ref={emblaSlideRef}>
              <div className="flex md:px-10">
                {Array(11)
                  .fill("")
                  .map((_, index) => (
                    <div
                      key={index}
                      className="relative  flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_20%] h-[300px] mr-14 md:mr-5 flex flex-col items-center justify-center"
                    >
                      <div className="bg-white absolute bottom-0 w-full h-[50%] rounded-t-[70px] shadow-xl z-0"></div>
                      <img
                        src="/images/brown.webp"
                        alt="brown background"
                        loading="lazy"
                        decoding="async"
                        className="absolute bottom-20  left-5 md:left-3 w-[80%] md:w-[90%] md:h-auto z-10 pointer-events-none select-none"
                      />
                      <img
                        src={`/images/BestSeller/${index + 1}.webp`}
                        alt={`Slide ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="absolute z-20 top-[15%] sm:top-[0%] mt-5 w-28 h-[150px] md:h-[200px]  sm:w-[155px]  object-contain animate-upDown"
                      />

                      <button
                        className="bg-red-600 text-white w-20 md:w-[100px] py-1 md:py-2 mt-auto mb-6 z-20 text-[12px] cursor-pointer"
                        onClick={() => navigate("/dealership")}
                      >
                        READ MORE
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            <button
              onClick={scrollSlidePrev}
              className="absolute top-1/2 -translate-x-full -translate-y-1/2 bg-[#eb0029] aspect-square h-12 font-bold text-white rounded-full flex items-center justify-center ml-[-10px]"
              aria-label="Previous Slide"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={scrollSlideNext}
              className="absolute top-1/2 left-full -translate-y-1/2  bg-[#eb0029] text-white aspect-square h-12 font-bold rounded-full flex items-center justify-center ml-[10px]"
              aria-label="Next Slide"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          <section
            className="h-[700px] overflow-hidden  mt-10 relative bg-cover bg-center"
            style={{ backgroundImage: "url('/images/sliderlarge.webp')" }}
          >
            <div className="flex  justify-center lg:justify-end h-full max-w-[1000px] mx-auto">
              <div className="bg-red-600 rounded-[50px] h-[450px] lg:h-[250px] w-[80%] md:w-[500px] flex flex-col gap-3 justify-center ml-5 mr-5 lg:ml-0  lg:mr-20 mt-auto mb-auto">
                <h2 className="text-white lg:text-3xl font-semibold text-center">
                  ABOUT DAZZY
                </h2>
                <div className="flex flex-col md:flex-row gap-5 justify-center text-center mt-5 items-center">
                  <div className="text-white font-bold lg:text-2xl bg-black rounded-2xl h-[80px] w-[100px] pt-2.5">
                    <AnimatedNumber value={50} className="text-[24px]" /> +{" "}
                    <p className="text-white text-xs font-bold">Brands</p>
                  </div>
                  <div className="text-white font-bold text-2xl bg-black rounded-2xl h-[80px] w-[100px] pt-2.5">
                    <AnimatedNumber value={300} />+{" "}
                    <p className="text-white text-xs font-bold">SKU</p>
                  </div>
                  <div className="text-white font-bold text-2xl bg-black rounded-2xl h-[80px] w-[100px] pt-2.5">
                    <AnimatedNumber value={1000} />+{" "}
                    <p className="text-white text-xs font-bold">Team</p>
                  </div>
                </div>
                <p
                  className="text-center mt-2 text-white font-bold text-lg uppercase"
                  style={{
                    wordSpacing: "2px",
                    textShadow: "0px 2px 4px rgba(0,0,0,0.4)",
                  }}
                >
                  Pan India Presence
                </p>
              </div>
            </div>
          </section>
          <section className="relative bg-[#111] text-white flex items-center justify-center min-h-[600px] px-6 isolate">
            <video
              src="/SUPER DELICIOUS TASTES CHOCOLATEY (1080 x 610 px) (1).mp4"
              loop
              muted
              autoPlay
              playsInline
              preload="none"
              className="absolute h-full w-full z-[-1] object-cover"
            ></video>
            <div className="text-center max-w-xl px-4">
              <div className="flex justify-center items-center gap-2 mb-4 text-orange-500 text-sm font-semibold">
                <img src="/images/feedback.webp" className="w-6 h-6 invert" loading="lazy" decoding="async" alt="Feedback icon" />
                <h2>TESTIMONIALS</h2>
                <img src="/images/feedback.webp" className="w-6 h-6 invert" loading="lazy" decoding="async" alt="Feedback icon" />
              </div>
              <h3 className="text-3xl font-bold mb-6">What Our Clients Say</h3>
              <Slider />
            </div>
          </section>
        </section>
      </div>
    </>
  );
};

export default Home;

const testimonials = [
  {
    name: "Vaibhav Patel",
    occupation: "Distributer",
    // ratings: "★★★★☆",
    review:
      "The quality of their toffees, candies, and chocolates is unmatched, and the unique packaging makes them easy to sell. But what really sets Dazzy apart is how they build relationships — warm, respectful, and always looking out for us. It feels more like a partnership than a business deal.",
    id: 1,
  },
  {
    name: "Vikas Shekhawat",
    occupation: "Distributer",
    // ratings: "★★★★☆",
    review:
      " The support from Dazzy has been incredible. Their chocolates and lollipops are customer favorites, and their packaging is creative and high-quality. But what we value most is their personal touch — they really care about us and our growth. It's more than business — it's a relationship built on trust.",
    id: 2,
  },
  {
    name: "Yash Khanna",
    occupation: "Web Designer",
    // ratings: "★★★★☆",
    review:
      " The support from Dazzy has been incredible. Their chocolates and lollipops are customer favorites, and their packaging is creative and high-quality. But what we value most is their personal touch — they really care about us and our growth. It's more than business — it's a relationship built on trust.",
    id: 3,
  },
  {
    name: "Bhavesh Vadodariya",
    occupation: "Web Designer",
    // ratings: "★★★★☆",
    review:
      " We’ve been distributing their products for over three years now, and our experience has been fantastic. Not only do customers love the taste, but the packaging helps the products stand out in any store. More importantly, the company has always treated us like a part of their extended family",
    id: 4,
  },
  {
    name: "Rakesh Bariya",
    occupation: "Web Designer",
    // ratings: "★★★★☆",
    review:
      " Penatibus magnis dis point parturient montes nascetur ridiculus mus Ut id lorem ac enim the vestibulum blandit nec sit amet felis. Fusce quis diam odio Cras mattis mi quis tincidunt",
    id: 5,
  },
];

const Slider = () => {
  const [selectedItem, setSelectedItem] = useState(testimonials[0]);
  const [direction, setDirection] = useState<1 | -1>(1);

  function setSlide(newDirection: 1 | -1) {
    const nextItem = wrap(
      1,
      testimonials.length,
      selectedItem.id + newDirection
    );
    setSelectedItem(testimonials[nextItem - 1]);
    setDirection(newDirection);
  }

  return (
    <>
      <section>
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <Slide
            name={selectedItem.name}
            occupation={selectedItem.occupation}
            // ratings={selectedItem.ratings}
            review={selectedItem.review}
            key={selectedItem.id}
          />
        </AnimatePresence>
      </section>
      <div className="flex mt-6 space-x-4 mx-auto w-fit *:text-2xl *:font-extrabold *:grid *:place-items-center  pb-16 sm:pb-0">
        <button
          className="w-10 h-10 rounded-full border border-red-600 text-red-600 hover:bg-red-600 hover:text-white flex items-center justify-center transition duration-300"
          onClick={() => setSlide(-1)}
        >
          <svg
            height="20px"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              {" "}
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M11.7071 4.29289C12.0976 4.68342 12.0976 5.31658 11.7071 5.70711L6.41421 11H20C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13H6.41421L11.7071 18.2929C12.0976 18.6834 12.0976 19.3166 11.7071 19.7071C11.3166 20.0976 10.6834 20.0976 10.2929 19.7071L3.29289 12.7071C3.10536 12.5196 3 12.2652 3 12C3 11.7348 3.10536 11.4804 3.29289 11.2929L10.2929 4.29289C10.6834 3.90237 11.3166 3.90237 11.7071 4.29289Z"
                fill="#ffffff"
              ></path>{" "}
            </g>
          </svg>
        </button>
        <button
          className="w-10 h-10 rounded-full bg-red-600 text-white hover:bg-red-700 flex items-center justify-center transition duration-300"
          onClick={() => setSlide(1)}
        >
          <svg
            width="20px"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              {" "}
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12.2929 4.29289C12.6834 3.90237 13.3166 3.90237 13.7071 4.29289L20.7071 11.2929C21.0976 11.6834 21.0976 12.3166 20.7071 12.7071L13.7071 19.7071C13.3166 20.0976 12.6834 20.0976 12.2929 19.7071C11.9024 19.3166 11.9024 18.6834 12.2929 18.2929L17.5858 13H4C3.44772 13 3 12.5523 3 12C3 11.4477 3.44772 11 4 11H17.5858L12.2929 5.70711C11.9024 5.31658 11.9024 4.68342 12.2929 4.29289Z"
                fill="#ffffff"
              ></path>{" "}
            </g>
          </svg>
        </button>
      </div>
    </>
  );
};

const Slide = forwardRef(function Slide(
  {
    name,
    occupation,
    // ratings,
    review,
  }: {
    name: string;
    occupation: string;
    // ratings: string;
    review: string;
  },
  ref: React.Ref<HTMLDivElement>
) {
  const direction = usePresenceData();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: direction * 50 }}
      animate={{
        opacity: 1,
        x: 0,
        transition: {
          delay: 0.2,
          type: "spring",
          visualDuration: 0.5,
          bounce: 0.4,
        },
      }}
      exit={{
        opacity: 0,
        scale: 0,
        transformOrigin: direction === -1 ? "right center" : "left center",
      }}
      className="bg-white text-gray-800 rounded-xl lg:h-[315px] shadow-lg p-6 max-w-xl relative border-orange-500 border-t-4 h-[250px] flex flex-col  justify-center  "
    >
      <div className="flex items-center mb-4">
        <img
          src="images/user-icon.jpg"
          alt={name}
          loading="lazy"
          decoding="async"
          className="w-12 h-12 rounded-full mr-4 object-cover"
        />
        <div>
          <h3 className="font-bold text-sm md:text-lg">{name}</h3>
          <p className="text-sm text-gray-500">{occupation}</p>
          {/* <div className="text-yellow-500 mt-1">{ratings}</div> */}
        </div>
      </div>
      <p className="text-gray-600 text-sm md:text-[16px]">{review}</p>
      <div className="absolute top-0 right-4 text-orange-500 text-[4.5rem] font-bold">
        ”
      </div>
    </motion.div>
  );
});