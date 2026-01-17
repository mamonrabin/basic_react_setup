import { createBrowserRouter } from "react-router";
import Main from "../Layout/Main";
import About from "../Pages/About/About";
import Services from "../Pages/Services/Services";
import Gallery from "../Pages/Gallery/Gallery";
import Contact from "../Pages/Contact/Contact";
import ProductDetails from "../Pages/Details/ProductDetails";
import Home from "../Pages/Home/Home";
import SimpleForm from "../Form/SimpleForm";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main></Main>,
    // errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Home></Home>
      },
      {
        path: "/about",
        element: <About/>
      },
      {
        path: "/services",
        element: <Services/>
      },
      {
        path: "/gallery",
        element: <Gallery/>
      },
      {
        path: "/form",
        element: <SimpleForm/>
      },
      {
        path: "/contact",
        element: <Contact/>
      },
      {
        path: "/productDetails/:id",
        element: <ProductDetails/>
      },
      

    ]
  },

//   {
//     path: '/dasboard',
//     element: <Dasboard></Dasboard>,
//     children: [
//       {
//         path: '/dasboard',
//         element: <OwerHome></OwerHome>
//       },
//       {
//         path: '/dasboard/setproduct',
//         element: <SetProduct></SetProduct>
//       },
//       {
//         path: '/dasboard/manageproducts',
//         element: <ManageProducts></ManageProducts>
//       },
//       {
//         path: '/dasboard/manageuser',
//         element: <ManageUser></ManageUser>
//       }
//     ]
//   },

//   {
//      path:'/clientboard',
//      element:<ClientDasboard></ClientDasboard>
//   }
]);