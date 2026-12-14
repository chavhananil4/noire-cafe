"use client";

import { createContext } from "react";

/** Becomes true once the preloader has finished, so the hero can play its entrance. */
export const ReadyContext = createContext(false);
