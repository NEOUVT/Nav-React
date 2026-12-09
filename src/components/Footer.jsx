import { Link } from 'react-router-dom';
export default function Footer(){return <footer><strong>DigitalGrow.</strong><p>Digital marketing services · <Link to="/contact">Contact us</Link></p><small>© {new Date().getFullYear()} DigitalGrow.</small></footer>}
