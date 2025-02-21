// Account.tsx
import {useState} from "react";
import {Button, Card, Col, Row, Tab, Tabs} from "react-bootstrap";
import Info from "./Info";
import Members from "./Members";

import {deleteUser} from "../../features/slices/userSlice";
import {useAppDispatch, useAppSelector} from "../../app/hooks";
import {deleteToken} from "../../features/slices/tokenSlice";
import PostTable1 from "./PostTable1";
import SettingsNew from "./SettingsNewComponent";

const Account = () => {
    const user = useAppSelector((state) => state.user.profile);
    const [logOut, setLogOut] = useState(false);
    const [activeKey, setActiveKey] = useState('posts');
    const dispatch = useAppDispatch();

    const confirmLogout = () => {
        dispatch(deleteUser());
        dispatch(deleteToken());
        setLogOut(false);
    };

    return (
        <div className="container py-5">
            <h2 className="text-center text-primary my-4">Account</h2>

            <Tabs
                id="account-tabs"
                activeKey={activeKey}
                onSelect={(k) => setActiveKey(k as string)}
                className="mb-3"
            >


                {user.roles.includes("MODERATOR") && (
                    <Tab eventKey="posts" title="All Posts">
                        <Card className="mb-4 shadow-sm">
                            <Card.Header className="bg-secondary text-white">All Posts</Card.Header>
                            <Card.Body>
                                <PostTable1/>
                            </Card.Body>
                        </Card>
                    </Tab>
                )}

                {user.roles.includes("ADMINISTRATOR") && (
                    <Tab eventKey="members" title="Members">
                        <Card className="mb-4 shadow-sm">
                            <Card.Header className="bg-secondary text-white">Members</Card.Header>
                            <Card.Body>
                                <Members/>
                            </Card.Body>
                        </Card>
                    </Tab>
                )}
                <Tab eventKey="info" title="Info">
                    <Card className="mb-4 shadow-sm">
                        <Card.Header className="bg-primary text-white">
                            Welcome, {user.firstName}
                        </Card.Header>
                        <Card.Body>
                            <Row>
                                <Col md={7}>
                                    <Info/>
                                </Col>
                                <Col md={{span: 4, offset: 1}}>
                                    <SettingsNew/>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Tab>
            </Tabs>

            <div className="text-center mt-4">
                <Button variant="danger" onClick={confirmLogout}>
                    Logout
                </Button>
            </div>
        </div>
    );
};

export default Account;
