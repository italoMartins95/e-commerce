import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { Home } from "./pages/Home/Home";
import { Products } from "./pages/Products/Products";
import { Login } from "./pages/Login/Login";
import { Panel } from "./pages/Private/Panel/Panel";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import { Cart } from "./components/Cart/Cart";
import { SnackBar } from "./components/SnackBar/SnackBar";

import PrivateRoute from "./components/PrivateRoute/PrivateRoute";
import { useCartStore } from "./stores/cartStore/useCartStore";
import { useMessageState } from "./stores/message/useSnackBarStore";

function App() {
  const cart = useCartStore();
  const messages = useMessageState();

  return (
    <>
      <Router>
        <Header />
        {cart.open && <Cart />}
        {messages.messages.length > 0 && <SnackBar />}
        <Routes>
          <Route path="/" Component={Home} />
          <Route path="/products" Component={Products} />
          <Route path="/login" Component={Login} />
          <Route path="/panel/*" element={<PrivateRoute Component={Panel} />} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
