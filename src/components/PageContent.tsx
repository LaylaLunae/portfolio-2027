import type { ReactNode } from 'react';


interface PageContentProps {
    children: ReactNode;
    className?: string;
}

function PageContent({ children, className = "" }: PageContentProps) {
    return (
        <div
            className={`
                relative
                h-full
                pt-20
                px-10
                w-full
                ${className}
            `}
        >
            {children}
        </div>
    );
}

export default PageContent;
