import React, { Suspense, lazy, useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect,
} from "react-router-dom";
import { useSelector, connect, useDispatch } from "react-redux";
import { change_lang_action } from "./redux/actions/lang_action";
import { setLanguage } from "react-multi-lang";
import dayjs from "dayjs";
import { FaTimes } from "react-icons/fa";

import { getCookies } from "./utils/cookies";
import { getServerTimeApi } from "./api/methods";
import {
  user_load_by_token_thunk,
  user_logout_thunk,
} from "./redux/thunk/user_thunk";

import "./App.css";

const NotFound = lazy(() => import("./pages/not-found"));


const Homepg = lazy(() => import("./pages/home"));


const Faq = lazy(() => import("./pages/faq"));
const Terms = lazy(() => import("./pages/terms"));
const Thankyou = lazy(() => import("./components/thankyou"));
const PrivacyPolicy = lazy(() => import("./pages/privacy"));
const NewPhilosophy = lazy(()=>import("./pages/philosophy"));
const NewAbout = lazy(()=>import("./pages/about"));
const NewNft = lazy(()=>import("./pages/nft"));
const PopUp = lazy(()=>import ("./components/thankyou-popup"))

function App(props) {
  const dispatch = useDispatch();
  const [online, setOnline] = useState(true);
  const [diffTimer, setDiffTimer] = useState(false);
  const [diffTimerSeconds, setDiffTimerSeconds] = useState(0);
  const { lang, user } = useSelector((state) => state);

  useEffect(() => {
    props.change_lang(lang);
    setLanguage(lang);
  }, [props, lang]);

  const secondsToDhms = (info) => {
    let seconds = info > 0 ? info : -1 * info;

    seconds = Number(seconds);
    var d = Math.floor(seconds / (3600 * 24));
    var h = Math.floor((seconds % (3600 * 24)) / 3600);
    var m = Math.floor((seconds % 3600) / 60);
    var s = Math.floor(seconds % 60);

    var dDisplay = d > 0 ? d + (d === 1 ? " day, " : " days, ") : "";
    var hDisplay = h > 0 ? h + (h === 1 ? " hour, " : " hours, ") : "";
    var mDisplay = m > 0 ? m + (m === 1 ? " minute, " : " minutes, ") : "";
    var sDisplay = s > 0 ? s + (s === 1 ? " second" : " seconds") : "";

    var result =
      info > 0
        ? dDisplay + hDisplay + mDisplay + sDisplay
        : "-" + dDisplay + hDisplay + mDisplay + sDisplay;
    return result;
  };

  const checkSystemTimer = (input) => {
    const date1 = dayjs(input);
    console.log(
      "🚀 ~ file: App.js ~ line 45 ~ checkSystemTimer ~ date1",
      date1.format("DD MM YYYY HH:mm:ss")
    );

    const date2 = dayjs();
    console.log(
      "🚀 ~ file: App.js ~ line 48 ~ checkSystemTimer ~ date2",
      date2.format("DD MM YYYY HH:mm:ss")
    );

    let seconds = date2.diff(date1, "seconds");

    console.log("seconds: ", seconds);

    setDiffTimerSeconds(seconds);

    if (seconds >= 10 || seconds <= -10) {
      setDiffTimer(true);
    } else {
      setDiffTimer(false);
    }
  };

  const getServerTime = async () => {
    try {
      const result = await getServerTimeApi();
      checkSystemTimer(result.data.data.time);
    } catch (error) {
      console.log("🚀 ~ file: App.js ~ line 48 ~ getServerTime ~ error", error);
    }
  };

  useEffect(() => {
    const token = getCookies();
    if (token) dispatch(user_load_by_token_thunk(token));

    if (user?.data?.user && !token) dispatch(user_logout_thunk());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.addEventListener("online", (event) => {
      setOnline(navigator.onLine);
    });
    window.addEventListener("offline", (event) => {
      setOnline(navigator.onLine);
    });
    getServerTime();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {!online && (
        <div className="offline-ribbon">
          <div className="first">
            You are offline, please check you internet connection
          </div>
          <div>
            <FaTimes onClick={() => setOnline(true)} role={"button"} />
          </div>
        </div>
      )}

      {diffTimer && (
        <div className="offline-ribbon">
          <div className="first">
            Your system time does not match with the Internet time (
            {secondsToDhms(diffTimerSeconds)} difference). Please sync your
            system time with the Internet time to have a flawless experience,
          </div>
          <div>
            <FaTimes onClick={() => setDiffTimer(false)} role={"button"} />
          </div>
        </div>
      )}

      <div className="top-loader"></div>
      <div className="whole-content">
        <Router basename="/">
          <Suspense
            fallback={
              <div className="flone-preloader-wrapper">
                <div className="flone-preloader">
                  <span></span>
                  <span></span>
                </div>
              </div>
            }
          >
            <Switch>
              {/* <Route exact path="/" component={Home} /> */}
              <Route exact path="/" component={Homepg} />
              {/* <Route exact path="/about" component={About} /> */}
              {/* <Route exact path="/philosophy" component={Philosophy} /> */}
              {/* <Route exact path="/NFT" component={NFT} /> */}
              <Route exact path="/faq" component={Faq} />

              <Route exact path="/terms" component={Terms} />
              <Route exact path="/thankyou" component={Thankyou} />
              <Route exact path="/privacy-policy" component={PrivacyPolicy} />
              {/* <Route exaxt path="/new-home" component={NewHome}/> */}
              <Route exact path="/philosophy" component={NewPhilosophy}/>
              <Route exact path="/about" component={NewAbout}/>
              <Route exact path="/nft" component={NewNft}/>
              <Route exact path="/popup" component={PopUp}/>

              {/* <Redirect exact path="/" to="" /> */}
              <Route path="/not-found" component={NotFound} />
              <Route exact component={NotFound} />
            </Switch>
          </Suspense>
        </Router>
      </div>
    </>
  );
}

const mapDispatchToProps = (dispatch) => {
  return {
    change_lang: (input) => {
      dispatch(change_lang_action(input));
    },
  };
};

export default connect(null, mapDispatchToProps)(App);

const PrivateRoute = ({ component: Component, authed, ...rest }) => {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.user);
  const token = getCookies();

  useEffect(() => {
    if (!token) {
      dispatch(user_logout_thunk());
    }
  }, [dispatch, token]);

  return (
    <Route
      {...rest}
      render={(props) =>
        user.login ? (
          <Component {...props} />
        ) : (
          <Redirect
            to={{ pathname: "/signin", state: { from: props.location } }}
          />
        )
      }
    />
  );
};
