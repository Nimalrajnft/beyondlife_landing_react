import React, { Fragment } from "react";
import "./style.scss";
const AboutFour = () => {
  return (
    <>
      <Fragment>
        <div className="slideWrapper " id="sw_about4">
          <div className="slide contentBlock " id="about_4">
            <div className="imgBlock">
              <img
                data-aos="scaleUp_about42"
                data-aos-duration="3000"
                data-aos-delay="0"
                data-aos-easing="ease-out"
                data-aos-once="true"
                src="../../media/about_4.png"
                alt="alt"
              />
            </div>
            <div
              className="textBlockw"
              data-aos="fadeUp_about42"
              data-aos-duration="2000"
              data-aos-delay="3000"
              data-aos-easing="ease-out"
              data-aos-once="true"
            >
              <h1>Spyder Technology Stay Secured. Realtime.</h1>
              <p>
                We are powered by GuardainLink.io, one of the most innovative
                and scalable technology platforms.
              </p>
              <p>
                This allows your NFT to be monitored across the web for
                duplicates, rip-offs, and copycats that can damage your brand
                and impact your auction.
              </p>
              <a
                className="learnMore"
                target="_blank"
                href="https://www.guardianlink.io"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </Fragment>
    </>
  );
};

export default AboutFour;
