export const saveToStorage = (key: string, value: any): void => {
  localStorage.setItem(key, JSON.stringify(value));
}
export const getFromStorage = (key: string): any => {
  const item = localStorage.getItem(key);
  if (!item || item === "undefined") return null;
  try {
    return JSON.parse(item);
  } catch (error) {
    console.error(`Error parsing storage item ${key}:`, error);
    return null;
  }
}
export const haveTokenInStorage = (): boolean => {
  return localStorage.getItem("token") !== null;
}
