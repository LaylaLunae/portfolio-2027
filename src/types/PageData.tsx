import type { ReactElement } from "react"

interface PageData {
    path: string,
    name: string,
    page: ReactElement,
    navbar: boolean
}

export type { PageData }