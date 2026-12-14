import { createAsyncThunk } from "@reduxjs/toolkit";
import { createEmployee, getEmployees } from "../../services/employeeService";

export const fetchEmployees = createAsyncThunk(
  "employees/fetchEmployees",
  async (_, { signal, rejectWithValue }) => {
    try {
      return await getEmployees({ signal });
    } catch (error) {
      return rejectWithValue(
        error.name === "AbortError" ? "Request cancelled." : error.message,
      );
    }
  },
);
export const addEmployee = createAsyncThunk(
  "employees/addEmployee",
  async (employee, { signal, rejectWithValue }) => {
    try {
      return await createEmployee(employee, { signal });
    } catch (error) {
      return rejectWithValue(
        error.name === "AbortError" ? "Request cancelled." : error.message,
      );
    }
  },
);
