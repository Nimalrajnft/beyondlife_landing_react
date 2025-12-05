import React, { useState } from "react";
import CardFour from "../cards/card-four/index.js";
import CardOne from "../cards/card-one";
import CardSix from "../cards/card-six/index.js";
import CardThree from "../cards/card-three/index.js";
import CardTwo from "../cards/card-two/index.js";
import CardSeven from "../cards/card-seven/index.js";
import CardEight from "../cards/card-eight/index.js";
import CardNine from "../cards/card-nine/index.js";
import CardTen from "../cards/card-ten/index.js";
import CardBanner from "../cards/card-banner/index2.js";
import CardEleven from "../cards/card-eleven/index.js";
// import CardTwelve from "../../cards/card-twelve/index.js";

const HomePg = () => {
  const [list, setList] = useState([]);
  return (
    <>
      <React.Fragment>
        <CardOne />
        <CardBanner list={list} />
        {/* <CardTwo /> */}
        <CardFour />
        <CardThree />
        <CardSix />
        <CardSeven />
        <CardEight />
        <CardNine />
        <CardTen />
        <CardEleven />
        {/* <CardTwelve/> */}
      </React.Fragment>
    </>
  );
};

export default HomePg;
