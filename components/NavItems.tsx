
"use client"
import {NAV_ITMES} from "@/lib/constants";
import React from 'react'
import Link from "next/link";
import {usePathname} from "next/navigation";


const NavItems = () => {
    const pathName = usePathname()
    const isActive = (path:string) =>{
      if(path === "/") return pathName === '/'
      return pathName.startsWith(path)
    }
    return (
        <ul className={"flex flex-col sm:flex-row p-2 gap-3 sm:gap-10 font-medium"}>
            {NAV_ITMES.map(({href,label }, i) => (
                <li key={href}>
                    <Link href={href} className={`hover:text-yellow-500 transition-colors ${
                        isActive(href)? 'text-green-100':''
                    } `}>
                        {label}
                    </Link>
                </li>
            ))
            }
        </ul>
    )
}
export default NavItems
