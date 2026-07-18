import { useState } from "react";
import { User } from "lucide-react";

const Avatar = ({
    src,
    alt = "User",
    size = "w-12 h-12",
    className = "",
}) => {
    const [hasError, setHasError] = useState(!src);

    if (hasError) {
        return (
            <div
                className={`${size} flex items-center justify-center rounded-full bg-gray-100 ${className}`}
            >
                <User className="h-1/2 w-1/2 text-gray-500" />
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className={`${size} rounded-full object-cover ${className}`}
        />
    );
};

export default Avatar;