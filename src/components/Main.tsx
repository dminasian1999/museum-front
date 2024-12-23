import React from 'react';
import {navItems} from "../utils/constants";
import {Navigate, Route, Routes} from "react-router-dom";
import NavCollections from "./Paths/NavCollections";
import NavHome from "./Paths/NavHome";
import NavGallery from "./Paths/NavGallery";
import NavAboutUs from "./Paths/NavAboutUs";
import NavContactUs from "./Paths/NavContactUs";
import {useAppSelector} from "../app/hooks";
import Profile from "./Profile/Profile";
import PostDetails from "./Post/PostDetails";
import PostPage from "./Post/PostPage";
import Login from "./Guest/Login";
import Register from "./Guest/Register";
import SearchPMain from "./Search/SearchPMain";
import SearchPage from "./Search/SearchPage";

const Main = () => {
    const token = useAppSelector(state => state.token)

    return (
        <main>
    {/*<DashboardLayout>*/}
        <Routes>
            {[`/`, `/${navItems[0].route}`].map(path =>
                <Route key={path} path={path} element={<NavHome/>}/>)}
            {/*<Route path={`/${navItems[1].route}`} element={<SearchPage/>}/>*/}
            {/*<Route path={`/${navItems[1].route}/:id`} element={<PostPage/>}/>*/}
            <Route path={`/${navItems[1].route}`} element={<NavCollections/>}/>
            <Route path={`/${navItems[2].route}`} element={<NavGallery/>}/>
            <Route path={`/${navItems[3].route}`} element={<NavGallery/>}/>
            <Route path={`/${navItems[4].route}`} element={<NavAboutUs/>}/>
            <Route path={`/${navItems[5].route}`} element={<NavContactUs/>}/>

            <Route path={`/post/:id`} element={<PostPage/>}/>
            <Route path={`/search`} element={<SearchPage/>}/>
            <Route path={`/collections/:category`} element={<SearchPMain/>}/>
            {/*<Route path={`/post/new`} element={<PostDetails/>}/>*/}
            <Route path={`/post/details`} element={token ? <PostDetails/> : <Navigate to={'/login'}/> }></Route>
            <Route path={`/post/details/:id`} element={token ? <PostDetails/> : <Navigate to={'/login'}/> }></Route>


            <Route path={'/login'} element={token ? <Navigate to={'/profile'}/> : <Login/>}></Route>
            <Route path={'/register'} element={token ? <Navigate to={'/profile'}/> : <Register/>}></Route>

            {/*<Route path={'*'} element={<ErrorPage message={""}/>}/>*/}


            <Route path={'/profile'} element={token ? <Profile/> : <Navigate to={"/login"}/>}></Route>
            {/*<Route path="/profile" element={token ? <Profile /> : <Login onClose={() => {} }/>}/>*/}

        </Routes>

    {/*</DashboardLayout>*/}
        </main>

    )

}

export default Main;
