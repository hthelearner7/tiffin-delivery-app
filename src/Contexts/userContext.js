import { onAuthStateChanged } from "firebase/auth";
import { createContext, useState, useContext } from "react";
import { auth } from "../Firebase/Firebaseinit";
import LoaderComponent from "../utils/Loader";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(true);

  onAuthStateChanged(auth,(user)=>{
    setUser(user);
    setUserLoading(false);
  })

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {userLoading?<LoaderComponent/>:children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);