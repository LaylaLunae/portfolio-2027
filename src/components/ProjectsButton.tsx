import React from 'react';
import { useNavigate } from 'react-router-dom';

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
interface ProjectsButtonProps {
    text: TextData;
    principal_image: ImageData;
    clouds: ImageData[];
    to: string;
}

const ProjectsButton: React.FC<ProjectsButtonProps> = ({ text, principal_image, clouds, to }) => {
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate(to)}
            className={`
                bg-transparent border-none p-0 cursor-pointer text-left focus:outline-none block
                absolute ${principal_image.position}
                opacity-85
                transition-all duration-300 ease-in-out
                hover:opacity-100
                hover:-translate-y-3
                hover:drop-shadow-[0_20px_15px_rgba(0,0,0,0.5)]
                group
            `}
            style={{
                zIndex: principal_image.zIndex,
            }}
        >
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
                    className={`absolute ${text.size} ${text.position} m-0 font-quattrocento leading-none whitespace-nowrap ${text.color}
                        transition-all duration-300 ease-in-out
                        group-hover:drop-shadow-[0_8px_8px_rgba(0,0,0,0.5)]
                        `}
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
        </button>
    );
};

export default ProjectsButton;