import { useCallback, useEffect, useState } from "react"
import { Button } from "react-bootstrap"

type Theme = "light" | "dark"

const STORAGE_KEY = "newsapp-theme"

const getInitialTheme = (): Theme => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === "light" || saved === "dark") return saved
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

const ThemeToggle = () => {
    const [theme, setTheme] = useState<Theme>(getInitialTheme)

    const applyTheme = useCallback((t: Theme) => {
        document.documentElement.setAttribute("data-bs-theme", t)
        localStorage.setItem(STORAGE_KEY, t)
    }, [])

    useEffect(() => {
        applyTheme(theme)
    }, [theme, applyTheme])

    const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"))

    return (
        <Button
            variant="outline-light"
            size="sm"
            onClick={toggle}
            title={theme === "light" ? "Passa al tema scuro" : "Passa al tema chiaro"}
            aria-label="Cambia tema"
        >
            {theme === "light" ? "🌙" : "☀️"}
        </Button>
    )
}

export default ThemeToggle