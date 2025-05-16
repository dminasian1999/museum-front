// ImageUploadMultiple.jsx
// A prettier, multi-file image uploader with Tailwind CSS styling and previews

import React, {useState} from 'react';
import axios from 'axios';

const ImageUploadMultiple = ({onUpload}: any) => {
    const [files, setFiles] = useState([]);
    const [uploading, setUploading] = useState(false);

    // Handle file selection (multiple)
    const handleChange = (e: any) => {
        const selected: any = Array.from(e.target.files);
        setFiles(selected);
    };

    // Upload each selected file to the server, collect URLs
    const handleUpload = async () => {
        if (files.length === 0) return;
        setUploading(true);

        try {
            const urls = [];
            for (const file of files) {
                const formData = new FormData();
                formData.append('file', file);

                const {data} = await axios.post(
                    '/api/upload',
                    formData,
                    {headers: {'Content-Type': 'multipart/form-data'}}
                );

                urls.push(data.url);
            }

            // Pass array of URLs back to parent
            onUpload(urls);
            // Clear selection
            setFiles([]);
        } catch (error) {
            console.error(error);
            alert('Upload failed');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="p-4 bg-white rounded-2xl shadow-lg">
            <label className="block mb-2 text-sm font-medium text-gray-700">
                Select images to upload
            </label>
            <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleChange}
                className="block w-full text-sm text-gray-500 file:
          file:mr-4 file:py-2 file:px-4
          file:rounded-xl file:border-0
          file:text-sm file:font-semibold
          file:bg-salmon file:text-white
          hover:file:bg-opacity-90
          focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-salmon"
            />

            {files.length > 0 && (
                <div className="grid grid-cols-3 gap-4 mt-4">
                    {files.map((file) => (
                        <div key={file} className="relative">
                            <img
                                src={URL.createObjectURL(file)}
                                alt={file}
                                className="w-full h-32 object-cover rounded-xl shadow-md"
                            />
                            <span className="absolute top-1 right-1 bg-white rounded-full p-1 shadow">
                🗑️
              </span>
                        </div>
                    ))}
                </div>
            )}

            <button
                onClick={handleUpload}
                disabled={files.length === 0 || uploading}
                className="mt-4 w-full py-2 text-white rounded-2xl shadow
          bg-salmon hover:bg-opacity-90 focus:outline-none focus:ring-2
          focus:ring-offset-2 focus:ring-salmon disabled:opacity-50"
            >
                {uploading
                    ? 'Uploading...'
                    : `Upload ${files.length} Image${files.length > 1 ? 's' : ''}`}
            </button>
        </div>
    );
}
export default ImageUploadMultiple;
