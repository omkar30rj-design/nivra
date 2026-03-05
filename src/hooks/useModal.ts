"use client";
import { useState, useCallback } from "react";
import type { ModalType } from "@/types";

export function useModal() {
  const [modal, setModal] = useState<ModalType>(null);

  const open = useCallback((m: ModalType) => setModal(m), []);
  const close = useCallback(() => setModal(null), []);

  return { modal, open, close };
}
