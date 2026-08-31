const BACKEND_BASE_URL = (process.env.REACT_APP_BACKEND_BASE_URL || "http://127.0.0.1:8000").replace(/\/$/, "");
const API_BASE_URL = (process.env.REACT_APP_API_BASE_URL || `${BACKEND_BASE_URL}/api`).replace(/\/$/, "");
const IMAGE_BASE_URL = `${BACKEND_BASE_URL}/images`;

export { BACKEND_BASE_URL, API_BASE_URL, IMAGE_BASE_URL };
