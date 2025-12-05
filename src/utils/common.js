// import { CardElement } from "@stripe/react-stripe-js";
import {
  isPossiblePhoneNumber,
  isValidPhoneNumber,
  validatePhoneNumberLength,
} from "libphonenumber-js";
import JSEncrypt from "jsencrypt";

export const validateName = (name) => {
  const re =
    /^[a-zA-ZàáâäãåąčćęèéêëėįìíîïłńòóôöõøùúûüųūÿýżźñçčšžÀÁÂÄÃÅĄĆČĖĘÈÉÊËÌÍÎÏĮŁŃÒÓÔÖÕØÙÚÛÜŲŪŸÝŻŹÑßÇŒÆČŠŽ∂ð ,.'-]+$/u;
  return re.test(name);
};

export const encryptMessage = (message) => {
  const publicKey = `-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtNua9prEkf+FXz0ODWRK\nBOHhz6p1Lf4+L/EvYVAIgK/poGvRKnesu6qxoRMax4JKPPyiwyxcmjxZaTQClTIm\nC4jONN+QQgO/kjr2zlC30iFY7agBXICHkSo45ysqaJWOe87ixAI1oFBhDiyoc6M7\nxkKs6IBGMJfhJ/koQ7cdWLuh0TiS7xc3C3nyPiVUmGZnTXIRIBc1GLb9ql5JOZv9\nHYBxeUA6ynCRkka0Lmix5a4LeYwKxhgMeAG2Jo55hhRYkdC5I8i05nkhnlC4NcAp\nm1EFA5LwHcpR/ozzBZvx5xpGxpUMfjamNabOnP7+96L6NWTHAeRD2RxcrNmOSQcM\ncwIDAQAB\n-----END PUBLIC KEY-----\n`;
  const jsEncrypt = new JSEncrypt();
  jsEncrypt.setPublicKey(publicKey);

  return jsEncrypt.encrypt(message);
};

export const validateNameReplace = (input) =>
  input
    .replace("  ", " ")
    .replace("--", "-")
    .replace(",,", ",")
    .replace("..", ".")
    .replace("''", "'")
    .replace("-,", "-")
    .replace("-.", "-")
    .replace("-'", "-")
    .replace(",-", ",")
    .replace(",.", ",")
    .replace(",'", ",")
    .replace(".-", ".")
    .replace(".,", ".")
    .replace(".'", ".")
    .replace("'-", "'")
    .replace("',", "'")
    .replace("'.", "'");

export const validateEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
};

export const validatePhone = (mobile) => {
  const re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im; // eslint-disable-line
  return re.test(mobile);
};

export const validatePassword = (password) => {
  const re = /^(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,}$/;
  const sp_re = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
  return re.test(password) || sp_re.test(password);
};

export const validateURL = (url) => {
  const re =
    /^http(s?):\/\/(www\.)?(((\w+(([\.\-]{1}([a-z]{2,})+)+)(\/[a-zA-Z0-9\_\=\?\&\.\#\-\W]*)*$)|(\w+((\.([a-z]{2,})+)+)(\:[0-9]{1,5}(\/[a-zA-Z0-9\_\=\?\&\.\#\-\W]*)*$)))|(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}(([0-9]|([1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]+)+)(\/[a-zA-Z0-9\_\=\?\&\.\#\-\W]*)*)((\:[0-9]{1,5}(\/[a-zA-Z0-9\_\=\?\&\.\#\-\W]*)*$)*))$/; // eslint-disable-line
  // /((([A-Za-z]{3,9}:(?:\/\/)?)(?:[-;:&=\+\$,\w]+@)?[A-Za-z0-9.-]+(:[0-9]+)?|(?:www.|[-;:&=\+\$,\w]+@)[A-Za-z0-9.-]+)((?:\/[\+~%\/.\w-_]*)?\??(?:[-\+=&;%@.\w_]*)#?(?:[\w]*))?)/;
  return re.test(url);
};

export const openWindow = (url) => {
  window.open(url, "_self");
};

export const openWindowBlank = (url) => {
  window.open(url, "_blank");
};

export const validateCurrency = (value) => {
  // const re = /^(\d*)\.?(\d){0,10}$/;
  const re = /^\d*\.?\d{0,2}$/;
  return re.test(value);
};

export const passwordLength = 6;

const CARD_OPTIONS = {
  iconStyle: "solid",
  style: {
    base: {
      iconColor: "#c4f0ff",
      color: "#495057",
      fontWeight: "600",
      fontSize: ".9rem",
      fontSmoothing: "antialiased",
      ":-webkit-autofill": {
        color: "#495057",
      },
      "::placeholder": {
        color: "#495057",
      },
    },
    invalid: {
      iconColor: "#f46a6a",
      color: "#f46a6a",
    },
  },
};

export const CardField = ({ title, onChange, required }) => (
  <>
    <label>{title}</label>{" "}
    {required && <small className="text-danger font-10">(Required)</small>}
    <div
      className={`cardnumber_input bg-white p-2 rounded-3 border ${
        required ? "border-danger" : ""
      }`}
    >
      {/* <CardElement options={CARD_OPTIONS} onChange={onChange} /> */}
    </div>
  </>
);

export const crispStyle = {
  control: (prop) => ({
    ...prop,
    padding: "0 3px 0 8px",
    borderRadius: "3px",
    minHeight: "33px",
    fontSize: ".8rem",
    fontWeight: "bolder",
    borderColor: "#9c9c9b",
    "&:hover": {
      borderColor: "#9c9c9b",
    },
    "&:focus": {
      boxShadow: "0 0 0 0.25rem #0d6efd40",
    },
  }),
  input: (prop) => ({
    ...prop,
    margin: 0,
    padding: 0,
  }),
  valueContainer: (prop) => ({
    ...prop,
    margin: 0,
    padding: 0,
  }),
  singleValue: (styles, { data }) => ({
    ...styles,
    margin: 0,
    padding: 0,
    ...(data.color ? dot(data.color) : {}),
  }),

  dropdownIndicator: (prop) => ({
    ...prop,
    margin: 0,
    padding: "0 3px 0 0",
  }),
  indicatorsContainer: (prop) => ({
    ...prop,
    margin: 0,
    padding: 0,
  }),
  clearIndicator: (prop) => ({
    ...prop,
    margin: 0,
    padding: 0,
  }),
  indicatorSeparator: (prop) => ({
    ...prop,
    margin: "3px",
    padding: 0,
  }),
  noOptionsMessage: (prop) => ({
    ...prop,
    padding: 0,
    fontSize: "12px",
  }),
  option: (prop) => ({
    ...prop,
    padding: "8px",
    fontSize: "12px",
  }),
  menu: (prop) => ({
    ...prop,
    borderRadius: "3px",
  }),
  menuPortal: (base) => ({ ...base, zIndex: 9999, top: base.top - 5 }),
};

export const dot = (color = "#ccc") => ({
  alignItems: "center",
  display: "flex",

  ":before": {
    backgroundColor: color,
    borderRadius: 10,
    content: '" "',
    display: "block",
    marginRight: 8,
    height: 10,
    width: 10,
  },
});

export const validInternationalPhone = (input, country) => {
  return (
    isPossiblePhoneNumber(input, country) === true &&
    isValidPhoneNumber(input, country) === true &&
    validatePhoneNumberLength(input, country) === undefined
  );
};

export const currencyFormat = (value, type) => {
  let formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: type,
  });
  return formatter.format(parseFloat(value ? value : 0));
};

export const feeCharges = [
  { network: "binance", fee: 2, min: "10", max: 1000000 },
  { network: "matic", fee: 2, min: "10", max: 1000000 },
  { network: "ethereum", fee: 35, min: "36", max: 1000000 },
];

export const roundDown = (number, decimals) => {
  decimals = decimals || 0;
  return Math.floor(number * Math.pow(10, decimals)) / Math.pow(10, decimals);
};
