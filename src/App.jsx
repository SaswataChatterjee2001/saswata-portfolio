import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.module.css";
import Home from './pages/home/Home'
import About from './pages/about/About'
import Contact from './pages/contact/Contact'
import AppLayout from "./components/AppLayout";

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout/>,
      children: [
        {
          path: '/',
          element: <Home/>
        },
        {
          path: '/about',
          element: <About/>
        },
        {
          path: '/contact',
          element: <Contact/>
        }
      ]
    }
  ])
  return <RouterProvider router={router}/>
}

export default App;
