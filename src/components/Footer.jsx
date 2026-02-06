import './style.css'

function Footer({title}) {
    return (
        <>
        <footer className='footer'>
            <p>Copyright © {new Date().getFullYear()}. All rights reserved.{title}</p>
        </footer>
        </>
    )
}

export default Footer