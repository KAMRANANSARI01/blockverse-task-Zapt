import React, {  useState } from "react";
import { Link } from "react-router-dom";
import { OnSetRegister } from "../../store/ui/uiSlice";
import { store } from "../../store/store";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);


  return (
<div>Navbar</div>
  );
};

export default Navbar;
