import ReactDOM from "react-dom/client";
import "./index.css";
import { App } from "./app.js";
import { AuthProvider } from "./components/auth-context.js";
import { Provider } from "react-redux";
import { store } from "./store/store";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <AuthProvider>
      <App />
    </AuthProvider>
  </Provider>,
);
