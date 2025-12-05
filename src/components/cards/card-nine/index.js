import React from "react";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import "./style.scss";

const CardNine = () => {
  return (
    <>
      <div className="slideWrapper fadeUp" id="sw_ab8">
        <div className="slide contentBlock" id="ab_8">
          <div className="image-file">
            <img
              src="../../../media/bg_8.png"
              alt=" "
              className="sec-bg"
            />
          </div>
          <div className="textBlock">
            <h1>Reinventing the Royal Tradition</h1>
            <div id="ab_8_slider" className="owlWrap">
              <OwlCarousel
                className="owl-theme"
                loop
                margin={20}
                autoplay="true"
                autoplayTimeout="3000"
                autoplayHoverPause="false"
                dots="false"
                slideBy="1"
                items="1"
              >
                <div className="item">
                  <p>
                    In the ancient world of kings and kingdoms, the royal
                    maharajas were able to create unique works of art by
                    congregating artists from across their kingdom and would
                    become the true owners of the most exclusive pieces of
                    creative dexterity. This tradition lasted for thousands of
                    years and found its place in museums and the hands of
                    billionaires who are art collectors.
                  </p>
                </div>
                <div className="item">
                  <p>
                    Today, you as a millennial are the 'king in your own way."
                    When you own this NFT, you renew a royal legacy in the
                    modern world of digital wealth, and you let the world know
                    of your treasure on the Blockchain. You are the one who owns
                    that "art." Only you own it, and only you can choose to
                    auction it for the price you deserve.
                  </p>
                </div>
              </OwlCarousel>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardNine;
