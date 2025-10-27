import {useState} from 'react'
import SideBarItem from './SidebarItem'
import { Link } from 'react-router-dom'
import "./Sidebar.css";

export default function Sidebar() {
    const [openMenu, setOpenMenu] = useState(null)

    const menuItems = [
        {
            name:"CSS",
            subItems:[
                {label:'Flexbox', path:"/flexbox"},
                {label:'Grid', path:'/grid'},
            ],
        },
        {name:"JavaScript",
            subItems:[
                {label:'ES6語法新特性', path:'/es6'}
            ]
        },
        {name:"Vue"},
        {name:"React"},
        {name:"TypeScript"},
    ]

    const handleToggle = (menuName) => {
        setOpenMenu(openMenu === menuName ? null : menuName)
    }

  return (
    <aside className="sidebar">
        <h2 className="logo"><Link to="/">📘 學習筆記</Link></h2>
        <ul className="menu">
            {menuItems.map((item) => (
            <SideBarItem
                key={item.name}
                name={item.name}
                subItems={item.subItems}
                isOpen={openMenu === item.name}
                onToggle={() => handleToggle(item.name)}
            />
            ))}
        </ul>
    </aside>
  );
}
