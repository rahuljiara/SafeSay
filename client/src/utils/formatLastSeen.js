const formatLastSeen = (lastSeen) => {
    if (!lastSeen) return "Unknown";

    const date = new Date(lastSeen);

    if (isNaN(date.getTime())) return "Unknown";

    const now = new Date();

    const diff = now.getTime() - date.getTime();

    const minute = 60 * 1000;
    const hour = 60 * minute;

    if (diff < minute) {
        return "Just now";
    }

    if (diff < hour) {
        const mins = Math.floor(diff / minute);
        return `${mins} minute${mins === 1 ? "" : "s"} ago`;
    }

    if (diff < 24 * hour) {
        const hours = Math.floor(diff / hour);
        return `${hours} hour${hours === 1 ? "" : "s"} ago`;
    }

    // Yesterday
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);

    if (
        date.getDate() === yesterday.getDate() &&
        date.getMonth() === yesterday.getMonth() &&
        date.getFullYear() === yesterday.getFullYear()
    ) {
        return `Yesterday at ${date.toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
        })}`;
    }

    // Same year
    if (date.getFullYear() === now.getFullYear()) {
        return `${date.toLocaleString("default", {
            month: "short",
        })} ${date.getDate()}`;
    }

    // Different year
    return `${date.getDate()} ${date.toLocaleString("default", {
        month: "short",
    })} ${date.getFullYear()}`;
};

export default formatLastSeen;