import { Link, NavLink } from 'react-router-dom';
export default function Header(){return <header><Link className="brand" to="/">Digital<span>Grow.</span></Link><nav aria-label="Main navigation"><NavLink to="/" end>Home</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink></nav></header>}
