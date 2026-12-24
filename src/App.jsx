

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./components/Root";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";
import ShopPage from "./pages/ShopPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root/>,
    children: [
      {
        index: true,
        element: <HomePage/>
      },
      {
        path: "/shop",
        element: <ShopPage/>
      },
      {
        path: "*",
        element: <NotFound/>
      }
    ]
  },
]);


const App = () => {
  return (<RouterProvider router={router} />)
}

export default App