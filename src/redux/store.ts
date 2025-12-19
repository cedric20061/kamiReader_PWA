"use client";

import { configureStore } from "@reduxjs/toolkit";
import { createWrapper } from "next-redux-wrapper";
import mangaReducer from "@/features/manga"; 

// Créer le store Redux
const store = configureStore({
  reducer: {
    mangas: mangaReducer, // Ajoutez d'autres slices ici si nécessaire
  },
  devTools: process.env.NODE_ENV !== "production", // Active Redux DevTools en développement
});

// Créer un wrapper pour Next.js
const makeStore = () => store;

export const wrapper = createWrapper(makeStore);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
