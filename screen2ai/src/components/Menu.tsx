import { useId, useRef, useState, useEffect } from 'react'
import { Container } from './Container'
import clsx from 'clsx'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { AnimatePresence,  } from 'framer-motion'
import { Link } from "react-router-dom"
// --- Icons ---
function XIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="m5.636 4.223 14.142 14.142-1.414 1.414L4.222 5.637z" />
      <path d="M4.222 18.363 18.364 4.22l1.414 1.414L5.636 19.777z" />
    </svg>
  )
}

function MenuIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M2 6h20v2H2zM2 16h20v2H2z" />
    </svg>
  )
}

// --- Header Button ---
function Header({
  panelId,
  icon: Icon,
  expanded,
  onToggle,
  toggleRef,
  invert = false,
}: {
  panelId: string
  icon: React.ComponentType<{ className?: string }>
  expanded: boolean
  onToggle: () => void
  toggleRef: React.RefObject<HTMLButtonElement | null>
  invert?: boolean
}) {
  return (
    <Container>
      <div className="flex items-center justify-end ">
        <button
          ref={toggleRef}
          type="button"
          onClick={onToggle}
          aria-expanded={expanded ? 'true' : 'false'}
          aria-controls={panelId}
          className={clsx(
            'group -m-2.5 rounded-full p-2.5 transition',
            invert ? 'hover:bg-white/10' : 'hover:bg-neutral-950/10',
          )}
          aria-label="Toggle navigation"
        >
          <Icon
            className={clsx(
              'h-6 w-6',
              invert
                ? 'fill-white group-hover:fill-neutral-200'
                : 'fill-white group-hover:fill-neutral-200',
            )}
          />
        </button>
      </div>
    </Container>
  )
}

// --- Navigation Menu ---
function NavigationRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="even:mt-px sm:bg-[#303030]">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2">{children}</div>
      </Container>
    </div>
  )
}

function NavigationItem({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link 
    to={href}
      className="group relative isolate -mx-6 bg-[#303030] px-6 py-10 even:mt-px sm:mx-0 sm:px-0 sm:py-16 sm:odd:pr-16 sm:even:mt-0 sm:even:border-l sm:even:border-[#303030] sm:even:pl-16"
    >
      {children}
      <span className="absolute inset-y-0 -z-10 w-screen bg-[#303030] opacity-0 transition group-odd:right-0 group-even:left-0 group-hover:opacity-100" />
      </Link>
  )
}

function Navigation() {
  return (
    <nav className="mt-px font-sans text-5xl font-medium tracking-tight text-white">
      <NavigationRow>
        <NavigationItem href="/addKey">AddKey</NavigationItem>
        <NavigationItem href="/about">About Us</NavigationItem>
      </NavigationRow>
      <NavigationRow>
        <NavigationItem href="/process">Our Process</NavigationItem>
        <NavigationItem href="/blog">Blog</NavigationItem>
      </NavigationRow>
    </nav>
  )
}

export function RootLayoutMinimal({ children }: { children: React.ReactNode }) {
    const panelId = useId()
    const [expanded, setExpanded] = useState(false)
    const [isTransitioning, setIsTransitioning] = useState(false)
    const openRef = useRef<HTMLButtonElement>(null)
    const closeRef = useRef<HTMLButtonElement>(null)
    const shouldReduceMotion = useReducedMotion()
  
    useEffect(() => {
      function handleClick(event: MouseEvent) {
        if (
          event.target instanceof HTMLElement &&
          event.target.closest('a')?.href === window.location.href
        ) {
          setExpanded(false)
          setIsTransitioning(false)
        }
      }
  
      window.addEventListener('click', handleClick)
      return () => window.removeEventListener('click', handleClick)
    }, [])
  
    return (
      <MotionConfig
        transition={
          shouldReduceMotion || !isTransitioning ? { duration: 10 } : undefined
        }
      >
        <header>
            
        <div className="absolute top-11 left-10">
  <img src="/logo.png" alt="Logo" className="h-10 w-10" />
</div>


          <div className="absolute top-0 left-0 right-0 z-40 pt-14">
            <Header
              panelId={panelId}
              icon={MenuIcon}
              toggleRef={openRef}
              expanded={expanded}
              onToggle={() => {
                setIsTransitioning(true)
                setExpanded(true)
                setTimeout(() =>
                  closeRef.current?.focus({ preventScroll: true }),
                )
              }}
            />
          </div>
              
          <AnimatePresence>
  {expanded && (
    <motion.div
      key="nav"
      id={panelId}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      layout
      className="fixed top-0 left-0 w-full h-screen z-[9999] overflow-auto bg-[#303030] pt-2"
    >
      <div className="pt-14 pb-16">
        <Header
          invert
          panelId={panelId}
          icon={XIcon}
          toggleRef={closeRef}
          expanded={expanded}
          onToggle={() => {
            setIsTransitioning(true)
            setExpanded(false)
            setTimeout(() =>
              openRef.current?.focus({ preventScroll: true }),
            )
          }}
        />
      </div>
      <Navigation />
    </motion.div>
  )}
</AnimatePresence>
        </header>
        {/* Aquí se renderiza tu contenido */}
        <div className="pt-20">
          {children}
        </div>
      </MotionConfig>
      
    )
  }
