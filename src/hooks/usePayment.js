// src/hooks/usePayment.js
import { useDispatch, useSelector } from "react-redux";
import { processPayment, verifyKhalti, clearPaymentError } from "../store/paymentSlice";

export const usePayment = () => {
  const dispatch = useDispatch();
  const { history, currentPayment, loading, error } = useSelector((state) => state.payment);

  const makePayment = (paymentData) => dispatch(processPayment(paymentData));
  const verifyPayment = (pidx) => dispatch(verifyKhalti(pidx));
  const clearError = () => dispatch(clearPaymentError());

  return {
    history,
    currentPayment,
    loading,
    error,
    makePayment,
    verifyPayment,
    clearError,
  };
};