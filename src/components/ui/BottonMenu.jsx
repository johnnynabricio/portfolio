import usePortfolioStore from "../../store/usePortfolioStore";

export default function ButtonMenu() {
  const { isMenuOpen, toggleMenu } = usePortfolioStore();
const menuIcons = <svg xmlns="http://www.w3.org/2000/svg" width="full" height="full" viewBox="0 0 24 24"><path fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 6h10M4 12h16M7 12h13M7 18h10"/></svg>

const crossIcons= <svg xmlns="http://www.w3.org/2000/svg" width="full" height="30" viewBox="0 0 15 15"><path fill="rgba(150,25,25,1)" d="M3.64 2.27L7.5 6.13l3.84-3.84A.92.92 0 0 1 12 2a1 1 0 0 1 1 1a.9.9 0 0 1-.27.66L8.84 7.5l3.89 3.89A.9.9 0 0 1 13 12a1 1 0 0 1-1 1a.92.92 0 0 1-.69-.27L7.5 8.87l-3.85 3.85A.92.92 0 0 1 3 13a1 1 0 0 1-1-1a.9.9 0 0 1 .27-.66L6.16 7.5L2.27 3.61A.9.9 0 0 1 2 3a1 1 0 0 1 1-1c.24.003.47.1.64.27Z"/></svg>
    
  return (
    <button
      className={`bg-transparent text-xl w-20 h-10 hover:bg-red-6 transition-colors duration-300 `}

      onClick={toggleMenu}
    >
      {isMenuOpen ? crossIcons : menuIcons}
    </button>
  )
}