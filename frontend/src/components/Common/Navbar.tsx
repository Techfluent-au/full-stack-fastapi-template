import { Link } from "@tanstack/react-router"

import Logo from "/assets/images/fastapi-logo.svg"
import { ModeToggle } from "../ThemeSwitcher"
import UserMenu from "./UserMenu"

function Navbar() {
  return (
    <nav className="hidden md:flex justify-between sticky items-center bg-gray-100 dark:bg-gray-800 w-full top-0 p-4">
      <Link to="/">
        <img src={Logo} alt="Logo" className="w-24 p-2" />
      </Link>
      <div className="flex gap-2 items-center">
        <ModeToggle />
        <UserMenu />
      </div>
    </nav>
  )
}

export default Navbar
