import React, { Fragment } from "react";
import "./style.scss";

import ReactPlayer from "react-player";

const AboutOne = () => {
  return (
    <>
      <Fragment>
        <div className="slideWrapper" id="sw_about1">
          <div className="slide contentBlock" id="about_1">
            <div className="vidBlock imgBlock">
              <ReactPlayer
                className="desk_vid"
                url="../../media/video/about_1.mp4"
                width="100%"
                height="100%"
                playing
                loop
                muted
              ></ReactPlayer>
              <div className="vidSpacer"></div>
            </div>
            <div className="textBlock">
              <h1
                data-aos="fade-up"
                data-aos-offset="200"
                data-aos-delay="300"
                data-aos-duration="2000"
                data-aos-easing="ease-in-out"
                data-aos-once="true"
              >
                India’s First Curated Talent and Athlete NFT Exchange
              </h1>
              <p
              data-aos="fade-up"
                data-aos-offset="200"
                data-aos-delay="400"
                data-aos-duration="2000"
                data-aos-easing="ease-in-out"
                data-aos-once="true"
              >
                We live in the future. Our aspiration is to be the force in
                changing how Art, Media, and Talent are valued. We are using
                blockchain technology to liberate and unleash the power of
                creativity.
              </p>
            </div>
          </div>
        </div>
      </Fragment>
    </>
  );
};

export default AboutOne;
