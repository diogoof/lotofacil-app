import axios from "axios";

const API_BASE = "http://192.168.0.105:3001";

export default axios.create({
  baseURL: API_BASE
});
