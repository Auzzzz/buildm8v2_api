require("dotenv").config();

const { FusionAuthClient } = require("@fusionauth/typescript-client");
export const Fusionclient = new FusionAuthClient(
  process.env.FA_API_KEY,
  process.env.FA_URL  
);