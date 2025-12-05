import React from "react";
import "./style.scss";

import { Carousel } from "react-responsive-carousel";
import { useHistory } from "react-router-dom";

import heroVideoBox from "../../media/images/amithabNft.mp4";
import silsila_video from "../../media/images/marketplace/silsila.mp4";
import bigb_artpunk from "../../media/images/marketplace/bigb_art_punk.gif";
import madhushala_nft from "../../media/images/marketplace/madhushala_nft.mp4";
import chakra_artpunks from "../../media/images/marketplace/chakra_artpunks.gif";
import comic_cover_new from "../../media/images/marketplace/comic_cover_new.jpg";
import digital_poster from "../../media/images/marketplace/digital_poster.gif";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "./style.scss";
import majnu from "../..//media/images/fullyfaltoo_drop/Majnu.jpeg";
import wingesh from "../../media/images/fullyfaltoo_drop/wingesh.png";
import rangu from "../../media/images/fullyfaltoo_drop/rangu.png";
import latimes from "../../media/images/latimes/LATIMES.mp4";
import kalpana from "../../media/images/kalpana/kalpana.mp4";
import fullyfaltoo from "../../media/images/fullyfaltoo_drop/fullyfaltoo.mp4";

//newly added from drive
import Artpunk from "../../media/media/video/Artpunk_15.mp4";
import Sholay from "../../media/media/video/sholay.mp4";
import Livingcomicbook from "../../media/media/video/LivingComicBook_2.mp4";
import Junk25 from "../../media/media/video/Juke_25_2.mp4";
import Amitabhposter from "../../media/media/Amitabh_posters.mp4";
import Asiafirst from "../../media/media/video/metaverse_hogwards.mp4";
import Sevenchakra from "../../media/media/video/seven_power_chakra_video.mp4";
import Chakraloop from "../../media/media/video/chakra_loop.mp4";
import PosterV from "../../media/media/social/hindustan_3.gif";

import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, {
  Navigation,
  Pagination,
  Keyboard,
  Mousewheel,
  Autoplay,
} from "swiper";
// Import Swiper styles
import "swiper/swiper-bundle.min.css";
import "swiper/swiper.min.css";
import { openWindow } from "../../../utils/common";

const BannerSlide = ({ list = [] }) => {
  SwiperCore.use([Navigation, Pagination, Keyboard, Mousewheel,Autoplay]);
  const history = useHistory();

  const handleNavigate = (input) => {
    if (input === "Hindustan Times NFT") {
      history.push(`/hindustan-times-NFT`);
    } else if (input === "The Unexplored Space of Kalpana Chawla") {
      history.push(`/kalpana-chawla-NFT`);
    } else if (input === "L.A. Times Collectible NFTs") {
      history.push(`/latimes-NFT`);
    } else if (input === "Fully Faltoo NFTs") {
      history.push(`https://marketplace.beyondlife.club/fully-faltoo-NFT/adwvo7aRtK9qkN3E`);
    } else {
      const data = list.find((obj) => obj.name === input);
      data?.slug && history.push(`/explore/category/${data?.slug}`);
    }
  };

  const static_url = [
    {
      name: "Fully Faltoo NFTs",
      type: "video",
      url: fullyfaltoo,
    },
    {
      name: "L.A. Times Collectible NFTs",
      type: "video",
      url: latimes,
    },
    {
      name: "The Unexplored Space of Kalpana Chawla",
      type: "video",
      url: kalpana,
    },
    {
      name: "Chakra Artpunks",
      type: "video",
      url: Artpunk,
    },
    // {
    //   name: "Let's Go L.A.",
    //   type: "image",
    //   url: "https://nft.latimes.com/static/media/Let_s_Go_LA.57905f92.png",
    // },
    // {
    //   name: "By the Horns",
    //   type: "image",
    //   url: "https://nft.latimes.com/static/media/By_the_Horns.b531d955.png",
    // },
    {
      name: "Poster Signed Moments",
      type: "video",
      url: Sholay,
    },
    {
      name: "Animated Living Comic Book Cover",
      type: "video",
      url: Livingcomicbook,
    },
    {
      name: "Chakra Comic Book Cover",
      type: "video",
      url: Junk25,
    },
    {
      name: "BigB Punks",
      type: "image",
      url: bigb_artpunk,
    },
    {
      name: "Digitised Vintage Posters",
      type: "video",
      url: Amitabhposter,
    },
    {
      name: "Asia's First Metaverse wedding NFT Collection",
      type: "video",
      url: Asiafirst,
    },
    {
      name: "Seven Chakra's Powers",
      type: "video",
      url: Sevenchakra,
    },
    {
      name: "Madhushala",
      type: "video",
      url: madhushala_nft,
    },
    {
      name: "Animated Chakra",
      type: "video",
      url: Chakraloop,
    },
    {
      name: "Hindustan Times NFT",
      type: "image",
      url: PosterV,
    },
  ];
  return (
    <>
      <div className="main-contain">
        <div className="container-title">
          <h2>Featured NFT collections</h2>
        </div>
        <div className="container-fluid mt-4 hero-carousel-mobile">
          <Swiper
            slidesPerView="auto"
            spaceBetween={0}
            modules={[Navigation, Keyboard, Mousewheel]}
            // allowTouchMove= "false"
            touchRatio = "0"
            className="swiper"
            id="swiper-color"
            navigation
            di
            keyboard={{ enabled: true }}
            mousewheel={{ forceToAxis: true }}
            preventInteractionOnTransition={true}
            freeMode={true}
            freeModeMinimumVelocity={0.2}
            freeModeMomentum={true}
          >
            <div className="row">
              <div className="col-12">
                <SwiperSlide key={1} style={{ maxWidth: "100%" }}>
                  <div style={{ height: "60vh" }}>
                    <Carousel
                      showThumbs={false}
                      dynamicHeight={true}
                      useKeyboardArrows
                      autoPlay
                      interval={3000}
                      showArrows={false}
                      showStatus={false}
                      stopOnHover
                      infiniteLoop={true}
                      swipeable={true}
                      // animationHandler={"fade"}
                    >
                      <div
                        style={{ overflow: "hidden" }}
                        className="cat-block"
                        role={"button"}
                        onClick={() => openWindow("https://marketplace.beyondlife.club/fully-faltoo-NFT/adwvo7aRtK9qkN3E","_blank")}
                      >
                        <h5 className="cat-title ">Fully Faltoo NFTs</h5>

                        <video
                          loop
                          muted
                          autoPlay
                          playsInline
                          src={fullyfaltoo}
                          className="first-image"
                          style={{
                            height: "60vh",
                          }}
                        ></video>
                      </div>
                      <div
                        style={{ overflow: "hidden" }}
                        className="cat-block"
                        role={"button"}
                        onClick={() =>
                          openWindow("https://marketplace.beyondlife.club/latimes-NFT","_blank")
                        }
                      >
                        <h5 className="cat-title ">
                          L.A. Times Collectible NFTs
                        </h5>

                        <video
                          loop
                          muted
                          autoPlay
                          playsInline
                          src={latimes}
                          className="first-image la_video"
                          style={{
                            height: "60vh",
                          }}
                        ></video>
                      </div>
                      <div
                        style={{ overflow: "hidden" }}
                        className="cat-block"
                        role={"button"}
                        onClick={() =>
                          openWindow(
                            "https://marketplace.beyondlife.club/kalpana-chawla-NFT","_blank"
                          )
                        }
                      >
                        <h5 className="cat-title">
                          The Unexplored Space of Kalpana Chawla
                        </h5>

                        <video
                          loop
                          muted
                          autoPlay
                          playsInline
                          src={kalpana}
                          className="first-image"
                          style={{
                            height: "60vh",
                          }}
                        ></video>
                      </div>
                      <div
                        className="cat-block"
                        role={"button"}
                        style={{
                          height: "60vh",
                        }}
                        onClick={() => openWindow("https://marketplace.beyondlife.club/explore/category/rBbD6yRPtp7K2Mxv","_blank")}
                      >
                        <h5 className="cat-title ">BigB Punks</h5>
                        {(() => {
                          if (list[5]?.asset_type?.includes("video")) {
                            return (
                              <video
                                loop
                                muted
                                autoPlay
                                playsInline
                                src={
                                  list[5]?.asset_url
                                    ? list[5]?.asset_url
                                    : heroVideoBox
                                }
                                className="first-image"
                                style={{
                                  height: "60vh2)",
                                }}
                              ></video>
                            );
                          } else {
                            return (
                              <img
                                src={bigb_artpunk}
                                className="first-image"
                                style={{ height: "100%" }}
                              />
                            );
                          }
                        })()}
                      </div>
                      <div
                        className="cat-block"
                        role={"button"}
                        style={{
                          height: "60vh",
                        }}
                        onClick={() =>
                         openWindow("https://marketplace.beyondlife.club/explore/category/pmAND7p9tAqZj0KQ","_blank")
                        }
                      >
                        <h5 className="cat-title">Digitised Vintage Posters</h5>
                        <video
                          loop
                          muted
                          autoPlay
                          playsInline
                          src={Amitabhposter}
                          className="first-image"
                          style={{ height: "100%" }}
                        ></video>
                      </div>
                      <div
                        className="cat-block"
                        role={"button"}
                        style={{
                          height: "60vh",
                        }}
                        onClick={() =>
                          openWindow(
                            "https://marketplace.beyondlife.club/explore/category/b6D9XykwtLOyNJRO","_blank"
                          )
                        }
                      >
                        <h5 className="cat-title">
                          Asia's First Metaverse wedding NFT Collection
                        </h5>
                        <video
                          loop
                          muted
                          autoPlay
                          playsInline
                          src={Asiafirst}
                          className="first-image"
                          style={{ height: "100%" }}
                        ></video>
                      </div>
                      <div
                        className="cat-block"
                        role={"button"}
                        style={{
                          height: "60vh",
                        }}
                        onClick={() => openWindow("https://marketplace.beyondlife.club/explore/category/5LpmjlAwtnqK3rOg","_blank")}
                      >
                        <h5 className="cat-title">Seven Chakra's Powers</h5>
                        <video
                          loop
                          muted
                          autoPlay
                          playsInline
                          src={Sevenchakra}
                          className="first-image"
                          style={{ height: "100%" }}
                        ></video>
                      </div>
                      <div
                        className="cat-block"
                        role={"button"}
                        style={{
                          height: "60vh",
                        }}
                        onClick={() => openWindow("https://marketplace.beyondlife.club/hindustan-times-NFT","_blank")}
                      >
                        <h5 className="cat-title">Hindustan Times NFT</h5>
                        <img
                          src={PosterV}
                          className="first-image"
                          style={{ height: "100%" }}
                        />
                      </div>
                      <div
                        className="cat-block"
                        role={"button"}
                        style={{
                          height: "60vh",
                        }}
                        onClick={() => openWindow("https://marketplace.beyondlife.club/explore/category/ADBjplZatoygWz0n","_blank")}
                      >
                        <h5 className="cat-title">Animated Chakra</h5>
                        <video
                          loop
                          muted
                          autoPlay
                          playsInline
                          src={Chakraloop}
                          className="first-image"
                          style={{ height: "100%" }}
                        ></video>
                      </div>
                      <div
                        className="cat-block"
                        role={"button"}
                        style={{
                          height: "60vh",
                        }}
                        onClick={() => openWindow("https://marketplace.beyondlife.club/explore/category/E3GOZqvWtnyKWg8m","_blank")}
                      >
                        <h5 className="cat-title">Chakra Artpunks</h5>
                        <video
                          loop
                          muted
                          autoPlay
                          playsInline
                          src={Artpunk}
                          className="first-image"
                          style={{ height: "100%" }}
                        ></video>
                      </div>
                      <div
                        className="cat-block"
                        role={"button"}
                        style={{
                          height: "60vh",
                        }}
                        onClick={() => openWindow("https://marketplace.beyondlife.club/explore/category/bvJoV7E5td7pweBk","_blank")}
                      >
                        <h5 className="cat-title">Poster Signed Moments</h5>
                        <video
                          loop
                          muted
                          autoPlay
                          playsInline
                          src={Sholay}
                          className="first-image"
                          style={{ height: "100%" }}
                        ></video>
                      </div>
                      <div
                        className="cat-block"
                        role={"button"}
                        style={{
                          height: "60vh",
                        }}
                        onClick={() =>
                          openWindow("https://marketplace.beyondlife.club/explore/category/zLV65qY1tXqkbjJp","_blank")
                        }
                      >
                        <h5 className="cat-title">
                          Animated Living Comic Book Cover
                        </h5>

                        <video
                          loop
                          muted
                          autoPlay
                          playsInline
                          src={Livingcomicbook}
                          className="first-image"
                          style={{ height: "100%" }}
                        ></video>
                      </div>
                      <div
                        className="cat-block"
                        role={"button"}
                        style={{
                          height: "60vh",
                        }}
                        onClick={() =>
                          openWindow("https://marketplace.beyondlife.club/explore/category/Xbanwl6Et6yxZ9V4","_blank")
                        }
                      >
                        <h5 className="cat-title">Chakra Comic Book Cover</h5>
                        <video
                          loop
                          muted
                          autoPlay
                          playsInline
                          src={Junk25}
                          className="first-image"
                          style={{ height: "100%" }}
                        ></video>
                      </div>
                      <div
                        className="cat-block"
                        role={"button"}
                        style={{
                          height: "60vh",
                        }}
                        onClick={() => openWindow("https://marketplace.beyondlife.club/explore/category/Xx8nK7o5tKyQZ3P2","_blank")}
                      >
                        <h5 className="cat-title">Madhushala</h5>
                        <video
                          src={madhushala_nft}
                          loop
                          muted
                          autoPlay
                          playsInline
                          className="first-image"
                          style={{ height: "100%" }}
                        ></video>
                      </div>
                    </Carousel>

                    {/* <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div> */}
                  </div>
                </SwiperSlide>
                {/* ji */}
              </div>
            </div>
          </Swiper>
        </div>
        <div className="container-fluid mt-4 hero-carousel-desktop">
          
          <div className="inner-container-middle">
            <Swiper
              slidesPerView="auto"
              spaceBetween={0}
              modules={[Navigation, Keyboard, Mousewheel]}
              touchRatio = "0"
              className="swiper"
              id="swiper-color"
              navigation
              di
              keyboard={{ enabled: true }}
              mousewheel={{ forceToAxis: true }}
              preventInteractionOnTransition={true}
              freeMode={true}
              freeModeMinimumVelocity={0.2}
              freeModeMomentum={true}
            >
              <div className="row">
                <div className="col">
                  <SwiperSlide key={1} style={{ maxWidth: "45%" }}>
                    <div style={{ height: "calc((100vw - 7rem) / 2)" }}>
                    <Swiper
            slidesPerView="auto"
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{

              clickable: true,
            }}
            spaceBetween={0}
            modules={[Navigation, Keyboard, Mousewheel,Autoplay,Pagination]}
            // allowTouchMove= "false"
            // touchRatio = "0"
            className="swiper"
            id="swiper-color"
            navigation
            di
            keyboard={{ enabled: true }}
            mousewheel={{ forceToAxis: true }}
            preventInteractionOnTransition={true}
            freeMode={true}
            freeModeMinimumVelocity={0.2}
            freeModeMomentum={true}
          >
            
                      
                        <SwiperSlide key={1} style={{ maxWidth: "100%" }}><div
                          style={{ overflow: "hidden" }}
                          className="cat-block"
                          role={"button"}
                          onClick={() => openWindow("https://marketplace.beyondlife.club/fully-faltoo-NFT/adwvo7aRtK9qkN3E","_blank")}
                        >
                          <h5 className="cat-title big-box">
                            Fully Faltoo NFTs
                          </h5>

                          <video
                            loop
                            muted
                            autoPlay
                            playsInline
                            src={fullyfaltoo}
                            className="first-image"
                            style={{
                              height: "calc((100vw - (7rem))/2)",
                            }}
                          ></video>
                        </div></SwiperSlide>
                        
                        <SwiperSlide key={1} style={{ maxWidth: "100%" }}><div
                          style={{ overflow: "hidden" }}
                          className="cat-block"
                          role={"button"}
                          onClick={() =>
                            openWindow("https://marketplace.beyondlife.club/latimes-NFT","_blank")
                          }
                        >
                          <h5 className="cat-title big-box">
                            L.A. Times Collectible NFTs
                          </h5>

                          <video
                            loop
                            muted
                            autoPlay
                            playsInline
                            src={latimes}
                            className="first-image la_video"
                            style={{
                              height: "calc((100vw - (7rem))/2)",
                            }}
                          ></video>
                        </div></SwiperSlide>
                        
                        <SwiperSlide key={1} style={{ maxWidth: "100%" }}><div
                          style={{ overflow: "hidden" }}
                          className="cat-block"
                          role={"button"}
                          onClick={() =>
                            openWindow(
                              "https://marketplace.beyondlife.club/kalpana-chawla-NFT","_blank"
                            )
                          }
                        >
                          <h5 className="cat-title big-box">
                            The Unexplored Space of Kalpana Chawla
                          </h5>

                          <video
                            loop
                            muted
                            autoPlay
                            playsInline
                            src={kalpana}
                            className="first-image"
                            style={{
                              height: "calc((100vw - (7rem))/2)",
                            }}
                          ></video>
                        </div>
                      </SwiperSlide>
                      </Swiper>
                    </div>
                  </SwiperSlide>
                </div>
                <div className="col">
                  <SwiperSlide key={1} style={{ maxWidth: "30%" }}>
                    <div className=" content-one">
                      <div className="row">
                        <div className="col pb-4">
                          <div
                            className="cat-block"
                            role={"button"}
                            style={{
                              height: "calc(((((100vw - (8.5rem))/2)/3)*2) )",
                            }}
                            onClick={() => openWindow("https://marketplace.beyondlife.club/explore/category/rBbD6yRPtp7K2Mxv","_blank")}
                          >
                            <h5 className="cat-title ">BigB Punks</h5>
                            {(() => {
                              if (list[5]?.asset_type?.includes("video")) {
                                return (
                                  <video
                                    loop
                                    muted
                                    autoPlay
                                    playsInline
                                    src={
                                      list[5]?.asset_url
                                        ? list[5]?.asset_url
                                        : heroVideoBox
                                    }
                                    className="first-image"
                                    style={{
                                      height: "calc((100vw - (7rem + 6rem))/2)",
                                    }}
                                  ></video>
                                );
                              } else {
                                return (
                                  <img
                                    src={bigb_artpunk}
                                    className="first-image"
                                    style={{ height: "100%" }}
                                  />
                                );
                              }
                            })()}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="imagedata">
                      <div className="row ">
                        <div className="col">
                          <div
                            className="cat-block"
                            role={"button"}
                            style={{
                              height: "calc(((100vw - 13rem)/2)/3)",
                            }}
                            onClick={() =>
                              openWindow("https://marketplace.beyondlife.club/explore/category/pmAND7p9tAqZj0KQ","_blank")
                             }
                          >
                            <h5 className="cat-title">
                              Digitised Vintage Posters
                            </h5>
                            <video
                              loop
                              muted
                              autoPlay
                              playsInline
                              src={Amitabhposter}
                              className="first-image"
                              style={{ height: "100%" }}
                            ></video>
                          </div>
                        </div>
                        <div className="col">
                          <div
                            className="cat-block"
                            role={"button"}
                            style={{
                              height: "calc(((100vw - 13rem)/2)/3)",
                            }}
                            onClick={() =>
                              openWindow(
                                "https://marketplace.beyondlife.club/explore/category/b6D9XykwtLOyNJRO","_blank"
                              )
                            }
                          >
                            <h5 className="cat-title">
                              Asia's First Metaverse wedding NFT Collection
                            </h5>
                            <video
                              loop
                              muted
                              autoPlay
                              playsInline
                              src={Asiafirst}
                              className="first-image"
                              style={{ height: "100%" }}
                            ></video>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </div>
                <div className="col">
                  <SwiperSlide key={1} style={{ maxWidth: "25%" }}>
                    <div className="row">
                      <div className="col pb-2">
                        <div
                          className="cat-block"
                          role={"button"}
                          style={{
                            height: "calc(((((100vw - (7rem + 6rem))/2)/3) ))",
                          }}
                          onClick={() => openWindow("https://marketplace.beyondlife.club/explore/category/5LpmjlAwtnqK3rOg","_blank")}
                        >
                          <h5 className="cat-title">Seven Chakra's Powers</h5>
                          <video
                            loop
                            muted
                            autoPlay
                            playsInline
                            src={Sevenchakra}
                            className="first-image"
                            style={{ height: "100%" }}
                          ></video>
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col pb-2 ">
                        <div
                          className="cat-block"
                          role={"button"}
                          style={{
                            height: "calc(((((100vw - (7rem + 6rem))/2)/3)))",
                          }}
                          onClick={() => openWindow("https://marketplace.beyondlife.club/hindustan-times-NFT","_blank")}
                        >
                          <h5 className="cat-title">Hindustan Times NFT</h5>
                          <img
                            src={PosterV}
                            className="first-image"
                            style={{ height: "100%" }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col pb-2">
                        <div
                          className="cat-block"
                          role={"button"}
                          style={{
                            height: "calc(((100vw - 13rem) / 2) / 3)",
                          }}
                          onClick={() => openWindow("https://marketplace.beyondlife.club/explore/category/ADBjplZatoygWz0n","_blank")}
                        >
                          <h5 className="cat-title">Animated Chakra</h5>
                          <video
                            loop
                            muted
                            autoPlay
                            playsInline
                            src={Chakraloop}
                            className="first-image"
                            style={{ height: "100%" }}
                          ></video>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </div>
              </div>
            </Swiper>
          </div>
          <div className="inner-container-two">
            <Swiper
              slidesPerView="auto"
              spaceBetween={0}
              modules={[Navigation, Keyboard, Mousewheel]}
              touchRatio = "0"
              className="swiper"
              id="swiper-color"
              navigation
              di
              keyboard={{ enabled: true }}
              mousewheel={{ forceToAxis: true }}
              preventInteractionOnTransition={true}
              freeMode={true}
              freeModeMinimumVelocity={0.2}
              freeModeMomentum={true}
            >
              <div className="row">
                <div className="col">
                  <SwiperSlide
                    key={1}
                    style={{ maxWidth: "100%" }}
                    className="container-margin-spacing"
                  >
                    <div className="row">
                      <div className="col pb-4">
                        <div
                          className="cat-block"
                          role={"button"}
                          style={{
                            height: "calc(((100vw - -10rem) / 2) / 3)",
                          }}
                          onClick={() => openWindow("https://marketplace.beyondlife.club/explore/category/E3GOZqvWtnyKWg8m","_blank")}
                        >
                          <h5 className="cat-title">Chakra Artpunks</h5>
                          <video
                            loop
                            muted
                            autoPlay
                            playsInline
                            src={Artpunk}
                            className="first-image"
                            style={{ height: "100%" }}
                          ></video>
                        </div>
                      </div>
                      <div className="col pb-4">
                        <div
                          className="cat-block"
                          role={"button"}
                          style={{
                            height: "calc(((100vw - -10rem) / 2) / 3)",
                          }}
                          onClick={() => openWindow("https://marketplace.beyondlife.club/explore/category/bvJoV7E5td7pweBk","_blank")}
                        >
                          <h5 className="cat-title">Poster Signed Moments</h5>
                          <video
                            loop
                            muted
                            autoPlay
                            playsInline
                            src={Sholay}
                            className="first-image"
                            style={{ height: "100%" }}
                          ></video>
                        </div>
                      </div>
                      <div className="col pb-4">
                        <div
                          className="cat-block"
                          role={"button"}
                          style={{
                            height: "calc(((100vw - -10rem) / 2) / 3)",
                          }}
                          onClick={() =>
                            openWindow("https://marketplace.beyondlife.club/explore/category/zLV65qY1tXqkbjJp","_blank")
                          }
                        >
                          <h5 className="cat-title">
                            Animated Living Comic Book Cover
                          </h5>
                          {/* <img
            src={comic_cover_new}
            className="first-image"
            style={{ height: "100%" }}
          /> */}
                          <video
                            loop
                            muted
                            autoPlay
                            playsInline
                            src={Livingcomicbook}
                            className="first-image"
                            style={{ height: "100%" }}
                          ></video>
                        </div>
                      </div>
                      <div className="col pb-4">
                        <div
                          className="cat-block"
                          role={"button"}
                          style={{
                            height: "calc(((100vw - -10rem) / 2) / 3)",
                          }}
                          onClick={() =>
                            openWindow("https://marketplace.beyondlife.club/explore/category/Xbanwl6Et6yxZ9V4","_blank")
                          }
                        >
                          <h5 className="cat-title">Chakra Comic Book Cover</h5>
                          <video
                            loop
                            muted
                            autoPlay
                            playsInline
                            src={Junk25}
                            className="first-image"
                            style={{ height: "100%" }}
                          ></video>
                        </div>
                      </div>
                      <div className="col pb-4">
                        <div
                          className="cat-block"
                          role={"button"}
                          style={{
                            height: "calc(((100vw - -10rem) / 2) / 3)",
                          }}
                          onClick={() => openWindow("https://marketplace.beyondlife.club/explore/category/Xx8nK7o5tKyQZ3P2","_blank")}
                        >
                          <h5 className="cat-title">Madhushala</h5>
                          <video
                            src={madhushala_nft}
                            loop
                            muted
                            autoPlay
                            playsInline
                            className="first-image"
                            style={{ height: "100%" }}
                          ></video>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </div>
              </div>
            </Swiper>
          </div>
        </div>
      </div>
    </>
  );
};

export default BannerSlide;
