/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from "react";
// import "../../../styles/style.scss"
import "./style.scss";
import { emailApi } from "../../../api/axios-newsletter";
import { useHistory, useRouteMatch } from "react-router";
import { validateEmail } from "../../../utils/common";
import InputText from "../../input-text";
import { BiLoaderAlt } from "react-icons/bi";
import { Button, Form } from "react-bootstrap";
import { useSelector } from "react-redux";
import { HiOutlineArrowRight } from "react-icons/hi";
import {  useDispatch } from "react-redux";

import PopUp from "../../thankyou-popup/index.js" 


const CardThree = () => {
  const [popup, setPopup] = useState(false);

  const routeChange=()=> {
    let path = `/thankyou`; 
      history.push(path);
  }



  const history = useHistory();
  const [poptag , setPoptag] = useState(false);
  const [loading, setLoading] = useState(false);
  const [validationEmail, setValidationEmail] = useState();
  const [email, setEmail] = useState("");

const closePop = (valuegiven) =>{
  setPoptag(valuegiven);
}

// const routeChange=()=> {
//   let path = `/thankyou`; 
//     history.push(path);
// }

  const handleEmail = async () => {
    if (validateEmail(email)) {
      setValidationEmail(null);
      try {
        setLoading(true);
        // console.log("nemail", email);

        const formData = new FormData();
        formData.append("Nemail", email);
        const result = await emailApi(formData);
        console.log("result", result);
        if (result.data.status) {
  //  setPoptag(true);
  routeChange();
          // setValidationEmail(
          //   "We will buzz you when the NFT Drop is ready to launch. Thank you for being a part of BeyondLife.club #beyondLife.club #nft"
          // );
        } else {
          setPopup(true);

          // setPoptag(true);
          // routeChange();
          // setValidationEmail(
          //   "We got it again!, We are excited to have you as part of our NFT club. Details have been noted already. So, worry not! We will return to you once we are all set with the NFT drops. See you soon!"
          // );
        }
        setLoading(false);
        setEmail("");
      } catch (error) {
        setLoading(false);

        console.log(
          "🚀 ~ file: index.js ~ line 46 ~ handleEmail ~ error",
          error
        );
      }
    } else {
      // setPoptag(true);
      // routeChange();
      setValidationEmail("Please provide a valid email");
    }
  };

  function datasent() {
    setPopup(false);
  }



  return (
    <>
      <div className="slideWrapper" id="sw_ab5">
        <div className="slide contentBlock" id="ab_5">
          <div className="textBlock">
            <h1>Stay Updated</h1>
            <p>Subscribe to our newsletter for the latest updates.</p>
            {poptag ? (<><PopUp dataSent = {closePop}/> <Form
              id="nft_form"
              onSubmit={(e) => {
                e.preventDefault();
                handleEmail();
                return false;
              }}
            >
              <Form.Group className="formGroup mb-3" controlId="formBasicEmail">
                <Form.Control
                  className="nft_form_email"
                  type="email"
                  disabled={loading}
                  placeholder="name@example.com"
                  name="Nemail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <div
                  className="nft_form"
                  disabled={loading}
                  type="button"
                  onClick={handleEmail}
                >
                  {loading ? (
                    <BiLoaderAlt className="fa fa-spin arrow-contain2" />
                  ) : (<div className="submit-button"> <HiOutlineArrowRight className="arrow-contain" /></div>
                   
                  )}
                </div>
              </Form.Group>
              <p className="nft_email_error">{validationEmail}</p>
            </Form>

            <div className="optionBlocksWrapper">
              <div className="optionBlocks">
                <img
                  src="../../media/register_for_drop.png"
                  alt="Sign-in/Sign-up on the NFT Marketplace"
                />
                <h3>Sign-in/Sign-up on the Marketplace</h3>
                <p>Sign-up/Sign-in with your BeyondLife.club ID</p>
              </div>
              <div className="optionBlocks">
                <img
                  src="../../media/bid_on_auction.png"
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
                  src="../../media/own_the_nft.png"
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
                  src="../../media/trade_the_nft.png"
                  alt="Trade Your NFT In Marketplace"
                />
                <h3>Trade them again or buy more!</h3>
                <p>
                  You can choose to trade your newly bought NFTs or buy more
                  NFTs from the marketplace!
                </p>
              </div>
            </div></>) :(<><Form
              id="nft_form"
              onSubmit={(e) => {
                e.preventDefault();
                handleEmail();
                return false;
              }}
            >
              <Form.Group className="formGroup mb-3" controlId="formBasicEmail">
                <Form.Control
                  className="nft_form_email"
                  type="email"
                  disabled={loading}
                  placeholder="name@example.com"
                  name="Nemail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <div
                  className="nft_form"
                  disabled={loading}
                  type="button"
                  onClick={handleEmail}
                >
                  {loading ? (
                    <BiLoaderAlt className="fa fa-spin arrow-contain2" />
                  ) : (<div className="submit-button"> <HiOutlineArrowRight className="arrow-contain" /></div>
                   
                  )}
                </div>
              </Form.Group>
              <p className="nft_email_error">
              {popup && <PopUp datasent={datasent} />}{validationEmail}</p>
            </Form>

            <div className="optionBlocksWrapper">
              <div className="optionBlocks">
                <img
                  src="../../media/register_for_drop.png"
                  alt="Sign-in/Sign-up on the NFT Marketplace"
                />
                <h3>Sign-in/Sign-up on the Marketplace</h3>
                <p>Sign-up/Sign-in with your BeyondLife.club ID</p>
              </div>
              <div className="optionBlocks">
                <img
                  src="../../media/bid_on_auction.png"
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
                  src="../../media/own_the_nft.png"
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
                  src="../../media/trade_the_nft.png"
                  alt="Trade Your NFT In Marketplace"
                />
                <h3>Trade them again or buy more!</h3>
                <p>
                  You can choose to trade your newly bought NFTs or buy more
                  NFTs from the marketplace!
                </p>
              </div>
            </div></>) }
            

            
          </div>
        </div>
      </div>
    </>
  );
};

export default CardThree;
