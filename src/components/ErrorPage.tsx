import React from 'react';

const ErrorPage = ({message}: { message: string }) => {
    return (
        <div className={`title text-center`}>
            <h1>Error</h1>
            <p>{message || 'Something went wrong.'}</p>
        </div>
    );
};

export default ErrorPage;
