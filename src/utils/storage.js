export const saveStoredData = (data) => {
    const { image, video, imagePreview, videoPreview, ...persistedData } = data;

    localStorage.setItem("info", JSON.stringify(persistedData))

    const expires = new Date()
    expires.setDate(expires.getDate() + 3)

    document.cookie = `info=${encodeURIComponent(
        JSON.stringify(persistedData)
    )}; expires=${expires.toUTCString()}; path=/`
}

export const loadStoredData = () => {
    const local = localStorage.getItem("info");
    if (local) return JSON.parse(local);

    const cookie = document.cookie
        .split("; ")
        .find((row) => row.startsWith("info"));

    if (cookie) {
        return JSON.parse(decodeURIComponent(cookie.split("=")[1]));
    }

    return {
        name: "",
        title: "",
        message: "",
        image: null,
        video: null,
        color: "",
        option: [],
        country: "",
        date: "",
    };
};
