// src/hooks/usePlan.js
import { useDispatch, useSelector } from "react-redux";
import { 
  fetchPlans,
  setSelectedPlan, 
  clearSelectedPlan, 
  addUserPlan,
  setLoading,
  setError,
  clearError 
} from "../store/planSlice";

export const usePlan = () => {
  const dispatch = useDispatch();
  const { availablePlans, selectedPlan, userPlans, loading, error } = useSelector((state) => state.plan);

  const getPlans = () => dispatch(fetchPlans());
  const selectPlan = (plan) => dispatch(setSelectedPlan(plan));
  const removeSelectedPlan = () => dispatch(clearSelectedPlan());
  const addPlan = (plan) => dispatch(addUserPlan(plan));
  const setPlanLoading = (status) => dispatch(setLoading(status));
  const setPlanError = (err) => dispatch(setError(err));
  const clearPlanError = () => dispatch(clearError());

  return {
    availablePlans,
    selectedPlan,
    userPlans,
    loading,
    error,
    getPlans,
    selectPlan,
    removeSelectedPlan,
    addPlan,
    setPlanLoading,
    setPlanError,
    clearPlanError,
  };
};