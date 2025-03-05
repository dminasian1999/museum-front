import React from 'react';
import {navItems} from "../utils/constants";
import {Navigate, Route, Routes} from "react-router-dom";
import NavCollections from "./Paths/NavCollections";
import NavHome from "./Paths/NavHome";
import NavAboutUs from "./Paths/NavAboutUs";
import NavContactUs from "./Paths/NavContactUs";
import {useAppSelector} from "../app/hooks";
import PostPage from "./Post/PostPage";
import Login from "./Guest/Login";
import Register from "./Guest/Register";
import SearchPMain from "./Search/SearchPMain";
import Account from "./Profile/Account";
import PostEdit from "./Post/PostEdit";
import PrivacyPolicy from "./PrivacyPolicy";
import TermsOfService from "./TermsOfService";
import Faqs from "./Faqs";
import SearchPage from "./Search/SearchPage";
import NavEvents from "./Paths/NavEvents";
import ErrorPage from './ErrorPage';

const Main = () => {
    const token = useAppSelector(state => state.token)

    return (
        <main>
            {/*<DashboardLayout>*/}
            <Routes>
                {[`/`, `/${navItems[0].route}`].map(path =>
                    <Route key={path} path={path} element={<NavHome/>}/>)}
                <Route path={`/${navItems[1].route}`} element={<SearchPage/>}/>
                <Route path={`/${navItems[2].route}`} element={<NavCollections/>}/>
                <Route path={`/${navItems[3].route}`} element={<NavEvents/>}/>
                <Route path={`/${navItems[4].route}`} element={<NavAboutUs/>}/>
                <Route path={`/${navItems[5].route}`} element={<NavContactUs/>}/>


                <Route path={`/post/:id`} element={<PostPage/>}/>
                <Route path={`/collections/:category`} element={<SearchPMain/>}/>
                {/*<Route path={`/post/new`} element={<PostDetails/>}/>*/}
                {/*<Route path={`/post/details`} element={token ? <PostDetails/> : <Navigate to={'/login'}/>}></Route>*/}
                {/*<Route path={`/post/details/:id`} element={token ? <PostDetails/> : <Navigate to={'/login'}/>}></Route>*/}


                <Route path={'/login'} element={token ? <Navigate to={'/profile'}/> : <Login/>}></Route>
                <Route path={'/register'} element={token ? <Navigate to={'/profile'}/> : <Register/>}></Route>

                <Route path={'*'} element={<ErrorPage message={""}/>}/>
                {[`/post/edit`, `/post/edit/:id`].map(path =>
                    // <Route key={path} path={path} element={<CrBlog/>}/>)}
                    <Route key={path}
                           path={path}
                           element={<PostEdit/>}/>)}

                <Route path={'/profile'} element={token ? <Account/> : <Navigate to={"/login"}/>}></Route>
                {/*<Route path="/profile" element={token ? <Profile /> : <Login onClose={() => {} }/>}/>*/}
                <Route path={`/privacy`} element={<PrivacyPolicy/>}/>
                <Route path={`/terms`} element={<TermsOfService/>}/>
                <Route path={`/faqs`} element={<Faqs/>}/>

            </Routes>

            {/*</DashboardLayout>*/}
        </main>

    )

}

export default Main;
