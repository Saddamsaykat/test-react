import * as React from "react"; 
import * as ReactDOM from "react-dom/client";
import {
 createBrowserRouter, 
 RouterProvider, 
} from "react-router-dom"; 
import "./index.css"; 
 
const router = createBrowserRouter([ 
 { 
 path: "/", 
 element: <div className="flex items-center justify-center text-2xl h-screen">
  <h1 className="text-4xl">Hello world!</h1>
 </div>, 
 }, 
]); 
 
ReactDOM.createRoot(document.getElementById("root")).render( 
 <React.StrictMode> 
 <RouterProvider router={router} /> 
 </React.StrictMode> 
); 
