import { useState } from "react";

const STORAGE_KEY = "cct_user_id";

function getOrCreateUserId() {
  let id = localStorage.getItem(STORAGE_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEY, id);
  }
  return id;
}

export function useUserId() {
  const [userId] = useState(getOrCreateUserId);
  return userId;
}
