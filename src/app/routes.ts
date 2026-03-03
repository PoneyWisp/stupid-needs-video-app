import { createBrowserRouter } from 'react-router-dom';
import { ProductSelection } from "./pages/ProductSelection";
import { RestaurantList } from "./pages/RestaurantList";
import { OrderConfirmation } from "./pages/OrderConfirmation";
import { OrderComplete } from "./pages/OrderComplete";
import { Livreur  } from "./pages/livreur";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: ProductSelection,
  },
  {
    path: "/restaurants/:productId",
    Component: RestaurantList,
  },
  {
    path: "/confirmation/:productId/:restaurantId",
    Component: OrderConfirmation,
  },
  {
    path: "/complete",
    Component: OrderComplete,
  },
  {
    path: "/Livreur",
    Component: Livreur,
  },
]);
  