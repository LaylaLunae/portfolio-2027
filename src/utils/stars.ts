export type Star = {
    x: number; // position x of the star
    y: number; // position y of the star
    size: number; // size of the star
};

export type GenerateStarsOptions = {
    count: number; // number of stars to generate
    min_size: number; // minimum size of the stars
    max_size: number; // maximum size of the stars
    margin: number; // margin to avoid placing stars too close to each other
    max_attempts?: number; // optional, limit of attempts
};

// Generate a random size between min and max
function randomSizeBetween(min: number, max: number): number {
    return min + Math.random() * (max - min);
}

// Create a star with random position and size
function createStarCandidate(minSize: number, maxSize: number): Star {
    return {
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: randomSizeBetween(minSize, maxSize),
    };
}

// Check the distance between a candidate star and a existing star
function distanceBetween(a: Star, b: Star): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
}

// Check if the candidate star overlaps with any existing stars
function isOverlapping(candidate: Star, stars: Star[], margin: number): boolean {
    for (const star of stars) {
        const radiusA = candidate.size / 2;
        const radiusB = star.size / 2;
        const distance = distanceBetween(candidate, star);

        if (distance < radiusA + radiusB + margin) {
            return true;
        }
    }
    return false;
}

// Main function to generate stars based on the provided options
export function generateStars(options: GenerateStarsOptions): Star[] {
    const { count, min_size, max_size, margin, max_attempts = 500 } = options;
    const stars: Star[] = [];
    let attempts = 0;

    while (stars.length < count && attempts < max_attempts) {
        const candidate = createStarCandidate(min_size, max_size);

        if (!isOverlapping(candidate, stars, margin)) {
            stars.push(candidate);
        }

        attempts += 1;
    }

    return stars;
}