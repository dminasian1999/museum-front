import React, {useState} from "react";

interface ImageUploadProps {
    gallery: string[];
    onChange: (newGallery: string[]) => void;
}

/**
 * Drag & Drop or Click to upload images.
 * Displays a grid of previews with a delete button for each.
 */
const ImageUpload: React.FC<ImageUploadProps> = ({gallery, onChange}) => {
    const [hover, setHover] = useState(false);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newImages = Array.from(e.target.files).map((file) =>
                URL.createObjectURL(file)
            );
            onChange([...gallery, ...newImages]);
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
                    style={{display: "none"}}
                    onChange={handleFileUpload}
                />
                <span className="fw-bold">
          Drag &amp; Drop or <u>Click</u> to Upload
        </span>
            </label>

            {/* Image previews */}
            {gallery.length > 0 && (
                <div className="mt-3 d-flex flex-wrap gap-2 justify-content-center">
                    {gallery.map((img, idx) => (
                        <div key={idx} className="position-relative">
                            <img
                                src={img}
                                alt={`Preview ${idx}`}
                                className="rounded shadow-sm"
                                style={{width: "100px", height: "100px", objectFit: "cover"}}
                            />
                            <button
                                className="btn btn-danger btn-sm position-absolute top-0 end-0"
                                onClick={() => onChange(gallery.filter((_, i) => i !== idx))}
                                style={{fontSize: "12px", padding: "2px 6px"}}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ImageUpload;
