import type { ReactNode } from 'react';


interface PageContentProps {
    children: ReactNode;
    className?: string;
    topPadding?: string;
}

function PageContent({ children, className = "", topPadding = "6rem" }: PageContentProps) {
    return (
        <div
            className={`
                relative
                h-full
                px-10
                w-full
                ${className}
            `}
            style={{ paddingTop: topPadding }}
        >
            {children}
        </div>
    );
}

export default PageContent;