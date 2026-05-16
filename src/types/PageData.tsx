import type { ReactElement } from "react"

interface PageData {
    id: number,
    path: string,
    name: string,
    page: ReactElement,
    navbar: boolean
}

export type { PageData }