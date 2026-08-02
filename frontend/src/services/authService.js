import API from "../api/axios";

export const login = async (username, password) => {
  const response = await API.post("users/login/", { username, password });
  return response.data;
};

export const register = async (payload) => {
  const response = await API.post("users/register/", payload);
  return response.data;
};
