import { create } from 'zustand'

const usePortfolioStore = create((set) => ({
  // Filtre actif sur la page projets
  activeFilter: 'Tous',
  setActiveFilter: (filter) => set({ activeFilter: filter }),

  // Menu mobile ouvert/fermé
  isMenuOpen: false,
  setMenuOpen: (value) => set({ isMenuOpen: value }),
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),

  // Navbar scrollée (style change)
  isNavScrolled: false,
  setNavScrolled: (value) => set({ isNavScrolled: value }),
}))

export default usePortfolioStore