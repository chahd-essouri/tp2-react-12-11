import {Link, NavLink} from "react-router-dom";
import style from "./Header.module.css";

function Header(){
    return( 
    < header className={style.header}>
    <h1>  Travel Agency</h1>
    <nav className={style.nav}>
    <NavLink to="/"className={({isActive}) => isActive ? style.active : ''} > 
    Accueil </NavLink>
    <NavLink to="/destinations"className={({isActive}) => isActive ? style.active : ''} >
    Destination </NavLink>
    <NavLink to="/Login"className={({isActive}) => isActive ? style.active : ''} >
    Login </NavLink>
    <NavLink to="/Apropos"className={({isActive}) => isActive ? style.active : ''} >
    Apropos </NavLink>
    
    </nav>

    <Link to="/Reservation"className={style.reserve} >
    ✈ Reserver maintenant! </Link>
    </header>
    );

}export default Header;