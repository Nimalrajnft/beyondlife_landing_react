import React,{Fragment} from "react";
import FadeIn from 'react-fade-in';
// import "../../styles/reset.css";

import AboutOne from "../about-new-content/about-one/index.js";
import AboutTwo from "../about-new-content/about-two/index.js";
import AboutThree from "../about-new-content/about-three/index.js";
import AboutFour from "../about-new-content/about-four/index.js";

const About = () => {
  return (
    <>
    <FadeIn>    
        <AboutOne />
        <AboutTwo />
        <AboutThree />
        <AboutFour />      
    </FadeIn>
    </>
  );
};

export default About;
