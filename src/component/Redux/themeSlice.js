import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  dark: localStorage.getItem("theme") === "dark",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.dark = !state.dark;
      localStorage.setItem("theme", state.dark ? "dark" : "light");
    },
    setTheme: (state, action) => {
      state.dark = action.payload;
      localStorage.setItem("theme", action.payload ? "dark" : "light");
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
