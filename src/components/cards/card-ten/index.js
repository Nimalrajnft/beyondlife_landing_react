/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from "react";
import {  useDispatch } from "react-redux";

import "./newstyle.scss";
import { emailApi } from "../../../api/axios-newsletter";
import { useHistory, useRouteMatch } from "react-router";
import { validateEmail } from "../../../utils/common";
import InputText from "../../input-text";
import { BiLoaderAlt } from "react-icons/bi";
import { Button, Form } from "react-bootstrap";
import { useSelector } from "react-redux";
import { HiOutlineArrowRight } from "react-icons/hi";
import Select from "react-select";
import "bootstrap/dist/css/bootstrap.min.css";

import PopUp from "../../thankyou-popup/index.js" 


export const useScrollHandler = () => {
  const [scroll, setScroll] = useState(1);

  useEffect(() => {
    const onScroll = () => {
      const scrollCheck = window.scrollY > 6100;
      setScroll(scrollCheck);
    };

    document.addEventListener("scroll", onScroll);
    return () => {
      document.removeEventListener("scroll", onScroll);
    };
  }, [scroll, setScroll]);

  return scroll;
};
const CardTen = () => {

  const [popup, setPopup] = useState(false);


  const history = useHistory();
  const dispatch = useDispatch();
  const routeChange=()=> {
    let path = `/thankyou`; 
      history.push(path);
  }








  const scroll = useScrollHandler();

  const options = [
    {
      value: "collections_of_your_favorite_movie_star",
      label: "Collections of your favorite movie star",
    },
    {
      value: "exclusive_art_pieces_by_renowned_artists",
      label: "Exclusive art pieces by renowned artists",
    },
    {
      value: "music_created_by_master_composers",
      label: "Music created by master composers",
    },
    { value: "iconic_sporting_moments", label: "Iconic sporting moments" },
    { value: "NFTs Like Punks & Apes", label: " NFTs like punks & apes" },
  ];

  const customStyles = {
    option: (provided, state) => ({
      ...provided,
      borderBottom: "1px solid grey",
      // padding:"1rem",
      color: state.isSelected ? "black" : "black",
      backgroundColor: state.isSelected ? "white" : "white",
      padding: 25,
      fontSize: "0.6rem",
      lineHeight:"1.3",
      zIndex: "9999999",
      "@media only screen and (min-width: 769px) and (max-width: 994px)": {
        ...provided["@media only screen and (min-width: 769px) and (max-width: 994px)"],
        padding: 10,
    },
    "@media only screen and (max-width: 480px) ": {
      ...provided["@media only screen and (max-width: 480px)"],
      padding: 15,
  },
    }),
     valueContainer: (provided, state) => ({
      ...provided,
      textOverflow: "ellipsis",
      maxWidth: "90%",
      whiteSpace: "nowrap",
      overflow: "hidden",
      display: "initial"
    }),
    control: () => ({
      // none of react-select's styles are passed to <Control />

      alignItems: "center",
      backgroundColor: "white",
      border: "1px solid #9aa2ab",
      borderRadius: "0.6rem",
      borderStyle: "solid",
      borderWidth: "1px",
      cursor: "default",
      display: "flex",
      flexWrap: "nowrap",
      height: "2.5rem",
      justifyContent: "space-between",
      minHeight: "2.375rem",
      outline: " 0 !important",
      position: "relative",
      transition: "all 100ms",
      boxSizing: "border-box",
      marginBottom:"0.5rem",
      zIndex:"9999999",
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    // valueContainer: () => ({
    //   height: "0.2rem",
    //   padding:"0.5rem",
    // }),
    menuList:()=>({
      height:"1rem",
    }),
    container: () => ({
      position: "relative",
      boxSizing: "border-box",
      // border: "1px solid #9aa2ab",
      marginBottom: "1rem",
      outline: "none",
      backgroundColor: "rgba(255, 255, 255, 0.9)",
      borderRadius: "0.6em",
      width: "100% !important",
      boxShadow: "none",
      zIndex:"9999999",
    }),
    singleValue: (provided, state) => {
      const opacity = state.isDisabled ? 0 : 1;
      const transition = "opacity 300ms";
      return { ...provided, opacity, transition };
    },
  };

  const [loading, setLoading] = useState(false);
  const [validationEmail, setValidationEmail] = useState();
  const [email, setEmail] = useState("");
  const [textaera, setTextaera] = useState("");

  const [selected, setSelectedOption] = useState(
  "Select NFT type"
   );

// console.log("this is selected ",selected)

  const handleEmail = async () => {
    if (validateEmail(email)) {
      setValidationEmail(null);
      try {
        setLoading(true);
        // console.log("nemail", email);

        const formData = new FormData();
        formData.append("Nemail", email);
        formData.append("selected", selected);
        formData.append("Message",textaera);
        const result = await emailApi(formData);
        // console.log("result", result);
        if (result.data.status) {
          // <PopUp/>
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

  function handleSelectChange(event) {
    setSelectedOption(event.label);
  }

  function datasent() {
    setPopup(false);
  }


  return (
    <>
      <div className="main-container">
        {/* <div className={`slideWrapper ${scroll ? "scaleIn" : ""}`} id="sw_ab9"> */}
        <div className={`slideWrapper ${scroll ? "scaleIn" : ""}`} id="sw_ab9">
          {/* <div className="image-file-mobile"/>
        <div className="image-file-web"/> */}
          <img className="hide_mobile2" src="media/bg_90_large.png" alt=" " />
          <img class="hide_web2" src="media/bg_9_large_mobile_v2.png" alt=" "/>

          <div className="slide contentBlock" id="ab_9">
            <div className="textBlock">
              <h1>Dear BeyondLife, I want my next NFT to be…</h1>
              <p>
                BeyondLife is committed to delight you, drop after drop! We
                would also like to know what you would like us to feature as a
                part of our next drop! The possibilities are endless. Don’t
                restrict yourself from wanting something big!
              </p>
            </div>
            <div className="textBlock">
              {/* <form id="enquiry_form" method="POST">
              <div className="formGroup">
                <p>Where should we contact you?</p>
                <input
                  className="enquiry_form_email"
                  name="Email"
                  type="email"
                  placeholder="name@example.com"
                />
                <p className="email_error"></p>
              </div>
              <div className="formGroup">
                <p>What NFT are you thinking of?</p>
                <select name="signedItems">
                  <option selected="selected" value="">
                    Select NFT type
                  </option>
                  <option value="Collections Of Your Favorite Movie Star">
                    Collections of your favorite movie star
                  </option>
                  <option value="Exclusive Art Pieces By Renowned Artists">
                    Exclusive art pieces by renowned artists
                  </option>
                  <option value="Music Created By Master Composers ">
                    Music created by master composers{" "}
                  </option>
                  <option value="Iconic Sporting Moments Featuring">
                    Iconic sporting moments{" "}
                  </option>
                  <option value="NFTs Like Punks & Apes">
                    NFTs like punks & apes
                  </option>
                  <option value="Something else">Something else</option>
                </select>
              </div>
              <div className="formGroup">
                <textarea
                  id="message"
                  name="Message"
                  placeholder="Tell us more about your NFT..."
                  rows="5"
                  cols="10"
                ></textarea>
              </div>
              <div className="formGroup">
                <input
                  type="submit"
                  className="submit_send"
                  data-form="enquiry_form"
                  value="Send Message"
                  name="submit"
                />
              </div>
            </form> */}

              <Form
                id="enquiry_form"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleEmail();
                  return false;
                }}
              >
                <Form.Group
                  className="formGroup mb-3"
                  controlId="formBasicEmail"
                >
                  <p>Where should we contact you?</p>

                  <Form.Control
                    className="nft_form_email"
                    type="email"
                    disabled={loading}
                    placeholder="name@example.com"
                    name="nemail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
<p className="nft_email_error">
                {popup && <PopUp datasent={datasent} />}
                  {validationEmail}</p>
                  <p className="title-content">What NFT are you thinking of?</p>

                  <Select
                    onChange={handleSelectChange}
                    className="mb-3"
                    styles={customStyles}
                    options={options}
                    isSearchable={false}
                    placeholder={selected}
                    value={selected}
                  />

                  {/* <Form.Select
                    aria-label="Default select example"
                    value={selected}
                    onChange={handleSelectChange}
                    placeholder={"select you nft"}
                    size="sm"
                    className="change-the-drop-style"
                  >
                    <option
                      className="selected-option-title"
                      value="Collections Of Your Favorite Movie Star"
                    >
                      Collections of your favorite movie star
                    </option>
                    <option value="Exclusive Art Pieces By Renowned Artists">
                      Exclusive art pieces by renowned artists
                    </option>
                    <option value="Music Created By Master Composers ">
                      Music created by master composers{" "}
                    </option>
                    <option value="Iconic Sporting Moments Featuring">
                      Iconic sporting moments{" "}
                    </option>
                    <option value="NFTs Like Punks & Apes">
                      NFTs like punks & apes
                    </option>
                  </Form.Select> */}

                  {/* <select value={selected} onChange={handleSelectChange} className="selected-tag" placeholder="Select NFT type">
                  <option className="selected-options-tag" value="Collections Of Your Favorite Movie Star">
                    Collections of your favorite movie star
                  </option>
                  <option value="Exclusive Art Pieces By Renowned Artists">
                    Exclusive art pieces by renowned artists
                  </option>
                  <option value="Music Created By Master Composers ">
                    Music created by master composers{" "}
                  </option>
                  <option value="Iconic Sporting Moments Featuring">
                    Iconic sporting moments{" "}
                  </option>
                  <option value="NFTs Like Punks & Apes">
                    NFTs like punks & apes
                  </option>
                </select> */}

                  {/* <div className="formGroup"> */}

                  <textarea
                    id="message"
                    name="Message"
                    className="message-item"
                    placeholder="Tell us more about your NFT..."
                    rows="5"
                    cols="10"
                    value={textaera}
                    onChange={(e) => setTextaera(e.target.value)}
                  ></textarea>
                  {/* </div> */}
                  {/* <div
                className="nft_form"
                disabled={loading}
                type="button"
                value="Send Message"
                onClick={handleEmail}
                placeholder="submit"
                >
                  <div className="internal-placeholder"> send message</div>
                  {/* <div className="internal-placeholder2"> new</div> */}
                  {/* {loading ? ( */}
                  {/* <BiLoaderAlt className="fa fa-spin" /> */}
                  {/* ) : ( */}
                  {/* <div className="internal-arrow"/> */}
                  {/* )} */}
                  {/* </div>  */}

                  {/* 
                <Button
                  className="nft_form"
                  disabled={loading}
                  type="button"
                  value="Send Message"
                  onClick={handleEmail}
                  placeholder="submit"
                >
                  {loading ? (
                    <BiLoaderAlt className="fa fa-spin" />
                  ) : (
                    <HiOutlineArrowRight/>
                  )}
                </Button> */}
                  <div
                    className="submit_but"
                    disabled={loading}
                    type="button"
                    value="Send Message"
                    onClick={handleEmail}
                  >
                    <div className="submit-title">Send Message</div>
                    <div className="submit-loader">
                      {loading ? (
                        <BiLoaderAlt className="fa fa-spin" />
                      ) : (
                        <HiOutlineArrowRight className="arrow-content" />
                      )}
                    </div>
                  </div>
                </Form.Group>

                {/* <p className="nft_email_error">
                {popup && <PopUp datasent={datasent} />}
                  {validationEmail}</p> */}
              </Form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardTen;
