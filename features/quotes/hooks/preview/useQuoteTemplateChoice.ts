import { useState } from "react";
import { Alert } from "react-native";
import axios from "@/lib/api";

import getErrorMessage from "@/lib/utils/errors/getErrorMessage";
import type { Template } from "@/features/templates/types/template/template";

/** Template picked on the preview; saved only while the quote is a draft */
const useQuoteTemplateChoice = <T extends { id?: string | number } = Template,>(quote?: { id: number; status?: string } | null) => {
  const [picked, setPicked] = useState<T | null>(null);
  const selectTemplate = async (next: T, isChosen: boolean) => {
    setPicked(next);
    if (!isChosen || quote?.status !== "Draft") return;
    try {
      await axios.put(`/api/quotes/${quote.id}`, { templateId: next.id });
    } catch (err) {
      Alert.alert("Error", getErrorMessage(err, "Failed to save the template"));
    }
  };
  return { picked, selectTemplate };
};

export default useQuoteTemplateChoice;
