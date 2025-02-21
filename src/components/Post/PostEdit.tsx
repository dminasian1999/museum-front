import React, {useContext, useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {addPost, getPostById, updatePost} from "../../features/api/postActions";
import {useAppSelector} from "../../app/hooks";
import PostField from "./PostField";
import {MuzContext} from "../../utils/context";
import {allMaterials, categories, defaultPic} from "../../utils/constants";
import {PostT} from "../../utils/types";
import CustomMultiSelect from "./CustomMultiSelect";
import ImageUpload from "./ImageUpload";

// EXAMPLE: You can use an icon library (e.g., Bootstrap Icons) if desired.
// import { BsCardText, BsCalendar3, BsLayers, BsImages } from "react-icons/bs";

const PostEdit: React.FC = () => {
    const {id = ""} = useParams();
    const navigate = useNavigate();
    const {setIsEditing} = useContext(MuzContext);
    const user = useAppSelector((state) => state.user.profile);
    const token = useAppSelector((state) => state.token);

    const [post, setPost] = useState({category: categories[0].cat} as PostT);
    const [materials, setMaterials] = useState<string[]>([]);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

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

        if (id) {
            fetchPost();
        }
        // Cleanup
        return () => setIsEditing(false);
    }, [id, setIsEditing]);

    const handlePostChange = (key: string, value: any) => {
        setPost((prev: any) => ({...prev, [key]: value}));
    };

    const handleSubmit = async (
        e: React.FormEvent | React.MouseEvent<HTMLButtonElement>
    ) => {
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
        } catch (error) {
            setErrorMessage("Failed to save post. Please try again.");
        }
    };

    return (
        <section className="post-details">
            {/* HEADER SECTION */}
            <div
                className="position-relative mb-5"
                style={{boxShadow: "0 2px 8px rgba(0,0,0,0.3)"}}
            >
                <img
                    src={defaultPic}
                    alt="Header"
                    className="w-100"
                    style={{height: "200px", objectFit: "cover"}}
                />
                <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{
                        background: "linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.8))",
                    }}
                />
                <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
                    <h1 className="display-4 fw-bold mb-2">
                        {id ? "Edit Post" : "Create a New Post"}
                    </h1>
                    <p className="lead mb-3">
                        Provide the necessary information to publish your content.
                    </p>
                    <button className="btn btn-primary btn-lg me-3" onClick={handleSubmit}>
                        Save Post
                    </button>
                    <button
                        className="btn btn-outline-light btn-lg"
                        onClick={() => navigate(-1)}
                    >
                        Cancel
                    </button>
                </div>
            </div>

            {/* FORM SECTION */}
            <div className="container mb-5">
                {errorMessage && (
                    <div className="alert alert-danger text-center">{errorMessage}</div>
                )}
                {loading ? (
                    <p className="text-center">Loading...</p>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="accordion" id="postAccordion">
                            {/* GENERAL INFO */}
                            <div className="accordion-item border-0 rounded mb-3">
                                <h2 className="accordion-header" id="generalInfoHeading">
                                    <button
                                        className="accordion-button fw-bold d-flex align-items-center gap-2"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#generalInfoCollapse"
                                        aria-expanded="true"
                                        aria-controls="generalInfoCollapse"
                                    >
                                        {/* <BsCardText /> */}
                                        General Information
                                    </button>
                                </h2>
                                <div
                                    id="generalInfoCollapse"
                                    className="accordion-collapse collapse show"
                                    aria-labelledby="generalInfoHeading"
                                    data-bs-parent="#postAccordion"
                                >
                                    <div className="accordion-body bg-light">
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
                                            options={categories.map((c: { cat: any; }) => c.cat)}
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

                                        {/* Optional inline Save button at the end of the panel */}
                                        <div className="text-end mt-3">
                                            <button
                                                className="btn btn-primary"
                                                type="button"
                                                onClick={handleSubmit}
                                            >
                                                Save Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* DATES */}
                            <div className="accordion-item border-0 rounded mb-3">
                                <h2 className="accordion-header" id="datesHeading">
                                    <button
                                        className="accordion-button collapsed fw-bold d-flex align-items-center gap-2"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#datesCollapse"
                                        aria-expanded="false"
                                        aria-controls="datesCollapse"
                                    >
                                        {/* <BsCalendar3 /> */}
                                        Dates
                                    </button>
                                </h2>
                                <div
                                    id="datesCollapse"
                                    className="accordion-collapse collapse"
                                    aria-labelledby="datesHeading"
                                    data-bs-parent="#postAccordion"
                                >
                                    <div className="accordion-body bg-light">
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
                                                    className="form-control" placeholder={"Century"}
                                                    value={post.century || 0}
                                                    onChange={(e) => handlePostChange("century", e.target.value)}
                                                />
                                            </div>
                                            <small className="text-muted">
                                                Enter a start and end date if applicable.
                                            </small>
                                        </div>
                                        <div className="text-end mt-3">
                                            <button
                                                className="btn btn-primary"
                                                type="button"
                                                onClick={handleSubmit}
                                            >
                                                Save Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* MATERIALS */}
                            <div className="accordion-item border-0 rounded mb-3">
                                <h2 className="accordion-header" id="materialsHeading">
                                    <button
                                        className="accordion-button collapsed fw-bold d-flex align-items-center gap-2"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#materialsCollapse"
                                        aria-expanded="false"
                                        aria-controls="materialsCollapse"
                                    >
                                        {/* <BsLayers /> */}
                                        Materials
                                    </button>
                                </h2>
                                <div
                                    id="materialsCollapse"
                                    className="accordion-collapse collapse"
                                    aria-labelledby="materialsHeading"
                                    data-bs-parent="#postAccordion"
                                >
                                    <div className="accordion-body bg-light">
                                        <label className="form-label fw-bold">Materials</label>
                                        <CustomMultiSelect
                                            value={materials}
                                            onChange={(selected: React.SetStateAction<string[]>) => {
                                                setMaterials(selected);
                                                handlePostChange("materials", selected);
                                            }}
                                            options={allMaterials}
                                        />
                                        <small className="text-muted d-block mt-1">
                                            Select one or more materials.
                                        </small>

                                        <div className="text-end mt-3">
                                            <button
                                                className="btn btn-primary"
                                                type="button"
                                                onClick={handleSubmit}
                                            >
                                                Save Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* GALLERY */}
                            <div className="accordion-item border-0 rounded mb-3">
                                <h2 className="accordion-header" id="galleryHeading">
                                    <button
                                        className="accordion-button collapsed fw-bold d-flex align-items-center gap-2"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#galleryCollapse"
                                        aria-expanded="false"
                                        aria-controls="galleryCollapse"
                                    >
                                        {/* <BsImages /> */}
                                        Gallery
                                    </button>
                                </h2>
                                <div
                                    id="galleryCollapse"
                                    className="accordion-collapse collapse"
                                    aria-labelledby="galleryHeading"
                                    data-bs-parent="#postAccordion"
                                >
                                    <div className="accordion-body bg-light">
                                        <ImageUpload
                                            gallery={post.gallery || []}
                                            onChange={(newGallery: any) =>
                                                handlePostChange("gallery", newGallery)
                                            }
                                        />
                                        <div className="text-end mt-3">
                                            <button
                                                className="btn btn-primary"
                                                type="button"
                                                onClick={handleSubmit}
                                            >
                                                Save Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* FINAL SAVE BUTTON */}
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
