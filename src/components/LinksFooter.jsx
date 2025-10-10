import './LinksFooter.sass'
import FacebookIcon from '../assets/icons/facebook.svg'
import Twitter from '../assets/icons/twitter.svg'
import Instagram from '../assets/icons/instagram.svg'
import Google from '../assets/icons/google.svg'
import Behance from '../assets/icons/behance.svg'
import Basketball from '../assets/icons/basketball.svg'



export default function LinksFooter() {
    return (
        <section className="icons-sec">
            <a href="" className="icons-sec_a"><img src={FacebookIcon} alt="facebook" /></a>
            <a href="" className="icons-sec_a"><img src={Twitter} alt="twitter" /></a>
            <a href="" className="icons-sec_a"><img src={Instagram} alt="instagram" /></a>
            <a href="" className="icons-sec_a"><img src={Google} alt="google" /></a>
            <a href="" className="icons-sec_a"><img src={Behance} alt="behance" /></a>
            <a href="" className="icons-sec_a"><img src={Basketball} alt="bascetball" /></a>
        </section>
    )
}