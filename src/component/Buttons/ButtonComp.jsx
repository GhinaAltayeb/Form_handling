import React from 'react'

function ButtonComp({ title, icon, className }) {
    return (
        <button className={`flex items-center gap-2.5 text-gray text-normal font-bold
        text-shadow-md text-shadow-black/50 backdrop-blur-xs rounded-3xl py-2.5 px-8 ${className}`} >
            {title}
            {icon}
        </button>
    )
}

export default ButtonComp