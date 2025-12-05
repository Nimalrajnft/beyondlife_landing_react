import React, { useEffect, useState } from "react";
import { Navbar, Nav, Dropdown, Container } from "react-bootstrap";
import { BiHelpCircle } from "react-icons/bi";

import { useHistory } from "react-router";
import { useSelector, useDispatch } from "react-redux";

import userImg from "../../images/user_1.png";
import { FaDiscord } from "react-icons/fa";

import { market_live_thunk } from "../../redux/thunk/user_thunk";
import {
  currencyFormat,
  openWindow,
  openWindowBlank,
} from "./../../utils/common";
import NFTCounter from "../nft-counter";

import { CgMenuRight } from "react-icons/cg";
import { VscChromeClose } from "react-icons/vsc";

import "./style.scss";

const Header = ({ hideOptions = false }) => {
  const market_start_date = "Jan 26, 2022 03:30:00";

  const [alertbox, setAlertBox] = useState(true);

  const [market_time, set_market_time] = useState();

  const history = useHistory();
  const dispatch = useDispatch();
  const state = useSelector((state) => state);

  const { user } = state;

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

  const DropToggle = React.forwardRef(({ onClick }, ref) => {
    return (
      <Nav.Link
        className="d_arrow"
        role={"button"}
        id="drop_outer"
        ref={ref}
        onClick={(e) => {
          e.preventDefault();
          onClick(e);
        }}
      >
        <span className="beta-container">
          {/* <span className="beta-tag">Beta</span> */}
          Drops
        </span>
      </Nav.Link>
    );
  });

  const walletredirect = () => {
    return user.login
      ? window.open(process.env.REACT_APP_FUND_WALLET, "_blank")
      : window.open(process.env.REACT_APP_SIGN_UP, "_self");
  };

  return (
    <>
      <div style={{ display: "none" }}>
        {market_time && (
          <NFTCounter time={market_time} handleEndEvent={handleCheck} />
        )}
      </div>
      {alertbox && (
        <div className="top_bar">
          <div className="alert_box">
            <div className="alert_info" onClick={walletredirect}>
              <p>
                <a id="top_link">
                  The BeyondLife.club marketplace is live now! Fund your wallet
                  and buy your favorite NFTs!
                </a>
              </p>
            </div>
            <div className="alert_close">
              <span id="al_close" onClick={() => setAlertBox(!alertbox)}>
                x
              </span>
            </div>
          </div>
        </div>
      )}

      <Navbar bg="dark" expand="md" variant="dark">
        <Container fluid>
          <Navbar.Brand role="button" className="head-title">
            <div
              className="sub-head-logo"
              onClick={() =>
                window.open(process.env.REACT_APP_WEBSITE_URL, "_self")
              }
            >
              BeyondLife.club
            </div>
            {/* <div  classname="powered">this is a test</div> */}
            <div
              className="sub-head-title header-powereby"
              role="button"
              onClick={() =>
                openWindowBlank(process.env.REACT_APP_GUARDIAN_URL)
              }
            >
              <span>Powered</span>
              <img
                width="30"
                src="https://cdn.fullyfaltoonft.com/media/thunder.png"
                alt=""
              />{" "}
              by GuardianLink
            </div>
          </Navbar.Brand>
          {!hideOptions && (
            <>
              <Nav className="d-flex me-0 ms-auto">
                {user.login ? (
                  <>
                    <Nav.Link
                      role="button"
                      onClick={() =>
                        openWindow(process.env.REACT_APP_PROFILE, "_blank")
                      }
                      // href={`https://accounts.beyondlife.club/signin`}
                      // target="_self"
                      className="sign-button"
                    >
                      Profile
                    </Nav.Link>
                    {/* <Nav.Link
                      role="button"
                      onClick={() =>
                        openWindow(
                          process.env.REACT_APP_CREATOR_APPLICATION,
                          "_self"
                        )
                      }
                      className="hidemobile"
                    >
                      <span className="beta-container">
                        Creator
                      </span>
                    </Nav.Link> */}
                    <Nav.Link className="css-5cmxo2 " id="drop_outer">
                      <div
                        className="sub-head-title"
                        role="button"
                        onClick={() =>
                          openWindow(
                            process.env.REACT_APP_MARKETPLACE_URL,
                            "_blank"
                          )
                        }
                      >
                        <span className="beta-container">
                          {/* <span className="beta-tag">Beta</span> */}
                          Marketplace
                        </span>
                      </div>
                    </Nav.Link>
                    <Dropdown autoClose={["inside", "outside"]}>
                      <Dropdown.Toggle
                        align="start"
                        drop="start"
                        as={DropToggle}
                      ></Dropdown.Toggle>

                      <Dropdown.Menu align="end">
                        <Dropdown.Item
                          as="button"
                          onClick={() =>
                            window.open(
                              `${process.env.REACT_APP_CHAKRA_URL}`,
                              "_blank"
                            )
                          }
                        >
                          Chakra The Invincible NFTs
                        </Dropdown.Item>
                        <Dropdown.Item
                          as="button"
                          onClick={() =>
                            window.open(
                              `${process.env.REACT_APP_AMITABH_URL}`,
                              "_blank"
                            )
                          }
                        >
                          Amitabh NFTs
                        </Dropdown.Item>
                        <Dropdown.Item
                          as="button"
                          onClick={() =>
                            window.open(
                              `${process.env.REACT_APP_HINDUSTAN_TIMES_NFT}`,
                              "_blank"
                            )
                          }
                        >
                          Hindustan Times Nfts
                        </Dropdown.Item>
                        <Dropdown.Item
                          as="button"
                          onClick={() =>
                            window.open(
                              `${process.env.REACT_APP_FULLY_FALTOO}`,
                              "_blank"
                            )
                          }
                        >
                          Fully Faltoo Nfts
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>

                    {/* <Nav.Link href="#home" className="help_ic">
                      <BiHelpCircle
                        size={25}
                        role="button"
                        onClick={() =>
                          openWindowBlank(process.env.REACT_APP_HELP_URL)
                        }
                      />
                    </Nav.Link> */}
                  </>
                ) : (
                  <>
                    <Nav.Link
                      role="button"
                      onClick={() =>
                        openWindow(
                          process.env.REACT_APP_SIGN_IN +
                            "?redirect=" +
                            process.env.REACT_APP_WEBSITE_URL,
                          "_blank"
                        )
                      }
                      // href={`https://accounts.beyondlife.club/signin`}
                      // target="_self"
                      className="sign-button d-none"
                    >
                      Sign In
                    </Nav.Link>
                    <Nav.Link
                      role="button"
                      onClick={() =>
                        openWindow(process.env.REACT_APP_SIGN_UP, "_self")
                      }
                      // href={`https://accounts.beyondlife.club/signup`}
                      // target="_self"
                      className="sign-button d-none"
                    >
                      Sign Up
                    </Nav.Link>
                    <Nav.Link
                      role="button"
                      onClick={() =>
                        openWindow(
                          process.env.REACT_APP_CREATOR_APPLICATION,
                          "_self"
                        )
                      }
                      // href={`https://marketplace.beyondlife.club/creator-application`}
                      // target="_self"
                      className="hidemobile d-none"
                    >
                      <span className="beta-container">
                        {/* <span className="beta-tag">Beta</span> */}
                        Creator
                      </span>
                    </Nav.Link>
                    <Nav.Link
                      role="button"
                      onClick={() =>
                        openWindow(
                          process.env.REACT_APP_MARKETPLACE_URL,
                          "_self"
                        )
                      }
                      // href={`https://marketplace.beyondlife.club/`}
                      // target="_self"
                      className="hidemobile"
                    >
                      <span className="beta-container">
                        {/* <span className="beta-tag">Beta</span> */}
                        Marketplace
                      </span>
                    </Nav.Link>
                    <Nav.Link className="hidemobile">
                      <Dropdown autoClose={["inside", "outside"]}>
                        <Dropdown.Toggle
                          align="start"
                          drop="start"
                          as={DropToggle}
                        ></Dropdown.Toggle>

                        <Dropdown.Menu align="end">
                          <Dropdown.Item
                            as="button"
                            onClick={() =>
                              window.open(
                                `${process.env.REACT_APP_CHAKRA_URL}`,
                                "_blank"
                              )
                            }
                          >
                            Chakra The Invincible NFTs
                          </Dropdown.Item>
                          <Dropdown.Item
                            as="button"
                            onClick={() =>
                              window.open(
                                `${process.env.REACT_APP_AMITABH_URL}`,
                                "_blank"
                              )
                            }
                          >
                            Amitabh NFTs
                          </Dropdown.Item>

                        </Dropdown.Menu>
                      </Dropdown>
                    </Nav.Link>
                  </>
                )}
                <Nav.Link
                  className="discord_ic"
                  href={`https://discord.com/invite/87s8ReJ5FA`}
                  target="_blank"
                >
                  <FaDiscord size={25} />
                </Nav.Link>
              </Nav>
              <Dropdown
                autoClose={["inside", "outside"]}
                onToggle={(e) => {
                  // if (e) {
                  //   readNotification();
                  //   setNotiRead(false);
                  // }
                }}
              >
                <Dropdown.Toggle
                  align="start"
                  drop="start"
                  as={HeaderMobileMenuIcon}
                ></Dropdown.Toggle>

                <Dropdown.Menu align="end" className="side-menu">
                  <Dropdown.Item
                    drop="start"
                    as={HeaderMobileMenuCloseIcon}
                  ></Dropdown.Item>
                  {/* <Dropdown.Item href="/">Drops</Dropdown.Item> */}
                  <Dropdown autoClose={["inside", "outside"]} className="me-0">
                    <Dropdown.Toggle
                      align="start"
                      drop="start"
                      as={DropToggle}
                    ></Dropdown.Toggle>

                    <Dropdown.Menu align="end">
                      <Dropdown.Item
                        as="button"
                        onClick={() =>
                          window.open(
                            `${process.env.REACT_APP_CHAKRA_URL}`,
                            "_blank"
                          )
                        }
                      >
                        Chakra The Invincible NFTs
                      </Dropdown.Item>
                      <Dropdown.Item
                        as="button"
                        onClick={() =>
                          window.open(
                            `${process.env.REACT_APP_AMITABH_URL}`,
                            "_blank"
                          )
                        }
                      >
                        Amitabh NFTs
                      </Dropdown.Item>
                      <Dropdown.Item
                        as="button"
                        onClick={() =>
                          window.open(
                            `${process.env.REACT_APP_HINDUSTAN_TIMES_NFT}`,
                            "_blank"
                          )
                        }
                      >
                        Hindustan Times Nfts
                      </Dropdown.Item>
                      <Dropdown.Item
                        as="button"
                        onClick={() =>
                          window.open(
                            `${process.env.REACT_APP_FULLY_FALTOO}`,
                            "_blank"
                          )
                        }
                      >
                        Fully Faltoo Nfts
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>

                  <Dropdown.Item
                    href={process.env.REACT_APP_MARKETPLACE_URL}
                    target="_blank"
                  >
                    <span className="beta-container">
                      {/* <span className="beta-tag">Beta</span> */}
                      Marketplace
                    </span>
                  </Dropdown.Item>

                  <Dropdown.Item
                    as="button"
                    onClick={() =>
                      window.open(
                        `${process.env.REACT_APP_CREATOR_APPLICATION}`,
                        "_self"
                      )
                    }
                    // href={`https://marketplace.beyondlife.club/creator-application`}
                    // target="_self"
                  >
                    Creator
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </>
          )}
        </Container>
      </Navbar>
    </>
  );
};

const UserComponent = ({ user, onClick = () => {}, sref }) => (
  <div className="header-user-details" onClick={onClick} ref={sref}>
    <img
      className="user-image"
      src={user.avatar_url ? user.avatar_url : userImg}
      alt="user-icon"
    />
    <div className="user-name">
      {currencyFormat(user.balance, user.currency_name)}
    </div>
  </div>
);

const HeaderMobileMenuIcon = React.forwardRef(({ onClick }, ref) => {
  return (
    <div
      className="menu-icon"
      ref={ref}
      role="button"
      onClick={(e) => {
        e.preventDefault();
        onClick(e);
      }}
    >
      <CgMenuRight size={25} color={"white"} />
    </div>
  );
});

const HeaderMobileMenuCloseIcon = React.forwardRef(({ onClick }, ref) => {
  return (
    <div
      className="close-icon"
      ref={ref}
      role="button"
      onClick={(e) => {
        e.preventDefault();
        onClick(e);
      }}
    >
      <VscChromeClose size={25} color={"white"} />
    </div>
  );
});

export default Header;
