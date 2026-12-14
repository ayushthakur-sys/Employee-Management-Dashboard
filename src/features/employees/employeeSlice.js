import { createSlice } from "@reduxjs/toolkit";
import { addEmployee, fetchEmployees } from "./employeeThunks";

const initialState = {
  employees: [],
  localEmployees: [],
  fetchStatus: "idle",
  fetchError: null,
  addStatus: "idle",
  addError: null,
  lastRefreshed: null,
};

const employeeSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    clearAddStatus(state) {
      state.addStatus = "idle";
      state.addError = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.fetchStatus = "loading";
        state.fetchError = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.fetchStatus = "succeeded";
        state.employees = action.payload;
        state.lastRefreshed = new Date().toISOString();
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        if (action.meta.aborted || action.payload === "Request cancelled.") {
          state.fetchStatus = "idle";
          return;
        }
        state.fetchStatus = "failed";
        state.fetchError = action.payload || action.error.message;
      })
      .addCase(addEmployee.pending, (state) => {
        state.addStatus = "loading";
        state.addError = null;
      })
      .addCase(addEmployee.fulfilled, (state, action) => {
        state.addStatus = "succeeded";
        state.localEmployees.unshift(action.payload);
      })
      .addCase(addEmployee.rejected, (state, action) => {
        if (action.meta.aborted || action.payload === "Request cancelled.") {
          state.addStatus = "idle";
          return;
        }
        state.addStatus = "failed";
        state.addError = action.payload || action.error.message;
      });
  },
});

export const { clearAddStatus } = employeeSlice.actions;
export const selectAllEmployees = (state) => {
  const { employees, localEmployees } = state.employees;
  const ids = new Set(localEmployees.map((employee) => employee.id));
  return [
    ...localEmployees,
    ...employees.filter((employee) => !ids.has(employee.id)),
  ];
};
export default employeeSlice.reducer;
