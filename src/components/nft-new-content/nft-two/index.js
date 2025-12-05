import React from "react";
import "./style.scss";
import Value from "../../../hooks/useWindow.js";

import ReactPlayer from "react-player";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";




const NftTwo = () => {
  const { width } = Value();
let styledata ;
{
  width <= 1923 ? (styledata = "100%") : (styledata = "100vw");
}

  return (
    <>
      <div className="slideWrapper  " id="sw_nft2">
        <div className="slide contentBlock  " id="nft_2">
          <div className="textBlock">
          <div className="itemsWrapper">
              <OwlCarousel
                className="owl-theme "
                loop
                margin={10}
                nav
                animateIn='fadeIn'
                animateOut='fadeOut'
                autoplay="true"
                autoplayTimeout="1000"
                autoplayHoverPause="true"              // slideBy="2"
                items="1"                              
                >
                {/* <div className="" id="ab_4_items1"> */}
                <div className="items">
                  <p>
                    The artwork associated with an NFT is stored on a
                    decentralized file system and gives the collector the value
                    of owning a unique collectible that no one else in the world
                    has.
                  </p>
                  <p>
                    It is also traceable on the Blockchain, which is an
                    immutable decentralized ledger of information.
                  </p>
                </div>
                {/* </div> */}

                {/* <div className="" id="ab_4_items2"> */}
                <div className="items">
                  <p>
                    Once created, the artwork starts its life on the given
                    blockchain, where a fan or collector can purchase it and
                    where it can be subsequently exchanged, traded, or held by
                    collectors like any other rare artifact.
                  </p>
                </div>
                {/* </div> */}
                <div class="items">
                  <p>
                    When an NFT is sold, it is directly transferred to the
                    buyer’s wallet, while the corresponding price in
                    cryptocurrency is moved to the seller’s wallet.
                  </p>
                  <p>
                    Thanks to the blockchain, each transaction is
                    cryptographically secured and peer-to-peer, meaning neither
                    the funds nor the asset is ever held by the gallery or any
                    other third party.
                  </p>
                </div>
              </OwlCarousel>
             
            </div>
            
            <div className="vidBlock ">
            <ReactPlayer
              className="desk_vid2"
              url="../../media/video/vid_2.mp4"
              // style={styledata}
              height="100%"
              width={styledata}
              playing
              loop
              muted
            >
             
              
            </ReactPlayer>
            </div>        
          </div>
          
          
          
        </div>
      </div>
    </>
  );
};

export default NftTwo;
