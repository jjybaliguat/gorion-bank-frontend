import AppRouter from "./app/router";
import useInitAuth from "./hooks/useInitAuth";
import { Toaster } from "react-hot-toast";

function App() {
  useInitAuth();

  return (
  <>
    <Toaster position="top-right" reverseOrder={false} />
    <AppRouter />;
  </>
  )
}

export default App;