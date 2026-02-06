import './style.css'
import bootstrapLogo from '../assets/react.svg'

function Header({title}) {
    return (
        
        <nav className='navbar'>
            <div className='nav-left'>
                <img src={bootstrapLogo} alt="Bootstrap Logo" />
                <p>{title}</p>
            </div>
            <div className='nav-right'>
                <p>Home</p>
                <p>About</p>
                <p>Contact</p>
            </div>
        </nav>
    )
}

export default Header