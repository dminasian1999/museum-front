import React from 'react';
import Navigation from './Navigation/Navigation';

// export default function Header() {
//
//     return (
//         <header className={"shadow-lg  fixed-top bg-light position-sticky"}>
//
//             <div className={'mb-5'}>
//                 <Navigation/>
//             </div>
//
//
//         </header>
//     );}

const Header = () => {
    // const {userId} = useContext(MuzContext);

    return (
        <header className={"shadow-lg  fixed-top bg-light position-sticky"}>

            <div className={'mb-5'}>
                <Navigation/>
            </div>


        </header>
    );
};

export default Header;

