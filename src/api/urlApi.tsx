import axios from "axios";
import { shortUrl } from "../type/type";

const BASE_URL = "http://localhost:3000/urls";

export const getUrls = async (): Promise<shortUrl[]> => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

export const createshortUrl = async (url: string): Promise<shortUrl> => {
  const shortCode = Math.random().toString(36).substring(2, 8);
  const newUrl: shortUrl = {
    id: shortCode,
    orginalUrl: url,
    shortCode,
    createAt: new Date().toISOString(),
  };
  const res = await axios.post(BASE_URL, newUrl);
  return res.data;
};

export const getByShortCode = async (code: string): Promise<shortUrl> => {
  const res = await axios.get(`${BASE_URL}?shortCode=${code}`);
  return res.data[0];
};

export const deleteUrl = async (shortCode: string): Promise<void> => {
  await axios.delete(`${BASE_URL}/${shortCode}`);
};

export const updateUrl = async (
  shortCode: string,
  newOriginalUrl: string
): Promise<shortUrl> => {
  const res = await axios.patch(`${BASE_URL}/${shortCode}`, {
    orginalUrl: newOriginalUrl,
  });
  return res.data;
};
