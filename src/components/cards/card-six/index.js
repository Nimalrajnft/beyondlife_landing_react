/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";
import "./style.scss";

import ReactPlayer from "react-player";

const CardSix = () => {
  return (
    <div>
      <div className="slideWrapper" id="sw_ab6">
        <div className="slide contentBlock" id="ab_6">
          <div className="textBlock">
            <h1>A Platform to Buy... and to Sell!</h1>
            <p>
              The BeyondLife.club NFT marketplace provides a platform to buy and
              sell official and prized NFT collections including the greatest
              Bollywood superstar Amitabh Bachchan and the legendary creator
              Stan Lee's Chakra the Invincible.{" "}
            </p>
            <p>
              Participating in the BeyondLife.club marketplace enables you to
              become a part of an elite spectrum of NFT collectors who can
              transact official and highly rare NFTs that you can't find in any
              other marketplace. The marketplace is all set to grow bigger and
              better with more official and exclusive NFT drops lined up for
              launch at BeyondLife.club.{" "}
            </p>
          </div>
          <div className="vidBlock imgBlock">
            <ReactPlayer
              className="desk_vid"
              url="../../media/video/video_3.mp4"
              width="100%"
              height="100%"
              playing
              loop
              muted
            >
              
            </ReactPlayer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardSix;
