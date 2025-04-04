import React, {useState} from "react";

interface ImageUploadProps {
    galleryUrls: string[];         // existing S3 URLs
    galleryFiles: File[];          // new files
    onRemoveUrl: (url: string) => void;
    onChangeFiles: (files: File[]) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
                                                     galleryUrls,
                                                     galleryFiles,
                                                     onRemoveUrl,
                                                     onChangeFiles,
                                                 }) => {
    const [hover, setHover] = useState(false);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            onChangeFiles([...galleryFiles, ...files]);
        }
    };

    const removeFile = (index: number) => {
        const updated = [...galleryFiles];
        updated.splice(index, 1);
        onChangeFiles(updated);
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
                <input type="file" multiple hidden onChange={handleFileUpload}/>
                <span className="fw-bold">
          Drag & Drop or <u>Click</u> to Upload
        </span>
            </label>

            <div className="mt-3 d-flex flex-wrap gap-2 justify-content-center">
                {/* Existing URLs */}
                {galleryUrls.map((img, idx) => (
                    <div key={`url-${idx}`} className="position-relative">
                        <img
                            src={img}
                            alt={`Uploaded ${idx}`}
                            className="rounded shadow-sm"
                            style={{width: "100px", height: "100px", objectFit: "cover"}}
                        />
                        <button
                            className="btn btn-danger btn-sm position-absolute top-0 end-0"
                            onClick={() => onRemoveUrl(img)}
                            style={{fontSize: "12px", padding: "2px 6px"}}
                        >
                            ×
                        </button>
                    </div>
                ))}

                {/* New files */}
                {galleryFiles.map((file, idx) => (
                    <div key={`file-${idx}`} className="position-relative">
                        <img
                            src={URL.createObjectURL(file)}
                            alt={`New ${idx}`}
                            className="rounded shadow-sm"
                            style={{width: "100px", height: "100px", objectFit: "cover"}}
                        />
                        <button
                            className="btn btn-danger btn-sm position-absolute top-0 end-0"
                            onClick={() => removeFile(idx)}
                            style={{fontSize: "12px", padding: "2px 6px"}}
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
