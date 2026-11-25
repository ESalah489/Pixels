"use client";

import { create } from "zustand";
import type { ProjectScopeOption } from "@/types";

export interface UiStoreState {
  readonly isMenuOpen: boolean;
  readonly isContactOpen: boolean;
  readonly selectedProjectId: string | null;
  readonly prefilledScope: ProjectScopeOption;
  readonly openMenu: () => void;
  readonly closeMenu: () => void;
  readonly toggleMenu: () => void;
  readonly openContact: (scope?: ProjectScopeOption) => void;
  readonly closeContact: () => void;
  readonly setSelectedProjectId: (projectId: string | null) => void;
}

export const useUiStore = create<UiStoreState>((set) => ({
  isMenuOpen: false,
  isContactOpen: false,
  selectedProjectId: null,
  prefilledScope: "STRUCTURAL_WEB_PLATFORM",
  openMenu: (): void =>
    set({
      isMenuOpen: true,
      isContactOpen: false,
      selectedProjectId: null,
    }),
  closeMenu: (): void => set({ isMenuOpen: false }),
  toggleMenu: (): void =>
    set((state) => ({
      isMenuOpen: !state.isMenuOpen,
      isContactOpen: false,
    })),
  openContact: (scope?: ProjectScopeOption): void =>
    set((state) => ({
      isContactOpen: true,
      isMenuOpen: false,
      selectedProjectId: null,
      prefilledScope: scope ?? state.prefilledScope,
    })),
  closeContact: (): void => set({ isContactOpen: false }),
  setSelectedProjectId: (projectId: string | null): void =>
    set({
      selectedProjectId: projectId,
      isMenuOpen: false,
      isContactOpen: false,
    }),
}));
