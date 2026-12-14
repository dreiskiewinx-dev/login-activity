function LogoMark({ className = '' }) {
  return (
    <span className={`logo-mark ${className}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M29.5 7.5 20 2 7 9.5v9l13 7.5 6-3.5-13-7.5v-2L20 9l9.5 5.5v-7Z" fill="currentColor" />
        <path d="M10.5 32.5 20 38l13-7.5v-9l-13-7.5-6 3.5 13 7.5v2L20 31l-9.5-5.5v7Z" fill="currentColor" />
      </svg>
    </span>
  )
}

export default LogoMark
