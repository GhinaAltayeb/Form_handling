import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
    return (
        <nav className='px-20 py-5 bg-blue-100'>
            <ul className='flex gap-5'>
                <li>
                    <NavLink to="/">
                        Form Page
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/summary">
                        Summary Page
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar