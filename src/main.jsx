import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from './Layouts/MainLayout.jsx';
import Home from './Pages/Home.jsx';
import BrowseTips from './Pages/BrowseTips.jsx';
import ExploreGardeners from './Pages/ExploreGardeners.jsx';
import MyTips from './Pages/MyTips.jsx';
import ShareGardenTip from './Pages/ShareGardenTip.jsx';
import SignIn from './Pages/SignIn.jsx';
import SignUp from './Pages/SignUp.jsx';
import ForgotPassword from './Pages/ForgetPassword';
import AuthProvider from './Provider/AuthProvider.jsx';
import Profile from './Pages/Profile.jsx';
import PrivateRoute from './Components/PrivateRoute.jsx';
import Error from './Components/Error.jsx';
import TipDetails from './Components/TipDetails.jsx';
import UpdateTip from './Components/UpdateTip.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children:[
      {
        index: true,
        Component: Home
      },
      {
        path: "/browsetips",
        Component: BrowseTips
      },
      {
        path: "/exploregardeners",
        Component: ExploreGardeners
      },
      {
        path: "/mytips",
        Component: MyTips
      },
      {
        path:"/sharegardentip",
        element: (
    <PrivateRoute>
     <ShareGardenTip></ShareGardenTip>
    </PrivateRoute>
  ),
      },
      {
        path: "/tips/:id", 
        element: (
          <PrivateRoute>
            <TipDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "/update-tip/:id", 
        element: (
          <PrivateRoute>
            <UpdateTip />
          </PrivateRoute>
        ),
      },
      {
        path: "/signin",
        Component: SignIn
      },
      {
        path:"/signup",
        Component: SignUp
      },
      {
        path:"/forget-password",
        Component: ForgotPassword
      },
      {
        path:"/profile",
        loader: () => fetch('http://localhost:3000/profiles'),
        element: (
    <PrivateRoute>
     <Profile></Profile>
    </PrivateRoute> ),
      },
      {
        path: "*",
        Component: Error
      },
    ]
  },
]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
     <AuthProvider>
   <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
