import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import Home from './Pages/Home/Home';
import Account from './Pages/Account/Account';
import ExploreTiffins from './Pages/ExploreTiffins/ExploreTiffins';
import SignIn from './Pages/SignIn/SignIn';
import SignUp from './Pages/SignUp/SignUp';

function App() {

  const ProtectedRoute = () => {
    if (!isAuthenticated) {
      return redirect("/login");
    }
    return <Outlet />;
  };

  const router=createBrowserRouter([{
    element:<Navbar/>,
    children:[
      {index:true,element:<Home/>},
      {path:'signin',element:<SignIn/>},
      {path:'signup',element:<SignUp/>},
      {element:<ProtectedRoute/>,
        children:[
          {path:'account',element:<Account/>},
          {path:'explore',element:<ExploreTiffins/>},
        ]
      }
    ]
  }])
  return (
    <div className="App">
      <RouterProvider router={router}/>
    </div>
  );
}

export default App;
