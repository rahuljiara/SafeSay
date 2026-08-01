import { SendHorizontal, ImagePlus } from "lucide-react";
import { useContext, useState } from "react";
import { ChatContext } from "../../../context/ChatContext";
import toast from "react-hot-toast";

const ChatInput = () => {
    const { sendMessage } = useContext(ChatContext);
    const [selectedImage, setSelectedImage] = useState(null);
    const [inputMsg, setInputMsg] = useState("");

    const handleSend = async (e) => {
        e.preventDefault();

        if (!inputMsg.trim() && !selectedImage) return;

        let image = null;

        if (selectedImage) {
            image = await new Promise((resolve) => {
                const reader = new FileReader();

                reader.onloadend = () => resolve(reader.result);

                reader.readAsDataURL(selectedImage);
            });
        }

        await sendMessage({
            text: inputMsg.trim(),
            mediaUrl: image,
        });

        setInputMsg("");
        setSelectedImage(null);
    };

    // Handle image selection only
    const handleSendImage = (e) => {
        const file = e.target.files[0];

        if (!file || !file.type.startsWith("image/")) {
            toast.error("Select image file.");
            return;
        }

        setSelectedImage(file);
        e.target.value = "";
    };

    return (
        <div className="shrink-0 border-t border-gray-200 bg-white p-3 md:p-4">
            <form
                className="rounded-3xl border border-gray-200 bg-white p-3 shadow-sm"
                onSubmit={handleSend}
            >
                {/* Image Preview */}
                {selectedImage && (
                    <div className="relative mb-3 inline-block">
                        <img
                            src={URL.createObjectURL(selectedImage)}
                            alt="Preview"
                            className="h-28 w-28 rounded-2xl border object-cover"
                        />

                        <button
                            type="button"
                            onClick={() => setSelectedImage(null)}
                            className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-white shadow hover:bg-red-600"
                        >
                            ✕
                        </button>
                    </div>
                )}

                <div className="flex items-center gap-3">
                    <label
                        htmlFor="image"
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100"
                    >
                        <ImagePlus size={22} />
                    </label>

                    <input
                        id="image"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleSendImage}
                    />

                    <input
                        type="text"
                        placeholder="Type a secure message..."
                        className="flex-1 rounded-full bg-gray-100 px-5 py-3 text-sm outline-none transition focus:bg-white focus:ring-2 focus:ring-[#5C6BFF]"
                        value={inputMsg}
                        onChange={(e) => setInputMsg(e.target.value)}
                    />

                    <button
                        type="submit"
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#5C6BFF] text-white transition hover:bg-[#4F5DF2]"
                    >
                        <SendHorizontal size={18} />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ChatInput;