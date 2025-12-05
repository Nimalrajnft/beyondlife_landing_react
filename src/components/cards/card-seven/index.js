/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from "react";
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


const CardSeven = () => {
  const [popup, setPopup] = useState(false);


  const history = useHistory();
  const dispatch = useDispatch();

  const routeChange=()=> {
    let path = `/thankyou`; 
      history.push(path);
  }

  const [loading, setLoading] = useState(false);
  const [validationEmail, setValidationEmail] = useState();
  const [email, setEmail] = useState("");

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
      setValidationEmail("Please provide a valid email");
    }
  };


  function datasent() {
    setPopup(false);
  }


  return (
    <div>
      <div className="slideWrapper" id="sw_ab7">
        <div className="slide contentBlock" id="ab_7">
          <div className="textBlock">
            <h1>
              Are you the one going to make it big? <br />
              <span>Own an NFT.</span>
            </h1>
            <Form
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
                  {loading ? (<div ><BiLoaderAlt className="fa fa-spin arrow-contain2" /></div>
                    
                  ) : (<div className="submit-button"><HiOutlineArrowRight className="arrow-contain" /></div>
                    
                  )}
                </div>
              </Form.Group>
              <p className="nft_email_error">
              {popup && <PopUp datasent={datasent} />}{validationEmail}</p>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardSeven;
