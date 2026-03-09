import axios from "axios";

const instance = axios.create({
  baseURL: 'https://6931b87711a8738467d042c9.mockapi.io',
  headers: {'Content-Type': 'application/json'}
});

export default instance