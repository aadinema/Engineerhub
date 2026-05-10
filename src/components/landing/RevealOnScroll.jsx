import { useEffect, useRef, useState } from 'react'

const RevealOnScroll = ({ children, delayClass = '' }) => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const target = sectionRef.current
    if (!target) return

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={sectionRef}
      className={`transition-all duration-700 will-change-transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${delayClass}`}
    >
      {children}
    </div>
  )
}

export default RevealOnScroll
