/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from "react";
// import InputText from "../input-text/index";

import "./style.scss";

// import "../../styles/animate.css";

// import "../../styles/animations.css";

// import "../../styles/form.css";

// import "../../styles/large.css";

// import "../../styles/mobile.css";

// import "../../styles/reset.css";

// import "../../styles/slick.css";

// import "../../styles/small.css";

// import "../../styles/style.css";

// import "../../styles/tablet_portrait.css";

// import "../../styles/tablet.css";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import ReactPlayer from "react-player";
const CardTwelve = () => {
  return (
    <>
      <div className="slideWrapper" id="sw_ab11">
        <div className="slide contentBlock" id="ab_11">
          <div className="carousal">
            <OwlCarousel
              className="owl-theme"
              loop
              margin={20}
              nav
              autoplay="true"
              autoplayTimeout="2000"
              autoplayHoverPause="true"
              slideBy="5"
              items="5"
              left="true"
            >
              <div className="strips " id="strip_1">
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t1.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Decentraland</p>
                    <p className="price">$564,000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t2.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Bored Ape Yacht Club</p>
                    <p className="price">$259000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t3.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">CryptoPunks: Alien</p>
                    <p className="price">$16292</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t4.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Cryptokitties: Dragon</p>
                    <p className="price">$1,607,14</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t5.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Andy Warhol “Untitled”</p>
                    <p className="price">$3,40,000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t6.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">REPLICATOR</p>
                    <p className="price">$4,10,000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t7.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Ocean Front</p>
                    <p className="price">$60,000,0</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t8.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">ICONIC CRYPTO QUEEN</p>
                    <p className="price">$43,250,0</p>
                  </div>
                </div>
              </div>
            </OwlCarousel>
          </div>
        </div>
      </div>
      <div className="slideWrapper" id="sw_ab11">
        <div className="slide contentBlock" id="ab_11">
          <div className="carousal">
            <OwlCarousel
              className="owl-theme"
              loop
              margin={20}
              nav
              autoplay="true"
              autoplayTimeout="2000"
              autoplayHoverPause="true"
              slideBy="5"
              items="5"
              right="true"
            >
              <div className="strips " id="strip_2">
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t9.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Nyan Cat</p>
                    <p className="price">$20800</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t10.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">The EverLasting Beau</p>
                    <p className="price">$89000</p>
                  </div>
                </div>

                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t11.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Hairy by Steve Aoki</p>
                    <p className="price">$700000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t12.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Decentraland</p>
                    <p className="price">$3,64,000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t13.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Crossroads</p>
                    <p className="price">$6,60,000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t14.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Everydays: The First</p>
                    <p className="price">$71,00,900</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t15.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">CryptoPunk #5217</p>
                    <p className="price">$5,440,000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t16.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Fidenza #313</p>
                    <p className="price">$3,300,000</p>
                  </div>
                </div>
              </div>
            </OwlCarousel>
            <OwlCarousel
              className="owl-theme"
              loop
              margin={20}
              nav
              autoplay="true"
              autoplayTimeout="2000"
              autoplayHoverPause="true"
              slideBy="5"
              items="5"
            >
              <div className="strips owl-carousel" id="strip_3">
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t17.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Metarift</p>
                    <p className="price">$904,413</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t18.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Genesis</p>
                    <p className="price">$552,603</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t19.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Auction Winner Picks The Name</p>
                    <p className="price">$1,330,000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t20.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">The Complete MF Collection</p>
                    <p className="price">$777,777</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t21.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Chill Baby Goat</p>
                    <p className="price">$75,000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t22.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Forever Rose</p>
                    <p className="price">$1,000,000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t23.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Axie Infinity Land</p>
                    <p className="price">$1,500,0000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t24.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Gunky's Uprising</p>
                    <p className="price">$1,333,333</p>
                  </div>
                </div>
              </div>
            </OwlCarousel>
          </div>
        </div>
      </div>
      <div className="slideWrapper" id="sw_ab11">
        <div className="slide contentBlock" id="ab_11">
          <div className="carousal">
            <OwlCarousel
              className="owl-theme"
              loop
              margin={20}
              nav
              autoplay="true"
              autoplayTimeout="2000"
              autoplayHoverPause="true"
              slideBy="5"
              items="5"
            >
              <div className="strips " id="strip_3">
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t17.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Metarift</p>
                    <p className="price">$904,413</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t18.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Genesis</p>
                    <p className="price">$552,603</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t19.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Auction Winner Picks The Name</p>
                    <p className="price">$1,330,000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t20.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">The Complete MF Collection</p>
                    <p className="price">$777,777</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t21.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Chill Baby Goat</p>
                    <p className="price">$75,000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t22.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Forever Rose</p>
                    <p className="price">$1,000,000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t23.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Axie Infinity Land</p>
                    <p className="price">$1,500,0000</p>
                  </div>
                </div>
                <div className="thumbs">
                  <img
                    src="https://cdn.beyondlife.club/media/thumbs/t24.png"
                    alt="alt"
                  />
                  <div className="details">
                    <p className="name">Gunky's Uprising</p>
                    <p className="price">$1,333,333</p>
                  </div>
                </div>
              </div>
            </OwlCarousel>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardTwelve;
