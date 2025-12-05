import React from "react";
import "./style.scss";
import ReactPlayer from "react-player";

const NftOne = () => {
  return<>
   <div className="slideWrapper" id="sw_nft1">
  <div className="slide contentBlock" id="nft_1">
    <div className="textBlock">
      <h1>What is an NFT?</h1>
      <p>
        In simple terms, NFT is a digital asset that is rare, unique, and
        appreciates over time in value as you trade or auction. It is an
        asset deemed as a “collectible.” NFT stands for Non-Fungible Token;
        it proves authenticity and ownership of the digital goods.{" "}
      </p>
    </div>
    <div className="vidBlock imgBlock">
      <ReactPlayer
        className="desk_vid2"
        url="../../media/video/vid_1.mp4"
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
</>
};

export default NftOne;
