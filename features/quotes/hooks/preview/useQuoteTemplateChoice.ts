import { useState } from "react";
import { Alert } from "react-native";
import axios from "@/lib/api";

import type { ApiError } from "@/features/quotes/types/ApiError";

/** Template picked on the preview; saved only while the quote is a draft */
const useQuoteTemplateChoice = <T extends { id: number },>(quote?: { id: number; status: string } | null) => {
  const [picked, setPicked] = useState<T | null>(null);
  const selectTemplate = async (next: T, isChosen: boolean) => {
    setPicked(next);
    if (!isChosen || quote?.status !== "Draft") return;
    try {
      await axios.put(`/api/quotes/${quote.id}`, { templateId: next.id });
    } catch (err) {
      Alert.alert("Error", (err as ApiError)?.response?.data?.message || "Failed to save the template");
    }
  };
  return { picked, selectTemplate };
};

export default useQuoteTemplateChoice;
