import React, {useState} from "react";
import {baseUrlBlog} from "../../utils/constants";
import {useAppSelector} from "../../app/hooks";

interface ImageUploadProps {
    galleryUrls: string[]; // existing S3 URLs
    galleryFiles: File[]; // new files
    onRemoveUrl: (url: string) => void;
    onChangeFiles: (files: File[]) => void;
}

// Helper function to extract file name from S3 URL.
// const extractFileName = (url: string): string => {
//     return url.split('/').pop();
//
// };

const ImageUpload: React.FC<ImageUploadProps> = ({
                                                     galleryUrls,
                                                     galleryFiles,
                                                     onRemoveUrl,
                                                     onChangeFiles,
                                                 }) => {
    const [hover, setHover] = useState(false);
    const token = useAppSelector(state => state.token);
    // Replace these with your actual API base URL and token
    // const baseUrlBlog = "https://your-api-url.com";
    // const token = "your-auth-token";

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

    // New function to delete an image from S3 via API
    const handleRemoveUrl = async (url: string) => {
        try {
            const fileName = url.split('/').pop();
            console.log(fileName);
            const response = await fetch(`${baseUrlBlog}/post/file/delete/${fileName}`, {
                method: "DELETE",
                headers: {
                    Authorization: token,
                },
            });
            if (!response.ok) {
                throw new Error("Failed to delete file from S3");
            }
            // Call the parent callback to update state
            onRemoveUrl(url);
        } catch (error) {
            console.error("Error deleting file:", error);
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
                            onClick={() => handleRemoveUrl(img)}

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
