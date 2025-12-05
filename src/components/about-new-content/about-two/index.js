import React ,{Fragment}from "react";
import "./style.scss";
import ReactPlayer from "react-player";

const AboutTwo = () => {
  return (
    <>
    <Fragment>
      <div className="slideWrapper" id="sw_about2">
        <div className="slide contentBlock" id="about_2">
          <div className="vidBlock imgBlock">
            <ReactPlayer
              className="desk_vid"
              url="../../media/video/about_2.mp4"
              width="100%"
              height="100%"
              playing
              loop
              muted
            >
              
            </ReactPlayer>
          </div>
          <div className="textBlock">
            <p data-aos="fade-up"
                data-aos-offset="200"
                data-aos-delay="300"
                data-aos-duration="2000"
                data-aos-easing="ease-in-out"
                data-aos-once="true">
              We have teamed up with some of India’s top Artists, Athletes,
              Music Bands, A-Listed Brands to invoke an NFT Revolution.
            </p>
          </div>
        </div>
      </div>
      </Fragment>
    </>
  );
};

export default AboutTwo;
