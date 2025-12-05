import React, { useEffect, useState } from "react";
import { useHistory } from "react-router";
import { useSelector, useDispatch } from "react-redux";

import { market_live_thunk } from "../../redux/thunk/user_thunk";

// import "../../styles/style.scss";

import "./style.scss";
import { emailApi } from "../../api/axios-newsletter";
import { validateEmail } from "../../utils/common";
import InputText from "../input-text";
import { BiLoaderAlt } from "react-icons/bi";
import { Button, Form } from "react-bootstrap";
import { HiOutlineArrowRight } from "react-icons/hi";

import PopUp from "../thankyou-popup/index.js" 

const Footer = ({ hideOptions = false }) => {

  // popup content
  const [popup, setPopup] = useState(false);


  // const history = useHistory();
  // const dispatch = useDispatch();
  const routeChange=()=> {
    let path = `/thankyou`; 
      history.push(path);
  }

  // popup content ends here










  const [loading, setLoading] = useState(false);
  const [validationEmail, setValidationEmail] = useState();
  const [email, setEmail] = useState("");

  const market_start_date = "Jan 26, 2022 03:30:00";

  const [market_time, set_market_time] = useState();

  const history = useHistory();
  const dispatch = useDispatch();
  const state = useSelector((state) => state);
  const { user } = state;
  const slug = user?.data?.user?.slug;

  const timeFunction = (check = false) => {
    var offset = new Date().getTimezoneOffset();

    var market_start_date_utc = new Date(market_start_date);
    market_start_date_utc.setMinutes(
      market_start_date_utc.getMinutes() - offset
    );

    var s_time = new Date();

    if (check) s_time.setSeconds(s_time.getSeconds() + 2);

    if (new Date(market_start_date_utc) < s_time) {
      dispatch(market_live_thunk());
    } else {
      set_market_time(market_start_date_utc);
    }
  };

  useEffect(() => {
    timeFunction(false);
  }, []);

  const handleCheck = () => {
    timeFunction(true);
  };

  useEffect(() => {}, []);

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
          routeChange();

          // setValidationEmail(
          //   "We will buzz you when the NFT Drop is ready to launch. Thank you for being a part of BeyondLife.club #beyondLife.club #nft"
          // );
        } else {
          setPopup(true);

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
      setValidationEmail("Please provide a valid email");
    }
  };

  function datasent() {
    setPopup(false);
  }


  return (
    <>
      <div id="footer">
        <div id="fmenu1">
          <div className="submenu">
            <div>
              <a href="/">
                <h1>BeyondLife.club</h1>
              </a>
              <p>A world without an end</p>
            </div>
            <div className="support_mail">
              <p>Need a Help?</p>
              <p>
                {" "}
                <a href="mailto:support@beyondlife.club">
                  support@beyondlife.club
                </a>
              </p>
            </div>
            <div id="socialMedia">
              <ul>
                <li id="discord">
                  <a
                    target="_blank"
                    href="https://discord.com/invite/beyondlifeclub"
                  >
                    Discord
                  </a>
                </li>
                <li id="telegram">
                  <a target="_blank" href="https://t.me/Beyondlifeclub">
                    Telegram
                  </a>
                </li>
                <li id="twitter">
                  <a target="_blank" href="https://twitter.com/beyondlifeclub">
                    Twitter
                  </a>
                </li>
                <li id="facebook">
                  <a
                    target="_blank"
                    href="https://www.facebook.com/BeyondLifeClub-109895114746109"
                  >
                    Facebook
                  </a>
                </li>
                <li id="instagram">
                  <a
                    target="_blank"
                    href="https://www.instagram.com/beyondlife.clubofficial"
                  >
                    Instagram
                  </a>
                </li>
                <li id="youtube">
                  <a
                    target="_blank"
                    href="https://www.youtube.com/channel/UCgfA98XT-yUi8YSIjT8omUA"
                  >
                    Youtube
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="submenu">
            <ul>
              <li>
                <a href="/about">
                  About: The world beyond end
                </a>
              </li>
              <li>
                <a href="/philosophy">
                  Philosophy of BeyondLife.club
                </a>
              </li>
              <li>
                <a href="/nft">What is an NFT? </a>
              </li>
              <li>
                <a href="/faq">FAQ</a>
              </li>
              <li>
                <a href="https://beyondlife-club.medium.com" target="_blank">
                  Blog
                </a>
              </li>
            </ul>
          </div>
          <div className="submenu">
            <Form
              id="nft_form"
              onSubmit={(e) => {
                e.preventDefault();
                handleEmail();
                return false;
              }}
            >
              <Form.Group className="formGroup mb-3" controlId="formBasicEmail">
                <div className="update-title">Get the latest NFT updates</div>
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
                  ) : (<div className="submit-button"><HiOutlineArrowRight className="arrow-contain" /></div>
                    
                  )}
                </div>
              </Form.Group>
              <p className="nft_email_error">
              {popup && <PopUp datasent={datasent} />}{validationEmail}</p>
            </Form>
          </div>
        </div>
        <div id="fmenu2">
          <div className="submenu">
            <div>
              © All rights reserved. Guardian Blockchain Labs Pte. Ltd.
              Singapore &amp; BeyondLife LLC.
              <span>
                <a href="/terms">
                  {" "}
                  Terms &amp; Conditions
                </a>
              </span>{" "}
              |{" "}
              <span>
                <a href="/privacy-policy">
                  {" "}
                  Privacy Policy
                </a>
              </span>
            </div>
          </div>
          <div className="submenu">
            <a target="_blank" href="https://www.guardianlink.io">
              <p>LEGITIMACY FRAMEWORK</p>
              <img src="../../../media/guardian_wite.svg" alt="alt" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
