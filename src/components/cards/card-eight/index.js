/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";

import Value from "../../../hooks/useWindow.js";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
// import ReactPlayer from "react-player";
import "./style.scss";

import PosterSign from "../../../media/videos/sholay.mp4";
import ArtPunks from "../../../media/videos/Artpunk_15.mp4";
import ComicBookCover from "../../../media/videos/LivingComicBook_2.mp4";
import ChakraComicBookCover from "../../../media/videos/Juke_25_2.mp4";
import DVP from "../../../media/videos/Amitabh_posters.mp4";
import Stanlee from "../../../media/videos/preview.mp4";
import SevenPower from "../../../media/videos/seven_power_chakra_video.mp4";
import Chakraloop from "../../../media/videos/chakra_loop.mp4";


const CardEight = () => {
  const { height, width } = Value();
  let setValue;
  // console.log(width);
  {
    width <= 767 ? (setValue = 1) : (setValue = 5);
  }
  // var vid = document.getElementById("myVideo");

  //   vid.volume = 0.0;

  return (
    <>
      <div className="slideWrapper" id="sw_ab33">
        <div className="slide contentBlock" id="ab_3">
          <div className="textBlock" id="drops">
            <h1>Live in Auction</h1>
            <div className="">
              <div className="carousal">
                <div className="strips owl-carousel" id="previous_nft"></div>
                <OwlCarousel
                  className="owl-theme"
                  loop
                  margin={20}
                  autoplay="true"
                  autoplayTimeout="3000"
                  autoplayHoverPause="false"
                  dots="false"
                  slideBy="1"
                  items={setValue}
                >
                  {/* chakra artpunks */}
                  <div className="item">
                    <div className="cards blue optionBlocksWrapper">
                      <div className="imgWrapper">
                        {/* <ReactPlayer
                          volume={0}
                          className="desk_vid"
                          url="https://cdn.beyondlife.club/media/video/Artpunk_15.mp4"
                          width="100%"
                          height="100%"
                          playing
                          loop
                          muted
                        >
                          <source
                            src={
                              "https://cdn.beyondlife.club/media/video/Artpunk_15.mp4"
                            }
                            type="video/mp4"
                            // src={
                            //   "https://cdn.beyondlife.club/media/video/Artpunk_15.mp4"
                            // }
                          />
                        </ReactPlayer> */}

                        <video
                          // id="myVideo"
                          loop
                          muted="muted"
                          autoPlay
                          playsInline
                          src={ArtPunks}
                          className="first-image"
                        >
                          <source src={ArtPunks} type="video/mp4" />
                        </video>
                      </div>
                      <div className="text">
                        <h5>Chakra Artpunks</h5>
                        <p>
                          A Collection of exclusive and rare Chakra Artpunks.
                        </p>
                        <a
                          target="_blank"
                          className="qr_string"
                          href="https://marketplace.beyondlife.club/explore/category/E3GOZqvWtnyKWg8m/"
                        >
                          Access the Marketplace{" "}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* poster sign */}
                  <div className="item">
                    <div className="cards orange optionBlocksWrapper">
                      <div className="imgWrapper">
                        {/* <ReactPlayer
                          volume={0}
                          className="desk_vid"
                          url="https://cdn.beyondlife.club/media/video/sholay.mp4"
                          width="100%"
                          height="100%"
                          playing
                          loop
                          muted
                        >
                          <source
                            src={
                              "https://cdn.beyondlife.club/media/video/sholay.mp4"
                            }
                            type="video/mp4"
                            // src={
                            //   "https://cdn.beyondlife.club/media/video/sholay.mp4"
                            // }
                          />
                        </ReactPlayer> */}
                        <video
                          // id="myVideo"
                          loop
                          muted="muted"
                          autoPlay
                          playsInline
                          className="first-image"
                        >
                          <source src={PosterSign} type="video/mp4" />
                        </video>
                      </div>
                      <div className="text">
                        <h5>Poster Signed Moments</h5>
                        <p>
                          Personally signed posters highlighting the biggest
                          milestones of Amitabhji’s career.
                        </p>
                        <a
                          target="_blank"
                          href="https://marketplace.beyondlife.club/explore/category/bvJoV7E5td7pweBk/"
                        >
                          Access the Marketplace
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* hindustan times nfts */}
                  <div className="item">
                    <div className="cards seven optionBlocksWrapper">
                      <div className="imgWrapper">
                        <img
                          src="https://cdn.beyondlife.club/media/social/hindustan.gif"
                          title="Hindustan Times NFTs"
                          alt="Hindustan Times NFTs"
                        />
                      </div>
                      <div className="text">
                        <div className="text">
                          <h5>Hindustan Times NFTs</h5>
                          <p>
                            A Digital Tryst With The Defining Moments of Indian
                            History!
                          </p>
                        </div>
                        <a
                          target="_blank"
                          href="https://marketplace.beyondlife.club/explore/category/2j6XVyGrtpqO4aBA"
                        >
                          Access the Marketplace
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Animated Living Comic Book Cover */}
                  <div className="item">
                    <div className="cards eight optionBlocksWrapper">
                      <div className="imgWrapper">
                        {/* <ReactPlayer
                          volume={0}
                          className="desk_vid"
                          url={ComicBookCover}
                          width="100%"
                          height="100%"
                          playing
                          loop
                          muted
                        /> */}
                        <video
                          // id="myVideo"
                          loop
                          muted="muted"
                          autoPlay
                          playsInline
                          src={ComicBookCover}
                          className="first-image"
                        >
                          {" "}
                          <source src={ComicBookCover} type="video/mp4" />
                        </video>
                      </div>
                      <div className="text">
                        <h5>Animated Living Comic Book Cover</h5>
                        <p>
                          A collection of unique animated comic book covers
                          bringing Chakra to life!
                        </p>
                        <a
                          target="_blank"
                          className="qr_string"
                          href="https://marketplace.beyondlife.club/explore/category/zLV65qY1tXqkbjJp/"
                        >
                          Access the Marketplace{" "}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* junk25 */}
                  <div className="item">
                    <div className="cards eight optionBlocksWrapper">
                      <div className="imgWrapper">
                        {/* <ReactPlayer
                          volume={0}
                          className="desk_vid"
                          url="https://cdn.beyondlife.club/media/video/LivingComicBook_2.mp4"
                          width="100%"
                          height="100%"
                          playing
                          loop
                          muted
                        >
                          <source
                            src={
                              "https://cdn.beyondlife.club/media/video/LivingComicBook_2.mp4"
                            }
                            type="video/mp4"
                            // src={
                            //   "https://cdn.beyondlife.club/media/video/LivingComicBook_2.mp4"
                            // }
                          />
                        </ReactPlayer> */}
                        <video
                          // id="myVideo"
                          loop
                          muted="muted"
                          autoPlay
                          playsInline
                          src={ChakraComicBookCover}
                          className="first-image"
                        >
                          {" "}
                          <source src={ChakraComicBookCover} type="video/mp4" />
                        </video>
                      </div>
                      <div className="text">
                        <h5>Chakra Comic Book Cover</h5>
                        <p>
                          An element of nostalgia with a splash of digitized
                          technology!{" "}
                        </p>
                        <a
                          target="_blank"
                          className="qr_string"
                          href="https://marketplace.beyondlife.club/explore/category/Xbanwl6Et6yxZ9V4/"
                        >
                          Access the Marketplace{" "}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* madhushala */}
                  <div className="item">
                    <div className="cards red optionBlocksWrapper">
                      <div className="imgWrapper">
                        <img
                          src="https://cdn.beyondlife.club/media/cards_img_1.jpg"
                          title="Chakra's NFT"
                          alt="Amitabh’s NFT"
                        />
                      </div>
                      <div className="text">
                        <div className="text">
                          <h5>Madhushala</h5>
                          <p>
                            Golden Verses of "Madhushala" narrated musically by
                            Amitabhji with backstories.
                          </p>
                        </div>
                        <a
                          target="_blank"
                          href="https://marketplace.beyondlife.club/explore/category/Xx8nK7o5tKyQZ3P2/"
                        >
                          Access the Marketplace
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* big b punks */}
                  <div className="item">
                    <div className="cards purple optionBlocksWrapper">
                      <div className="imgWrapper">
                        <img
                          src="https://marketplace.beyondlife.club/static/media/bigb_art_punk.14cde495.gif"
                          title="Amitabh Bachchan's NFT launch"
                          alt="Amitabh Bachchan's NFT launch"
                        />
                      </div>
                      <div className="text">
                        <h5>BigB Punks</h5>
                        <p>
                          Rare Digital Cherishables from the past and the
                          present.
                        </p>
                        <a
                          target="_blank"
                          href="https://marketplace.beyondlife.club/explore/category/rBbD6yRPtp7K2Mxv"
                        >
                          Access the Marketplace
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Digitised Vintage Posters */}
                  <div className="item">
                    <div className="cards orange optionBlocksWrapper">
                      <div className="imgWrapper">
                        {/* <ReactPlayer
                          volume={0}
                          className="desk_vid"
                          url="https://cdn.beyondlife.club/Amitabh_posters.mp4"
                          width="100%"
                          height="100%"
                          playing
                          loop
                          muted
                        >
                          <source
                            src={
                              "https://cdn.beyondlife.club/Amitabh_posters.mp4"
                            }
                            type="video/mp4"
                            // src={
                            //   "https://cdn.beyondlife.club/Amitabh_posters.mp4"
                            // }
                          />
                        </ReactPlayer> */}
                        <video
                          // id="myVideo"
                          loop
                          muted="muted"
                          autoPlay
                          playsInline
                          src={DVP}
                          className="first-image"
                        >
                          <source
                            src={DVP}
                            type="video/mp4"
                            // src={
                            //   "https://cdn.beyondlife.club/Amitabh_posters.mp4"
                            // }
                          />
                        </video>
                      </div>
                      <div className="text">
                        <h5>Digitised Vintage Posters</h5>
                        <p>
                          The New-Age Manifestation of Iconic Posters of Amitabh
                          Bachchan!
                        </p>
                        <a
                          target="_blank"
                          href="https://marketplace.beyondlife.club/explore/category/pmAND7p9tAqZj0KQ/"
                        >
                          Access the Marketplace
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Stan Lee B'day NFTs */}
                  <div className="item">
                    <div className="cards seven optionBlocksWrapper">
                      <div className="imgWrapper">
                        {/* <ReactPlayer
                          volume={0}
                          className="desk_vid"
                          url="https://cdn.beyondlife.club/media/video/preview.mp4"
                          width="100%"
                          height="100%"
                          playing
                          loop
                          muted
                        >
                          <source
                            src={
                              "https://cdn.beyondlife.club/media/video/preview.mp4"
                            }
                            type="video/mp4"
                            // src={
                            //   "https://cdn.beyondlife.club/media/video/preview.mp4"
                            // }
                          />
                        </ReactPlayer> */}
                        <video
                          // id="myVideo"
                          loop
                          muted="muted"
                          autoPlay
                          playsInline
                          src={Stanlee}
                          className="first-image"
                        >
                          <source
                            src={Stanlee}
                            type="video/mp4"
                            // src={
                            //   "https://cdn.beyondlife.club/media/video/preview.mp4"
                            // }
                          />
                        </video>
                      </div>
                      <div className="text">
                        <h5>Stan Lee B'day NFTs</h5>
                        <p>
                          Honoring the Legendary Creator on his 99th Birthday!{" "}
                        </p>
                        <a
                          target="_blank"
                          className="qr_string"
                          href="https://marketplace.beyondlife.club/explore/category/jr4Mklxot4yW18L9/"
                        >
                          Access the Marketplace{" "}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Seven Chakra’s Powers */}
                  <div className="item">
                    <div className="cards orange optionBlocksWrapper">
                      <div className="imgWrapper">
                        {/* <ReactPlayer
                          volume={0}
                          className="desk_vid"
                          url="https://cdn.beyondlife.club/media/video/seven_power_chakra_video.mp4"
                          width="100%"
                          height="100%"
                          playing
                          loop
                          muted
                        >
                          <source
                            src={
                              "https://cdn.beyondlife.club/media/video/seven_power_chakra_video.mp4"
                            }
                            type="video/mp4"
                            // src={
                            //   "https://cdn.beyondlife.club/media/video/seven_power_chakra_video.mp4"
                            // }
                          />
                        </ReactPlayer> */}
                        <video
                          // id="myVideo"
                          loop
                          muted="muted"
                          autoPlay
                          playsInline
                          src={SevenPower}
                          className="first-image"
                        >
                          <source
                            src={SevenPower}
                            type="video/mp4"
                            // src={
                            //   "https://cdn.beyondlife.club/media/video/seven_power_chakra_video.mp4"
                            // }
                          />
                        </video>
                      </div>
                      <div className="text">
                        <h5>Seven Chakra’s Powers</h5>
                        <p>An NFT Collection Featuring Chakra's Powers</p>
                        <a
                          target="_blank"
                          className="qr_string"
                          href="https://marketplace.beyondlife.club/explore/category/5LpmjlAwtnqK3rOg/"
                        >
                          Access the Marketplace{" "}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Animated Chakra */}
                  <div className="item">
                    <div className="cards red optionBlocksWrapper">
                      <div className="imgWrapper">
                        {/* <ReactPlayer
                          volume={0}
                          className="desk_vid"
                          url="https://cdn.beyondlife.club/chakra_loop.mp4"
                          width="100%"
                          height="100%"
                          playing
                          loop
                          muted="muted"
                        >
                          <source
                            src={"https://cdn.beyondlife.club/chakra_loop.mp4"}
                            type="video/mp4"
                            // src={"https://cdn.beyondlife.club/chakra_loop.mp4"}
                          />
                        </ReactPlayer> */}
                        <video
                          // id="myVideo"
                          loop
                          // muted="muted"
                          autoPlay
                          playsInline
                          src={Chakraloop}
                          className="first-image"
                        >
                          {" "}
                          <source
                            src={Chakraloop}
                            type="video/mp4"
                            // src={"https://cdn.beyondlife.club/chakra_loop.mp4"}
                          />{" "}
                        </video>
                      </div>
                      <div className="text">
                        <h5>Animated Chakra</h5>
                        <p>
                          Videos showing the powers and mannerisms of Chakra the
                          Invincible!
                        </p>
                        <a
                          target="_blank"
                          className="qr_string"
                          href="https://marketplace.beyondlife.club/explore/category/ADBjplZatoygWz0n"
                        >
                          Access the Marketplace
                        </a>
                      </div>
                    </div>
                  </div>
                </OwlCarousel>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardEight;
