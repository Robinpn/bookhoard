import { useState } from 'react'
import { Search } from './Search'

export const Nav = () => {
  const [isOpen, setIsOpen] = useState(false)
  const MobileMenu = () => {
    return (
      <div className="w-full border-[var(--line)] bg-[var(--header-bg)] flex flex-col justify-between items-center absolute left-0 top-full">
        <p>Link1</p>
        <p className="m-2">Link2</p>
        <p>Link3</p>
      </div>
    )
  }
  return (
    <div className="w-full min-h-20 flex flex-row justify-between items-center relative">
      <div className="h-10 w-10 rounded-full bg-amber-400"></div>
      <Search />
      {isOpen ? <MobileMenu /> : <></>}
      {/* Hamburger */}
      <div
        role="button"
        tabIndex={0} // help keyboard to focus on it
        aria-label="navigation button on mobile device"
        className="flex flex-col items-center w-auto h-auto md:hidden"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="w-6 h-1 rounded-md bg-white"></span>
        <span className="w-6 h-1 rounded-md bg-white m-2"></span>
        <span className="w-6 h-1 rounded-md bg-white"></span>
      </div>
      {/* big-screen nav */}
      <div className="hidden md:flex flex-row justify-between">
        <p>link 1</p>
        <p className="pl-1 pr-1">link 2</p>
        <p>link 3</p>
      </div>
    </div>
  )
}
