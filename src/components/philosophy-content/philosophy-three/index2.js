import React from "react";
import "./style.scss";
// import "animate.css";

//swiper data
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, {
  Autoplay,
  EffectFade,
  Navigation,
  Pagination,
  Keyboard,
  Mousewheel,
} from "swiper";
// Import Swiper styles
import "swiper/swiper-bundle.min.css";
import "swiper/swiper.min.css";

const Index = () => {
  SwiperCore.use([EffectFade, Navigation, Pagination, Autoplay]);
  return (
    <>
      <div className="slideWrapper" id="sw_philosophy3">
        <div className="slide contentBlock" id="philosophy_3">
          <div className="textBlock">
            <h4>
              Our goal is to be inclusive and bring both the celebrities and the
              undiscovered gems to a single platform. To democratize the
              opportunity for all.{" "}
            </h4>
          </div>
          <div className="textBlock">
            <h3>
              “For those who love to collect,
              <br /> those who love to cherish,those <br /> who are inspired,
              for all those out <br /> of the box thinkers, who go left <br />{" "}
              when the world goes right, and <br /> finally for all those
              millennials who <br /> move fast, live hard, dare to love,
              <br /> forever and ever.”
            </h3>

            <div className="imgBlock">
              <img src="../../media/philosophy_3.png" alt="alt" />
            </div>
          </div>

          <div className="owlWrap">
            <div className="textBlock">
              <p>Pick An NFT |</p>
              <Swiper
                effect={"fade"}
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                  delay: 500,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay, EffectFade]}
                className="owl-theme"
              >
                <SwiperSlide className="image-data-slide">
                  <div className="owl-datas-two-file-1">Bid It.</div>
                </SwiperSlide>
                <SwiperSlide className="image-data-slide">
                  <div className="owl-datas-two-file-2">Own It.</div>
                </SwiperSlide>
                <SwiperSlide className="image-data-slide">
                  <div className="owl-datas-two-file-3">Trade It.</div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
