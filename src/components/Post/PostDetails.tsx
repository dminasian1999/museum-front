import React, { useContext, useEffect, useState } from "react";
import { NewPostT, PostT } from "../../utils/types";
import { allMaterials, categories, defaultPic } from "../../utils/constants";
import { useAppSelector } from "../../app/hooks";
import { useNavigate, useParams } from "react-router-dom";
import { addPost, getPostById, updatePost } from "../../features/api/postActions";
import { FaPlus, FaTrashAlt } from "react-icons/fa";
import PostField from "./PostField";
import { Checkbox, FormControl, ListItemText, MenuItem, Select, TextField } from "@mui/material";
import { MuzContext } from "../../utils/context";

const PostDetails = () => {
    const { id = "" } = useParams();
    const navigate = useNavigate();
    const { isEditing, setIsEditing } = useContext(MuzContext);
    const user = useAppSelector((state) => state.user.profile);
    const token = useAppSelector((state) => state.token);

    // State for post and related properties
    const [post, setPost] = useState<PostT>({} as PostT);
    const [materials, setMaterials] = useState<string[]>([]);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    // Fetch post data when editing
    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true);
                const data = await getPostById(id);
                setPost(data);
                setMaterials(data.materials || []);
            } catch (error) {
                setErrorMessage("Error fetching post data.");
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchPost();
        return () => setIsEditing(false);
    }, [id, setIsEditing]);

    // General handler for input changes
    const handlePostChange = (key: keyof NewPostT, value: any) => {
        setPost((prev) => ({ ...prev, [key]: value }));
    };

    // Material selection handler
    const handleMaterialChange = (e: any) => {
        const selectedMaterials = e.target.value as string[];
        setMaterials(selectedMaterials);
        handlePostChange("materials", selectedMaterials);
    };

    // Handle file uploads for gallery
    const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newGallery = Array.from(e.target.files).map((file) =>
                URL.createObjectURL(file)
            );
            handlePostChange("gallery", [...post.gallery!, ...newGallery]);
        }
    };

    // Remove a gallery image
    const handleGalleryRemove = (index: number) => {
        handlePostChange(
            "gallery",
            post.gallery?.filter((_, i) => i !== index)
        );
    };

    // Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (id) {
                await updatePost(user.login, token, post);
                navigate(-1);

            } else {
                await addPost(user.login, token, post);
                navigate("/profile");

            }
            setIsEditing(false);
            // navigate(id ? -1 : "/profile");
        } catch (error) {
            setErrorMessage("Failed to save post. Please try again.");
        }
    };

    return (
        <section className="text-center bg-dark text-white">
            {/* Header Section */}
            <div
                className="bg-img pt-4"
                style={{
                    height: "400px",
                    backgroundImage: `url(${defaultPic})`,
                    filter: "brightness(60%)",
                    backgroundSize: "cover",
                }}
            >
                <div className="d-flex justify-content-between align-items-center px-5">
                    <h3>{id ? "Edit Post" : "Create New Post"}</h3>
                    <div>
                        <button className="btn btn-secondary btn-lg" onClick={handleSubmit}>
                            Save Post
                        </button>
                        <button
                            className="btn bg-secondary-subtle ms-2 btn-lg"
                            onClick={() => navigate(-1)}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>

            {/* Form Section */}
            <div className="card shadow bg-secondary-subtle mx-5" style={{ marginTop: "-270px" }}>
                <div className="card-body">
                    {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

                    <div className="p-5">
                        <PostField keyName="Title" value={post.title} onChange={(key, value) => handlePostChange("title", value)} />
                        <PostField
                            keyName="Description"
                            value={post.description}
                            textarea
                            onChange={(key, value) => handlePostChange("description", value)}
                        />
                        <PostField
                            keyName="Category"
                            value={post.category}
                            options={categories.flatMap((c) => c.cat)}
                            onChange={(key, value) => handlePostChange("category", value)}
                        />
                        <PostField keyName="Creator" value={post.creator!} onChange={(key, value) => handlePostChange("creator", value)} />
                        <PostField keyName="Shape" value={post.shape} onChange={(key, value) => handlePostChange("shape", value)} />
                        <PostField
                            keyName="Provenance"
                            value={post.provenance}
                            onChange={(key, value) => handlePostChange("provenance", value)}
                        />
                        <PostField
                            keyName="Dimensions"
                            value={post.dimensions}
                            onChange={(key, value) => handlePostChange("dimensions", value)}
                        />

                        {/* Date Fields */}
                        <div className="row mb-3">
                            <div className="col-md-5 fw-bold">Dates</div>
                            <div className="col-md-7 d-flex align-items-center">
                                <TextField
                                    type="date"
                                    className="m-1"
                                    value={post.dateFrom}
                                    onChange={(e) => handlePostChange("dateFrom", e.target.value)}
                                />
                                <TextField
                                    type="date"
                                    className="m-1"
                                    value={post.dateTo}
                                    onChange={(e) => handlePostChange("dateTo", e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="row mb-3">
                            <div className="col-md-5 fw-bold">Materials</div>
                            <div className="col-md-7 d-flex align-items-center">
                                {/* Materials Selection */}
                                <FormControl fullWidth className="mb-3">
                                    <Select
                                        multiple
                                        value={materials}
                                        onChange={(e)=>{
                                            setMaterials( e.target.value as string[]);
                                            handlePostChange("materials",e.target.value as string[]);
                                        }}
                                        renderValue={(selected) => selected.join(", ") || "No materials selected"}
                                    >
                                        {allMaterials.map((m) => (
                                            <MenuItem key={m} value={m}>
                                                <Checkbox checked={materials.includes(m)} />
                                                <ListItemText primary={m} />
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </div>
                        </div>



                        {/* Gallery Upload */}
                        <div className="mb-3">
                            <h6>Gallery</h6>
                            <button className="btn btn-primary mb-3" onClick={() => document.getElementById("fileInput")?.click()}>
                                <FaPlus /> Add Photos
                            </button>
                            <input type="file" id="fileInput" multiple style={{ display: "none" }} onChange={handleGalleryChange} />
                            <div className="d-flex flex-wrap">
                                {post.gallery?.map((img, index) => (
                                    <div key={index} className="position-relative m-1" style={{ width: "100px", height: "100px" }}>
                                        <img src={img} alt={`Gallery ${index + 1}`} className="img-thumbnail" style={{ objectFit: "cover" }} />
                                        <button
                                            className="btn btn-danger position-absolute top-0 end-0"
                                            onClick={() => handleGalleryRemove(index)}
                                        >
                                            <FaTrashAlt />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PostDetails;
