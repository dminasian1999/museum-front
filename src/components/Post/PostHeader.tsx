import React, {useContext, useState} from 'react';
import {defaultPic} from "../../utils/constants";
import {MuzContext} from "../../utils/context";
import {useAppSelector} from "../../app/hooks";
import {deletePost} from "../../features/api/postActions";
import {PostT} from "../../utils/types";
import {useNavigate, useParams} from "react-router-dom";
import MuiModal from "../ModalMui";

const PostHeader = ({post}: { post: PostT }) => {
    const { isEditing, setIsEditing} = useContext(MuzContext);
    const user = useAppSelector((state) => state.user.profile);
    const token = useAppSelector((state) => state.token);
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [setErrorMessage] = useState<string | null>(null);
    const [ setLoading] = useState(true);
    const [modalData, setModalData] = useState({
        isOpen: false,
        title: "",
        message: "",
        onConfirm: () => {
        },
        onCancel: () => {
        },
    });
    const handleDelete = async () => {
        setModalData({
            isOpen: true,
            title: "Delete Confirmation",
            message: "Are you sure you want to delete this post?",
            onConfirm: async () => {
                // @ts-ignore
                setLoading(true);
                try {
                    await deletePost(id!, token);
                    navigate("/profile");
                } catch {
                    // @ts-ignore
                    setErrorMessage("Failed to delete the post");
                } finally {
                    // @ts-ignore
                    setLoading(false);
                }
            },
            onCancel: () => {
                setModalData({...modalData, isOpen: false});
            },
        });
    };
    const handleEdit = async () => {
        setIsEditing(true);
        navigate(`/post/details/${post.id}`)
    };


    return (
        <><MuiModal
            isOpen={modalData.isOpen}
            title={modalData.title}
            message={modalData.message}
            onConfirm={modalData.onConfirm}
            onCancel={modalData.onCancel}/>
            <div
                className="bg-img pt-4"
                style={{
                    height: "400px",
                    backgroundImage: `url(${defaultPic})`,
                    filter: "brightness(60%)",
                }}
            >

                {token && user.roles.includes("MODERATOR") && (
                    <div className="d-flex justify-content-between align-items-center px-5">
                        <div>
                            <div className="btn btn-light btn-lg me-2"
                                onClick={handleEdit}
                            >

                                {isEditing ? "Cancel" : "Edit"}
                            </div>
                            <button className="btn btn-danger btn-lg" onClick={handleDelete}>
                                Delete
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default PostHeader;
