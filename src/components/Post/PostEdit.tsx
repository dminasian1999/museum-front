// src/components/PostEdit.tsx
import React, {useContext, useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {addPost, getPostById, updatePost} from "../../features/api/postActions";
import {useAppSelector} from "../../app/hooks";
import {MuzContext} from "../../utils/context";
import {allMaterials, baseUrlBlog, categories, defaultPic} from "../../utils/constants";
import {PostT} from "../../utils/types";
import PostField from "./PostField";
import CustomMultiSelect from "./CustomMultiSelect";

const PostEdit = () => {
    const {id = ""} = useParams();
    const navigate = useNavigate();
    const {setIsEditing} = useContext(MuzContext);
    const user = useAppSelector((s) => s.user.profile);
    const token = useAppSelector((s) => s.token);

    const [post, setPost] = useState<PostT>({
        category: categories[0].cat,
        gallery: [],
    } as unknown as PostT);
    const [materials, setMaterials] = useState<string[]>([]);
    const [gallery, setGallery] = useState<string[]>([]);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    // Fetch existing post
    useEffect(() => {
        if (id) {
            setIsEditing(true);
            (async () => {
                try {
                    setLoading(true);
                    const data = await getPostById(id);
                    setPost(data);
                    setMaterials(data.materials || []);
                    setGallery(data.gallery || []);
                } catch {
                    setErrorMessage("Error fetching post data.");
                } finally {
                    setLoading(false);
                    // setIsEditing(false);
                }
            })();
        }
        return () => {
            setIsEditing(false);
        };
    }, [id]);

    // Generic post-field updater
    const handlePostChange = (key: keyof PostT, value: any) => {
        setPost((p) => ({...p, [key]: value}));
    };

    // Submit handler
    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setErrorMessage(null);
        try {
            setLoading(true);
            const fullPost: PostT = {
                ...post,
                materials,
                gallery,
            };

            if (id) {
                await updatePost(user.login, token, fullPost);
                navigate(-1);
            } else {
                await addPost(user.login, token, fullPost);
                navigate("/profile");
            }
        } catch {
            setErrorMessage("Failed to save post. Please try again.");
        } finally {
            setLoading(false);
            setIsEditing(false);
        }
    };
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
            setGallery(gallery.filter((e) => e !== url));

        } catch (err) {
            console.error(err);
            // TODO: surface an error message if you want
        }
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files && Array.from(e.target.files);
        if (!files?.length) return;

        files.forEach(async (file) => {
            try {
                const formData = new FormData();
                formData.append("files", file);

                const res = await fetch(`${baseUrlBlog}/post/file/upload`, {
                    method: "POST",
                    body: formData,
                    headers: {Authorization: token},
                });
                if (!res.ok) {
                    console.warn(`Failed to upload ${file.name}`);
                    return;
                }

                const [url]: string[] = await res.json();
                setGallery((prev) => [...prev, url]);
            } catch (err) {
                console.error(`Error uploading ${file.name}:`, err);
            }
        });
    };


    return (
        <section className="post-details">
            <div
                className="position-relative mb-5"
                style={{boxShadow: "0 2px 8px rgba(0,0,0,0.3)"}}
            >
                <img
                    src={defaultPic}
                    alt="Header"
                    className="w-100"
                    style={{height: 200, objectFit: "cover"}}
                />
                <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{
                        background:
                            "linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.8))",
                    }}
                />
                <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
                    <h1 className="display-4 fw-bold mb-2">
                        {id ? "Edit Post" : "Create a New Post"}
                    </h1>
                    <p className="lead mb-3">
                        Provide the necessary information to publish your content.
                    </p>
                    <button
                        className="btn btn-outline-light btn-lg"
                        onClick={() => navigate(-1)}
                    >
                        Cancel
                    </button>
                </div>
            </div>

            <div className="container mb-5">
                {errorMessage && (
                    <div className="alert alert-danger text-center">
                        {errorMessage}
                    </div>
                )}

                {loading ? (
                    <p className="text-center">Loading...</p>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <PostField
                            label="Title"
                            value={post.title || ""}
                            placeholder="Enter the title..."
                            helpText="Example: 'Beautiful Vintage Vase'"
                            onChange={(_, v) => handlePostChange("title", v)}
                        />

                        <PostField
                            label="Description"
                            value={post.description || ""}
                            textarea
                            placeholder="Write a detailed description..."
                            helpText="Include interesting info about this item."
                            onChange={(_, v) => handlePostChange("description", v)}
                        />

                        <PostField
                            label="Category"
                            value={post.category}
                            options={categories.map((c) => c.cat)}
                            onChange={(_, v) => handlePostChange("category", v)}
                        />

                        <PostField
                            label="Creator"
                            value={post.creator || ""}
                            placeholder="Creator's name..."
                            onChange={(_, v) => handlePostChange("creator", v)}
                        />

                        <PostField
                            label="Shape"
                            value={post.shape || ""}
                            placeholder="Shape or form..."
                            onChange={(_, v) => handlePostChange("shape", v)}
                        />

                        <PostField
                            label="Provenance"
                            value={post.provenance || ""}
                            placeholder="Where does it come from?"
                            helpText="Any historical ownership or location data."
                            onChange={(_, v) => handlePostChange("provenance", v)}
                        />

                        <PostField
                            label="Dimensions"
                            value={post.dimensions || ""}
                            placeholder="e.g., 10x20 cm"
                            onChange={(_, v) => handlePostChange("dimensions", v)}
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
                                    value={post.century ?? ""}
                                    onChange={(e) =>
                                        handlePostChange("century", Number(e.target.value))
                                    }
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-bold">Materials</label>
                            <CustomMultiSelect
                                value={materials}
                                onChange={(sel) => {
                                    setMaterials(sel);
                                    handlePostChange("materials", sel);
                                }}
                                options={allMaterials}
                            />
                        </div>

                        {/*<div className="mb-3">*/}
                        {/*    <label className="form-label fw-bold">Gallery</label>*/}
                        {/*    <ImageUpload*/}
                        {/*        galleryUrls={gallery}*/}
                        {/*        onChange={(updated) => {*/}
                        {/*            setGallery(updated);*/}
                        {/*            handlePostChange("gallery", updated);*/}
                        {/*        }}*/}
                        {/*    />*/}
                        {/*</div>*/}

                        <div className="mb-3">
                            <label className="form-label fw-bold">Gallery</label>
                            <div className="p-3 border rounded bg-light text-center">
                                <label
                                    className="d-block p-4 border border-dashed rounded"
                                    style={{
                                        cursor: "pointer",
                                        // background: hover ? "#f8f9fa" : "transparent",
                                        transition: "background 0.3s",
                                    }}
                                    // onDragEnter={() => setHover(true)}
                                    // onDragLeave={() => setHover(false)}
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
                                    {gallery.map((url) => (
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
                                                // onClick={() => handleRemove(url)}
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                        <div className="text-center mt-5">
                            <button
                                type="submit"
                                className="btn btn-success btn-lg px-4 py-2"
                            >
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
