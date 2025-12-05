import React, { Fragment } from "react";
import "./style.scss";
const AboutThree = () => {
  return (
    <>
      <Fragment>
        <div className="slideWrapper " id="sw_about3">
          <div className="slide contentBlock" id="about_3">
            <div className="textBlock">
              <div
                className="contenttext"
                data-aos="fade-up"
                data-aos-offset="200"
                data-aos-delay="300"
                data-aos-duration="1000"
                data-aos-easing="ease-in-out"
                data-aos-once="true"
              >
                We have started the journey with a single vision. To bring you
                the most curated and rare art and media.
              </div>

              <img
                src="../../media/ownership.png"
                alt='"ownership" is democratized.'
              />

              <div
                className="contenttext2"
                data-aos="fade-up"
                data-aos-offset="200"
                data-aos-delay="300"
                data-aos-duration="1000"
                data-aos-easing="ease-in-out"
                data-aos-once="true"
              >
                In most cases, the legitimacy of the works and ideas is
                guaranteed, which will make every piece unique.
              </div>
            </div>
            <div className="textBlock2">
              <img
                src="../../media/ownership.png"
                alt='"ownership" is democratized.'
              />
              <div
                className="contenttext"
                data-aos="fade-up"
                data-aos-offset="200"
                data-aos-delay="300"
                data-aos-duration="2000"
                data-aos-easing="ease-in-out"
                data-aos-once="true"
              >
                We have started the journey with a single vision. To bring you
                the most curated and rare art and media.
              </div>
              <div
                className="contenttext2"
                data-aos="fade-up"
                data-aos-offset="200"
                data-aos-delay="600"
                data-aos-duration="2000"
                data-aos-easing="ease-in-out"
                data-aos-once="true"
              >
                In most cases, the legitimacy of the works and ideas is
                guaranteed, which will make every piece unique.
              </div>
            </div>
          </div>
        </div>
      </Fragment>
    </>
  );
};

export default AboutThree;
