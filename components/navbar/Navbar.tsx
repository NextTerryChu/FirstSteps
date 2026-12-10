import { HomeIcon } from "@primer/octicons-react"
import Link from "next/link"
import { ActiveLink } from "../active-link/ActiveLink";

interface NavItem {
  path: string;
  text: string;
}

const navItems: NavItem[] = [
    { path: '/about', text: 'About' },
    { path: '/pricing', text: 'Pricing' },
    { path: '/contact', text: 'Contact' },
]

export const Navbar = () => {
    return (
        <nav className="flex bg-blue-800/30 p-2 m-2 rounded">
            <Link href={'/'} className="flex items-center">
                <HomeIcon className="mr-2" />
                <span>Home</span>
            </Link>

            <div className="flex flex-1"></div>

            {
                navItems.map( navItem => (                    
                    <ActiveLink
                        key={navItem.path}
                        { ...navItem }
                    />
                    // <Link
                    //     className="mr-2"
                    //     key={ navItem.path }
                    //     href={ navItem.path }
                    // >
                    //     { navItem.text }
                    // </Link>
                ))
            }
        </nav>
    )
}
