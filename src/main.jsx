import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "../index.css";
// import { Provider } from "react-redux";
// import { store } from "./component/Redux/store.js";
import ThemeContex  from "./component/ThemeContext.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeContex>
      <App />
    </ThemeContex>
    {/* // <Provider store={store}>
    //   <App/>
    // </Provider> */}

  </StrictMode>
);
