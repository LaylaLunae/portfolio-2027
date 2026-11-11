import React from 'react';
import { useNavigate } from 'react-router-dom';
import css from './projectsbutton.module.css';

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
                ${css.projectButton}
                relative
                block
                cursor-pointer
                text-left
                ${principal_image.position}
            `}
            style={{
                zIndex: principal_image.zIndex,
            }}
        >
            <div className={`@container relative ${principal_image.size}`}>

                {/* Principal image */}
                <img
                    src={principal_image.src}
                    alt={principal_image.alt}
                    className="relative block object-contain w-full"
                    style={{
                        zIndex: principal_image.zIndex,
                    }}
                />

                {/* Text */}
                <h2
                    className={`absolute
                                ${text.size}
                                ${text.position}
                                leading-none
                                whitespace-nowrap
                                ${text.color}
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