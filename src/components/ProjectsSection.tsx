import React from 'react';

// Image type
interface ImageData {
    src: string;  // path
    alt: string;  // alternative text
    position: string;
    size: string;
    zIndex: number;  // index for layering
}

// Text type
interface TextData {
    text: string;
    color: string;
    position: string;
    size: string;
    zIndex: number;  // index for layering
}


// Container for button
interface ProjectSectionProps {
    text: TextData;
    principal_image: ImageData;
    clouds: ImageData[];
}

// Component for button desing
const ProjectsSection: React.FC<ProjectSectionProps> = ({ text, principal_image, clouds }) => {
    return (
        <div className={`absolute ${principal_image.position}`}>
            <div className="relative">
                {/* Principal image */}
                <img
                    src={principal_image.src}
                    alt={principal_image.alt}
                    className={`relative block object-contain ${principal_image.size}`}
                    style={{
                        zIndex: principal_image.zIndex,
                    }}
                />

                {/* Text */}
                <h2
                    className={`absolute ${text.size} ${text.position} m-0 font-quattrocento leading-none whitespace-nowrap ${text.color}`}
                    style={{
                        zIndex: text.zIndex,
                    }}
                >
                    {text.text}
                </h2>

                {/* Clouds */}
                {clouds.map((cloud, index) => (
                    <img
                        key={index}
                        src={cloud.src}
                        alt={cloud.alt}
                        className={`absolute object-contain ${cloud.position} ${cloud.size}`}
                        style={{
                            zIndex: cloud.zIndex,
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProjectsSection;