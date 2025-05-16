import React, {useContext, useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {addPost, getPostById, updatePost} from "../../features/api/postActions";
import {useAppSelector} from "../../app/hooks";
import {MuzContext} from "../../utils/context";
import {allMaterials, baseUrlBlog, categories, defaultPic} from "../../utils/constants";
import {PostT} from "../../utils/types";
import ImageUpload from "./ImageUpload";
import PostField from "./PostField";
import CustomMultiSelect from "./CustomMultiSelect";

const PostEdit: React.FC = () => {
    const {id = ""} = useParams();
    const navigate = useNavigate();
    const {setIsEditing} = useContext(MuzContext);
    const user = useAppSelector((state) => state.user.profile);
    const token = useAppSelector((state) => state.token);

    const [post, setPost] = useState({category: categories[0].cat} as PostT);
    const [materials, setMaterials] = useState<string[]>([]);
    const [existingGallery, setExistingGallery] = useState<string[]>([]);
    const [newGalleryFiles, setNewGalleryFiles] = useState<File[]>([]);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (id) {
            const fetchPost = async () => {
                try {
                    setLoading(true);
                    const data = await getPostById(id);
                    setPost(data);
                    setMaterials(data.materials || []);
                    setExistingGallery(data.gallery);
                } catch (error) {
                    setErrorMessage("Error fetching post data.");
                } finally {
                    setLoading(false);
                }
            };
            fetchPost();
        }
        return () => setIsEditing(false);
    }, [id, setIsEditing]);

    const handlePostChange = (key: string, value: any) => {
        setPost((prev) => ({...prev, [key]: value}));
    };

    // const uploadFilesToS3 = async (files: File[]): Promise<string[]> => {
    //     const formData = new FormData();
    //     files.forEach(file => formData.append("files", file));
    //
    //     const response = await fetch(`${baseUrlBlog}/post/file/upload`, {
    //         method: "POST",
    //         body: formData,
    //         headers: {
    //             Authorization: token,
    //         },
    //     });
    //
    //     if (!response.ok) {
    //         throw new Error("File upload failed");
    //     }
    //
    //     return await response.json();
    // };
    const uploadFilesToS3 = async (file: File) => {
        const formData = new FormData();
        formData.append("files", file);

        const response = await fetch(`${baseUrlBlog}/post/file/upload`, {
            method: "POST",
            body: formData,
            headers: {
                Authorization: token,
            },
        });

        if (!response.ok) {
            throw new Error("File upload failed");
        }

        return await response.json();
    };

    const handleSubmit = async (e: React.FormEvent | React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        try {
            setLoading(true);

            let uploadedUrls: string[] = [];
            for (const value of newGalleryFiles) {
                const res = await uploadFilesToS3(value)
                uploadedUrls.push(res)
            }
            // if (newGalleryFiles.length > 0) {
            //     uploadedUrls = await uploadFilesToS3(newGalleryFiles);
            // }

            const fullPost: PostT = {
                ...post,
                gallery: [...existingGallery, ...uploadedUrls],
                materials,
            };

            if (id) {
                await updatePost(user.login, token, fullPost);
                navigate(-1);
            } else {
                await addPost(user.login, token, fullPost);
                navigate("/profile");
            }

            setIsEditing(false);
        } catch (error) {
            setErrorMessage("Failed to save post. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="post-details">
            <div className="position-relative mb-5" style={{boxShadow: "0 2px 8px rgba(0,0,0,0.3)"}}>
                <img src={defaultPic} alt="Header" className="w-100" style={{height: "200px", objectFit: "cover"}}/>
                <div className="position-absolute top-0 start-0 w-100 h-100"
                     style={{background: "linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.8))"}}/>
                <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
                    <h1 className="display-4 fw-bold mb-2">{id ? "Edit Post" : "Create a New Post"}</h1>
                    <p className="lead mb-3">Provide the necessary information to publish your content.</p>
                    <button className="btn btn-primary btn-lg me-3" onClick={handleSubmit}>Save Post</button>
                    <button className="btn btn-outline-light btn-lg" onClick={() => navigate(-1)}>Cancel</button>
                </div>
            </div>

            <div className="container mb-5">
                {errorMessage && <div className="alert alert-danger text-center">{errorMessage}</div>}
                {loading ? (
                    <p className="text-center">Loading...</p>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <PostField
                            label="Title"
                            value={post.title || ""}
                            placeholder="Enter the title..."
                            helpText="Example: 'Beautiful Vintage Vase'"
                            onChange={(_label, value) => handlePostChange("title", value)}
                        />
                        <PostField
                            label="Description"
                            value={post.description || ""}
                            textarea
                            placeholder="Write a detailed description..."
                            helpText="Include interesting info about this item."
                            onChange={(_label, value) => handlePostChange("description", value)}
                        />
                        <PostField
                            label="Category"
                            value={post.category || ""}
                            options={categories.map((c) => c.cat)}
                            onChange={(_label, value) => handlePostChange("category", value)}
                        />
                        <PostField
                            label="Creator"
                            value={post.creator || ""}
                            placeholder="Creator's name..."
                            onChange={(_label, value) => handlePostChange("creator", value)}
                        />
                        <PostField
                            label="Shape"
                            value={post.shape || ""}
                            placeholder="Shape or form..."
                            onChange={(_label, value) => handlePostChange("shape", value)}
                        />
                        <PostField
                            label="Provenance"
                            value={post.provenance || ""}
                            placeholder="Where does it come from?"
                            helpText="Any historical ownership or location data."
                            onChange={(_label, value) => handlePostChange("provenance", value)}
                        />
                        <PostField
                            label="Dimensions"
                            value={post.dimensions || ""}
                            placeholder="e.g., 10x20 cm"
                            onChange={(_label, value) => handlePostChange("dimensions", value)}
                        />
                        <div className="mb-3">
                            <label className="form-label fw-bold">Date Range</label>
                            <div className="d-flex gap-2">
                                <input
                                    type="date"
                                    className="form-control"
                                    value={post.dateFrom || ""}
                                    onChange={(e) => handlePostChange("dateFrom", e.target.value)}
                                />
                                <input
                                    type="date"
                                    className="form-control"
                                    value={post.dateTo || ""}
                                    onChange={(e) => handlePostChange("dateTo", e.target.value)}
                                />
                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="Century"
                                    value={post.century || 0}
                                    onChange={(e) => handlePostChange("century", e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-bold">Materials</label>
                            <CustomMultiSelect
                                value={materials}
                                onChange={(selected: string[]) => {
                                    setMaterials(selected);
                                    handlePostChange("materials", selected);
                                }}
                                options={allMaterials}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-bold">Gallery</label>
                            <ImageUpload
                                galleryUrls={existingGallery}
                                galleryFiles={newGalleryFiles}
                                onRemoveUrl={(url) => setExistingGallery(prev => prev.filter(u => u !== url))}
                                onChangeFiles={(files) => setNewGalleryFiles(files)}
                            />
                        </div>
                        <div className="text-center mt-5">
                            <button type="submit" className="btn btn-success btn-lg px-4 py-2">
                                Save Post
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </section>
    );
};

export default PostEdit;
