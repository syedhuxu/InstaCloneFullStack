import AppRoute from "./routes/AppRoute";
import "./features/shared/global.scss";
import { AuthProvider } from "./features/auth/auth.context.jsx";
const App = () => {
  return (
    <AuthProvider>
      <AppRoute />
    </AuthProvider>
  );
};

export default App;
