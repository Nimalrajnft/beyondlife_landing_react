/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import "./style.scss";

const CardFour = () => {
  return (
    <>
      <div className="slideWrapper bgBlack" id="sw_ab4">
        
          <div className="web_view_cardfour">
          <div className="slide contentBlock  owl-theme" id="ab_4">
          <OwlCarousel
            className="owl-theme"
            loop
            margin={10}
            autoplay="true"
            autoplayTimeout="10000"
            items="1"
            animateIn= 'fadeIn'
            animateOut= 'fadeOut'
          >
            <div className="items" id="ab_4">
              <div className="textBlock">
                <h1>NFT Collections You Might Have Missed</h1>
                <p>
                  In the marketplace, Loot Boxes & The Jumbo JukeBox of Amitabh
                  & Stan Lee's Chakra the Invincible can be yours to buy!
                </p>
                <h2>
                  Don't miss the (second) chance to own these legendary NFTs
                  through the marketplace!
                </h2>
              </div>
              <div className="imgBlock">
                <img
                  src="../../../media/ab_3.jpg"
                  alt="Amitabh Legendary NFT Collection"
                />
              </div>
            </div>

            <div className="items" id="ab_4_items2">
              <div className="textBlock">
                <h1>Official NFTs of Amitabh & Chakra the Invincible</h1>
                <p>
                  NFT collectors can now re-sell or auction their NFTs to
                  prospective buyers in prices proportional to the demand for
                  the NFTs!
                </p>
              </div>
              <div className="imgBlock">
                <img
                  src="../../../media/stan_1.jpg"
                  alt="Stan Lee’s Legendary NFT Collection"
                />
              </div>
            </div>
          </OwlCarousel>
          </div>
          </div>
          <div className="mobile_view_cardfour">
          <div className="slide contentBlock  owl-theme" id="ab_4">
          <OwlCarousel
            className="owl-theme"
            loop
            margin={10}
            autoplay="true"
            autoplayTimeout="10000"
            items="1"
            animateIn= 'fadeIn'
            animateOut= 'fadeOut'
          >
            <div className="items" id="ab_4">
              <div className="headingBlock">
              <h1>NFT Collections You Might Have Missed</h1>
              </div>
              <div className="imgBlock">
                <img
                  src="../../../media/ab_3.jpg"
                  alt="Amitabh Legendary NFT Collection"
                />
              </div>
              <div className="textBlock">
                
                <p>
                  In the marketplace, Loot Boxes & The Jumbo JukeBox of Amitabh
                  & Stan Lee's Chakra the Invincible can be yours to buy!
                </p>
                <h2>
                  Don't miss the (second) chance to own these legendary NFTs
                  through the marketplace!
                </h2>
              </div>              
            </div>

            <div className="items" id="ab_4_items2">
              <div className="headingBlock">
              <h1>Official NFTs of Amitabh & Chakra the Invincible</h1>
              </div>
              <div className="imgBlock">
                <img
                  src="../../../media/stan_1.jpg"
                  alt="Stan Lee’s Legendary NFT Collection"
                />
              </div>
              <div className="textBlock">
                
                <p>
                  NFT collectors can now re-sell or auction their NFTs to
                  prospective buyers in prices proportional to the demand for
                  the NFTs!
                </p>
              </div>
              
            </div>
          </OwlCarousel>
          </div>
          </div>      
      </div>
    </>
  );
};

export default CardFour;
