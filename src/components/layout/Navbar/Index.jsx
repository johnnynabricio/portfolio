// → isNavScrolled, setNavScrolled, isMenuOpen, toggleMenu
// import tailwind from 'tailwindcss/tailwind.css'
import { Menu } from './Menu'
import ButtonMenu from '../../ui/BottonMenu'
import usePortfolioStore from '../../../store/usePortfolioStore';
function Navbar() {
    const { isMenuOpen } = usePortfolioStore();

    return (
        <>
            <div className="fixed inset-x-0 top-0   bg-transparent backdrop-blur-sm h-16 p-4 ">
                <div className="flex items-center justify-between h-full">

                <img
                    src="../../assets/hero.png"
                    alt="logo"
                    className="h-10 w-10 rounded-xl object-cover"
                />

                {!isMenuOpen && (
                    <div className="flex items-center">
                        <ButtonMenu />
                    </div>
                )}
                </div>
            </div>
            <Menu/> 
        </>
    )
}
export default Navbar
