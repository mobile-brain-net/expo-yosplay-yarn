import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import "react-native-get-random-values";

const LOCAL_STORAGE_TOKEN_KEY = "userAuthToken";
const LOCAL_STORAGE_DATE_KEY = "firstDownloadDate";

function uuidv4(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex: string[] = [];
  for (let i = 0; i < 256; i++) hex.push((i + 0x100).toString(16).slice(1));
  return (
    hex[bytes[0]] +
    hex[bytes[1]] +
    hex[bytes[2]] +
    hex[bytes[3]] +
    "-" +
    hex[bytes[4]] +
    hex[bytes[5]] +
    "-" +
    hex[bytes[6]] +
    hex[bytes[7]] +
    "-" +
    hex[bytes[8]] +
    hex[bytes[9]] +
    "-" +
    hex[bytes[10]] +
    hex[bytes[11]] +
    hex[bytes[12]] +
    hex[bytes[13]] +
    hex[bytes[14]] +
    hex[bytes[15]]
  );
}

function todayDDMMYYYY(): string {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export const useTokenParams = (): {
  token: string | null;
  firstDownloadDate: string | null;
  isFirstDownload: boolean;
  isLoading: boolean;
} => {
  const [token, setToken] = useState<string | null>(null);
  const [firstDownloadDate, setFirstDownloadDate] = useState<string | null>(
    null
  );
  const [isFirstDownload, setIsFirstDownload] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const getToken = async () => {
      try {
        const storageToken = await AsyncStorage.getItem(
          LOCAL_STORAGE_TOKEN_KEY
        );
        const storageDate = await AsyncStorage.getItem(LOCAL_STORAGE_DATE_KEY);

        if (storageDate) {
          setFirstDownloadDate(storageDate);
        } else {
          const downloadDate = todayDDMMYYYY();
          await AsyncStorage.setItem(LOCAL_STORAGE_DATE_KEY, downloadDate);
          setFirstDownloadDate(downloadDate);
        }

        if (storageToken) {
          setToken(storageToken);
          setIsFirstDownload(false);
        } else {
          setIsFirstDownload(true);
          const newToken = uuidv4();
          await AsyncStorage.setItem(LOCAL_STORAGE_TOKEN_KEY, newToken);
          setToken(newToken);
        }
      } catch (error) {
        console.error("Error accessing AsyncStorage:", error);
      } finally {
        setIsLoading(false);
      }
    };

    getToken();
  }, []);

  return { token, firstDownloadDate, isFirstDownload, isLoading };
};
