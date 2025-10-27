import { Link } from "react-router-dom";

export default function SideBarItem(props) {

    return (
        <li>
            <button onClick={props.onToggle} className='menu-btn'>{props.name}</button>
            {props.isOpen && props.subItems && (
                <ul className='submenu'>
                    {props.subItems.map((sub) => (
                        <li key={sub.path}>
                            <Link to={sub.path}>{sub.label}</Link>
                        </li>
                    ))}
                </ul>
            )}
        </li>
    )
}