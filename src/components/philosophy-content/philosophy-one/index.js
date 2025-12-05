import React from 'react';
import ReactPlayer from "react-player";
import "./style.scss"
import "../../../styles/reset.css"





const Index = () => {
  return (
    <>
    <div className="slideWrapper" id="sw_philosophy1">
      <div className="slide contentBlock" id="philosophy_1">
        <div className="imgBg">
          <ReactPlayer
            className="desk_vid"
            url="../../media/video/phil_1.mp4"
            width="100%"
            height="100%"
            playing
            loop
            muted
          >
            
          </ReactPlayer>
        </div>
        <div className="textBlock">
          <h1>Clean. Positive. Rare.</h1>
          <p>Our philosophy is simple. Be Unique.</p>
        </div>
      </div>
    </div>
  </>
  )
}

export default Index
