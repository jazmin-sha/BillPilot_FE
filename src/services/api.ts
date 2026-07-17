import axios from "axios";

export default axios.create({
  baseURL: "https://billpilot-be.onrender.com/api",
});
