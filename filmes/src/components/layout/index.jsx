import './style.css'
import logo from '../../assets/images/logo.png'

export const Header = () => {
    return(
        <header>
            <img src={logo} alt="" />

            <a href="" className='btn-primary'>Login</a>

        </header>
    )
}