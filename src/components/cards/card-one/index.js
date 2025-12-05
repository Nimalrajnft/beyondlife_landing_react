/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";
import "./style.scss";

const CardOne = () => {
  return (
    <>
      <div className="card-one-wrapper fadeUp" id="sw_ab1">
        <div className="slide contentBlock" id="ab_1">
          <img
            className="artist_1"
            src="../../media/lp_chakra.png"
            alt="Buy Chakra NFT In beyondlife NFT Marketplace"
          />
          <img
            className="artist_2"
            src="../../media/chakra_final.jpg"
            alt="Buy Amitabh NFT In beyondlife NFT Platform"
          />
          <div className="textBlock">
            <h1>BeyondLife.club's Exclusive NFT Marketplace</h1>
            <p id="dIntro">
              Did you miss your chance to collect Amitabh Bachchan & Stan Lee's
              Chakra the Invincible NFTs? We've got you covered! Now get them on
              the BeyondLife.club Marketplace to bid, buy, and trade.
            </p>
            <div className="learnMore qr_string">
              <a href="https://marketplace.beyondlife.club/">
                Access the Marketplace
              </a>
            </div>
          </div>
          <p id="mIntro">
            {" "}
            Did you miss your chance to collect Amitabh Bachchan & Stan Lee's
            Chakra the Invincible NFTs? We've got you covered! Now get them on
            the BeyondLife.club Marketplace to bid, buy, and trade.
          </p>
        </div>
      </div>
    </>
  );
};

export default CardOne;
