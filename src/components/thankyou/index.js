import React from "react";
import "./style.scss";
import Wrapper from "../wrapper/index.js";
import "../../styles/reset.css";


const index = () => {
  return (
    <>
      <Wrapper>
      <div className="contentPlace2">
        <div id="s_pop">
          <div  className="fpp_w">
            <div className="fpp_inr">
              <div className="fpp_img">
                <img src="../../media/popup_img.jpg" alt="" />
              </div>
              <div className="fpp_cnt">
                <h2>We got it!</h2>
                <p>
                  Hi there! We are beyond excited to add your idea to the list
                  of Stan Lee's Chakra the Invincible NFTs. We will get back to
                  you soon with a new set of NFT surprises.
                </p>
                <a className="close" href="/">Back to Home</a>
              </div>
              </div>
          </div>
        </div>
      </div>

       
      </Wrapper>
    </>
  );
};

export default index;
