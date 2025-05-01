// src/components/ImageUpload.tsx
import React, {useState} from "react";
import {baseUrlBlog} from "../../utils/constants";
import {useAppSelector} from "../../app/hooks";

interface ImageUploadProps {
    galleryUrls: string[];              // current gallery URLs
    onChange: (updatedGallery: string[]) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
                                                     galleryUrls,
                                                     onChange,
                                                 }) => {
    const token = useAppSelector((s) => s.token);
    const [hover, setHover] = useState(false);

    // 1) Upload immediately
    const handleFileUpload = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        if (!e.target.files) return;
        const files = Array.from(e.target.files);
        const formData = new FormData();
        files.forEach((f) => formData.append("files", f));

        try {
            const res = await fetch(`${baseUrlBlog}/post/file/upload`, {
                method: "POST",
                body: formData,
                headers: {Authorization: token},
            });
            if (!res.ok) throw new Error("Upload failed");
            const urls: string[] = await res.json();
            onChange([...galleryUrls, ...urls]);
        } catch (err) {
            console.error(err);
            // TODO: surface an error message if you want
        }
    };

    // 2) Delete immediately
    const handleRemove = async (url: string) => {
        const fileName = url.split("/").pop();
        if (!fileName) return;

        try {
            const res = await fetch(
                `${baseUrlBlog}/post/file/delete/${fileName}`,
                {
                    method: "DELETE",
                    headers: {Authorization: token},
                }
            );
            if (!res.ok) throw new Error("Delete failed");
            onChange(galleryUrls.filter((u) => u !== url));
        } catch (err) {
            console.error(err);
            // TODO: surface an error message if you want
        }
    };

    return (
        <div className="p-3 border rounded bg-light text-center">
            <label
                className="d-block p-4 border border-dashed rounded"
                style={{
                    cursor: "pointer",
                    background: hover ? "#f8f9fa" : "transparent",
                    transition: "background 0.3s",
                }}
                onDragEnter={() => setHover(true)}
                onDragLeave={() => setHover(false)}
            >
                <input
                    type="file"
                    multiple
                    hidden
                    onChange={handleFileUpload}
                />
                <span className="fw-bold">
          Drag & Drop or <u>Click</u> to Upload
        </span>
            </label>

            <div className="mt-3 d-flex flex-wrap gap-2 justify-content-center">
                {galleryUrls.map((url) => (
                    <div
                        key={url}
                        className="position-relative"
                        style={{width: 100, height: 100}}
                    >
                        <img
                            src={url}
                            alt="gallery"
                            className="rounded shadow-sm"
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                            }}
                        />
                        <button
                            className="btn btn-danger btn-sm position-absolute top-0 end-0"
                            style={{fontSize: 12, padding: "2px 6px"}}
                            onClick={() => handleRemove(url)}
                        >
                            ×
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageUpload;
