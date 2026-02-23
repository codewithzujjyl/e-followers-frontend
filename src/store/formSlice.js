// src/store/formSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Load saved form data from localStorage
const savedFormData = localStorage.getItem("profileFormData");

const initialState = {
  profileData: savedFormData ? JSON.parse(savedFormData) : null,
  isSubmitted: !!savedFormData,
  currentStep: 1,
  paymentStatus: null,
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    saveFormData: (state, action) => {
      // The payload should NOT contain the File object, only the image preview (dataURL)
      state.profileData = action.payload;
      state.isSubmitted = true;
      localStorage.setItem("profileFormData", JSON.stringify(action.payload));
    },
    updateFormData: (state, action) => {
      state.profileData = { ...state.profileData, ...action.payload };
      localStorage.setItem("profileFormData", JSON.stringify(state.profileData));
    },
    clearFormData: (state) => {
      state.profileData = null;
      state.isSubmitted = false;
      localStorage.removeItem("profileFormData");
    },
    setCurrentStep: (state, action) => {
      state.currentStep = action.payload;
    },
    setPaymentStatus: (state, action) => {
      state.paymentStatus = action.payload;
    },
  },
});

export const { 
  saveFormData, 
  updateFormData, 
  clearFormData, 
  setCurrentStep, 
  setPaymentStatus 
} = formSlice.actions;
export default formSlice.reducer;