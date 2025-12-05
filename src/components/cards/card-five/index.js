/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from "react";
import "./style.scss";

import "../../styles/animate.css";

import "../../styles/animations.css";

import "../../styles/form.css";

import "../../styles/large.css";

import "../../styles/mobile.css";

import "../../styles/reset.css";

import "../../styles/slick.css";

import "../../styles/small.css";

import "../../styles/style.css";

import "../../styles/tablet_portrait.css";

import "../../styles/tablet.css";

const CardFive = () => {
  return (
    <div className="slideWrapper" id="sw_ab5">
      <div className="slide contentBlock" id="ab_5">
        <div className="textBlock">
          <h1>Stay Updated</h1>
          <p>Subscribe to our newsletter for the latest updates.</p>

          <form id="interest_form" method="POST">
            <div className="formGroup">
              <input
                className="interest_form_email"
                type="email"
                name="Nemail"
                placeholder="name@example.com"
              />
              <p className="interest_email_error"></p>
              <input
                type="submit"
                className="interest_form"
                data-form="interest_form"
              />
            </div>
          </form>
          <div className="optionBlocksWrapper">
            <div className="optionBlocks">
              <img
                src="https://cdn.beyondlife.club/media/register_for_drop.png"
                alt="Sign-in/Sign-up on the NFT Marketplace"
              />
              <h3>Sign-in/Sign-up on the Marketplace</h3>
              <p>Sign-up/Sign-in with your BeyondLife.club ID</p>
            </div>
            <div className="optionBlocks">
              <img
                src="https://cdn.beyondlife.club/media/bid_on_auction.png"
                alt="Sell | Bid | Buy on the NFT Platform"
              />
              <h3>Sell | Bid | Buy</h3>
              <p>
                List your NFT for sale or auction or buy/bid on your choicest
                NFTs listed!
              </p>
            </div>
            <div className="optionBlocks">
              <img
                src="https://cdn.beyondlife.club/media/own_the_nft.png"
                alt="Claim Your NFT"
              />
              <h3>Complete the Process</h3>
              <p>
                Once the auction/buying is over, you've successfully
                acquired/sold your NFTs!
              </p>
            </div>
            <div className="optionBlocks">
              <img
                src="./media/trade_the_nft.png"
                alt="Trade Your NFT In Marketplace"
              />
              <h3>Trade them again or buy more!</h3>
              <p>
                You can choose to trade your newly bought NFTs or buy more NFTs
                from the marketplace!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardFive;
