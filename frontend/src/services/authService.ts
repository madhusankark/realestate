import axios from "axios";
import type{
  LoginRequest,
  RegisterRequest,
} from "../Types/auth.types";

const API_URL = "http://localhost:5000/api/auth";

export const loginUser = async (
  data: LoginRequest
) => {
  const response = await axios.post(
    `${API_URL}/login`,
    data
  );

  return response.data;
};

export const registerUser = async (
  data: RegisterRequest
) => {
  const response = await axios.post(
    `${API_URL}/register`,
    data
  );

  return response.data;
};