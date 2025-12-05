/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from "react";
// import InputText from "../input-text/index";

import "./style.scss";



const CardEleven = () => {
  return (
    <>
      <div className="slideWrapper" id="sw_ab10">
        <div className="slide contentBlock" id="ab_10">
          <div className="textBlock">
            <h1>So, What is an NFT?</h1>
            <p>
              The advent of blockchain technology brought forward emotional
              commerce through NFTs - Non-Fungible Tokens.{" "}
            </p>
            <p>
              The artwork associated with an NFT is stored on a decentralized
              file system and gives the collector the value of owning a unique
              collectible that no one else in the world does and is also
              traceable on the Blockchain, which is an immutable decentralized
              ledger of information.
            </p>
            <div className="learnMore">
              <a href="/nft">Learn More</a>
            </div>
          </div>
          <div className="imgBlock">
            {/* <img src="https://cdn.beyondlife.club/media/ab_10.png" alt=" " /> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default CardEleven;
