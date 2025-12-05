/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from "react";
import "./style.scss";

const CardTwo = () => {
  return <>
  <div className="slideWrapper" id="sw_ab3">    
    <div className="slide contentBlock" id="ab_3">
        <div className="textBlock" id="drops">
            {/* <!-- <h1>Active NFT Drops</h1> --> */}
            <h1>Featured NFT Collections</h1>
            <div className="cardsWrapper">
                <div className="cards red">
                    <div className="imgWrapper">
                        <video className="desk_vid" data-mask="70" data-src="../../media/mail/loot_animation.mp4" playsinline="" autoplay="" muted="" loop="">
                        {/* <source data-src="https://cdn.beyondlife.club/media/mail/loot_animation.mp4" type="video/mp4" src="https://cdn.beyondlife.club/media/mail/loot_animation.mp4"> */}
                    </video>
                    </div>
                    <div className="text">
                        <h5>Chakra Artpunks Loot Box</h5>
                        <p>A Collection of Generative Chakra The Invincible Artpunks.</p>
                        <a  className="qr_string" href="https://chakra.beyondlife.club/<?php echo $query_string;?>#stillloot">Explore</a>
                    </div>
                </div>
                <div className="cards blue">
                    <div className="imgWrapper">
                        <img src="https://cdn.beyondlife.club/media/mail/art_punks.jpg" alt="Chakra’s NFT" title="Chakra’s NFT" />
                    </div>
                    <div className="text">
                        <h5>Chakra Artpunks</h5>
                        <p>A Collection of exclusive and rare Chakra Artpunks.</p>
                        <a  className="qr_string" href="https://chakra.beyondlife.club/<?php echo $query_string;?>#chakrapunks">Explore </a>
                    </div>
                </div>
                <div className="cards eight">
                    <div className="imgWrapper">
                        <img src="https://cdn.beyondlife.club/media/ani-c-book.jpg" alt="Chakra’s NFT" title="Chakra’s NFT" />
                    </div>
                    <div className="text">
                        <h5>Animated Comic Book Covers </h5>
                        <p>A collection of unique animated comic book covers bringing Chakra to life!</p>
                        <a  className="qr_string" href="https://chakra.beyondlife.club/<?php echo $query_string;?>#comicbook">Explore </a>
                    </div>
                </div>
                <div className="cards purple">
                    <div className="imgWrapper">
                        {/* <video className="desk_vid" data-mask="70" data-src="https://cdn.beyondlife.club/media/mail/juke_box.mp4" playsinline="" autoplay="" muted="" loop=""> */}
                        {/* <source data-src="https://cdn.beyondlife.club/media/mail/juke_box.mp4" type="video/mp4" src="https://cdn.beyondlife.club/media/mail/juke_box.mp4"> */}
                    </div>
                    <div className="text">
                        <h5>The Jumbo Juke Box</h5>
                        <p>A Formidable Collection of Comic NFTs</p>
                         <a  className="qr_string" href="https://chakra.beyondlife.club/<?php echo $query_string;?>#comicstill">Explore </a>
                    </div>
                </div>
            </div>
            <div className="cardsWrapper second_rw">
                <div className="cards orange">
                    <div className="imgWrapper">
                        <img src="https://cdn.beyondlife.club/media/s-chakra.jpg" title="Chakra's NFT" alt="Chakra's NFT"/>
                    </div>
                    <div className="text">
                        <h5>Seven Chakra’s Powers</h5>
                        <p>An NFT Collection Featuring Chakra's Powers</p>
                        <a  className="qr_string" href="https://chakra.beyondlife.club/<?php echo $query_string;?>#chakrapower">Explore </a>
                    </div>
                </div>
                <div className="cards seven">
                    <div className="imgWrapper">
                        <img src="media/stanlee_birthday.png" title="Chakra's NFT" alt="Chakra's NFT"/>
                    </div>
                    <div className="text">
                        <h5>Stan Lee B'day NFTs</h5>
                        <p>Honoring the Legendary Creator on his 99th Birthday! </p>
                        <a  className="qr_string" href="https://chakra.beyondlife.club/<?php echo $query_string;?>#stanleebday">Explore </a>
                    </div>
                </div>
            </div>
        </div>
        <div className="textBlock" id="firstStep">
            <h1>Own a piece of Legend's Legacy!</h1>
            {/* <!-- <p>"Chakra The Invincible" is the first NFT launch based on one of Stan Lee’s superheroes. It is the first-ever Hollywood-meets-Bollywood superhero co-created by Stan Lee!  </p> --> */}
            <p>"Chakra The Invincible" NFT  collection. It is the first-ever Hollywood-meets-Bollywood superhero co-created by Stan Lee!  </p>
        </div>
    </div>
</div>
  </>;
};

export default CardTwo;
