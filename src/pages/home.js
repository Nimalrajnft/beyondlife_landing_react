import React from "react";
import HomePg from "../components/home";
import Wrapper from "../components/wrapper/index.js";
import "./styles.scss";
// import "../styles/animate.css";
// import "../styles/reset.css";

const Home = () => {
  return (
    <>
      <Wrapper>
        <HomePg />
      </Wrapper>
    </>
  );
};

export default Home;
