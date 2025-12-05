import { encryptMessage } from "../utils/common";
import axios from "./axios-utils";

export const registerApi = (props) =>
  axios.post("/register", { user: { ...props } });

export const changePasswordApi = (props) =>
  axios.put("/change_password", { user: { ...props } });

export const signInApi = (props) => axios.post("/login", { ...props });

export const userApi = (token) =>
  axios.get("/users/me", { headers: { Authorization: token } });

export const getDeflationPercentage = () =>
  axios.get("/payments/ippopay/deflation_percentage");

export const showUserApi = (slug) => axios.get(`/users/${slug}`);

export const paymentStatusApi = (type) =>
  axios.get(`/users/payment_status?type=${type}`);

export const removeImage = (slug, type) =>
  axios.put(`/users/${slug}/remove_image?type=${type}`);

export const resendConfirmationApi = (email) =>
  axios.post(`/resend_confirmation`, { email });

export const userActivityApi = (page, filter) =>
  axios.get(`/users/activities?page=${page}&reasons=${JSON.stringify(filter)}`);

export const getUserTreasureBalance = () =>
  axios.get(`/users/treasure_balance`);

export const moveTreasureBalance = () => axios.post(`/users/treasure_redeem`);

export const signOutApi = () => axios.delete("/logout");

export const profileUpdateApi = ({ slug, data }) =>
  axios.put(`/users/${slug}`, data);

export const privateNFTApi = ({ data }) =>
  axios.put(`/users/private_nfts`, data);

export const confimationApi = (token) =>
  axios.get(`/confirm?confirmation_token=${token}`);

export const resetPasswordApi = (props) =>
  axios.put("/password", { user: { ...props } });

export const forgotPasswordApi = (email) =>
  axios.post(`/forgot_password`, { email });

export const attachCardApi = (id) =>
  axios.post("/payments/stripe/add_stripe_card", { payment_method_id: id });

export const kycApi = (redirect_url) => axios.post("/kyc", { redirect_url });

export const ippoCreateOrder = (amount) =>
  axios.post("/payments/ippopay/create_order", { amount });

export const fireBlockFetchAddress = () =>
  axios.post("/payments/fireblock/fetch_address");

export const fireBlockRefresh = () => axios.post("/payments/fireblock/refresh");

export const ippoUpdateOrder = (order_id) =>
  axios.put("/payments/ippopay/order_status", { order_id });

export const detachCardApi = (id) =>
  axios.post("/payments/stripe/detach_stripe_card", { payment_method_id: id });

export const getNotificationApi = (page) =>
  axios.get(`/users/notifications?page=${page}`);

export const readNotificationApi = () => axios.post("/users/notification_read");

export const withdrawBalanceApi = () => axios.get("/users/withdraw_balance");

export const withdrawRequestApi = (input) => axios.post("/withdraws", input);

export const withdrawCancelApi = (id) => axios.put(`/withdraws/${id}/cancel`);

export const withdrawOTPApi = (input) =>
  axios.post("/withdraws/send_otp", input);

export const withdrawOTPVerifyApi = (input) =>
  axios.post("/withdraws/verify_otp", input);

export const resendOtpApi = (email) =>
  axios.post("/resend_email_otp", { email });

export const verifyOtpApi = (email, otp) =>
  axios.post("/verify_email", { email, otp });

export const chargeCardApi = (id, amount) =>
  axios.post("/payments/stripe/charge_stripe_card", {
    payment_method_id: id,
    amount,
  });

export const fetchCardApi = () =>
  axios.get("/payments/stripe/fetch_stripe_cards");

export const fetchPaymentHistory = (page, filter) =>
  axios.get(`/payments/history?page=${page}&type=${filter}`);

export const updateBanner = (slug, form) =>
  axios.put(`/users/${slug}/update_banner`, form, {
    headers: {
      "Content-Type": `multipart/form-data; boundary=${form._boundary}`,
    },
  });

export const updateAvatar = (slug, form) =>
  axios.put(`/users/${slug}/update_avatar`, form, {
    headers: {
      "Content-Type": `multipart/form-data; boundary=${form._boundary}`,
    },
  });

export const userOwnedNFTsApi = (page) =>
  axios.get(`/users/owned?page=${page}`);

export const userFavNFTsApi = (page) => axios.get(`/users/faved?page=${page}`);

export const userClaimNFTsApi = (page) =>
  axios.get(`/users/bid_activity_claims?page=${page}`);

export const userOverBidNFTsApi = (page) =>
  axios.get(`/users/bid_activity_overbids?page=${page}`);

export const claimNFTApi = (props) => axios.post("/users/claim", props);

export const getlinkToken = () => axios.post("/payments/fracto/ach_start");

export const achPayment = (input) =>
  axios.post("/payments/fracto/ach_payment", input);

export const achVerify = (input) =>
  axios.post("/payments/fracto/ach_verify", input);

export const addCardFractoApi = (input) =>
  axios.post("/payments/fracto/add_card", {
    fracto: encryptMessage(JSON.stringify(input)),
  });

export const fetchFractoCardApi = () =>
  axios.get("/payments/fracto/fetch_payment_methods");

export const fetchFractoAchStatusApi = (txid) =>
  axios.get(`/payments/fracto/ach_status?txid=${txid}`);

export const ccFractoPayment = (id, amount, cvv) =>
  axios.post("/payments/fracto/cc_payment", {
    fracto: {
      paymentmethod_id: id,
      amount,
      cvv,
    },
  });

export const detachFractoCardApi = (id) =>
  axios.post("/payments/fracto/detach_card", { paymentmethod_id: id });

export const detachFractoACHApi = (id) =>
  axios.post("/payments/fracto/detach_ach_account", { paymentmethod_id: id });

export const getRAMPAddress = () => axios.get("/payments/ramp/fetch_address");

export const rampPurchaseCreate = (input) =>
  axios.post("/payments/ramp", input);

export const trackIP = () => axios.get("https://geolocation-db.com/json/");

export const getServerTimeApi = () =>
  axios.get(
    `${process.env.REACT_APP_SERVER_URL.replace(
      "api/v1",
      ""
    )}/time?timestamp=${new Date().getTime()}`
  );
