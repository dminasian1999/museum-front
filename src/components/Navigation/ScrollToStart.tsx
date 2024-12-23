import React from 'react';
import {Fab, useScrollTrigger, Zoom} from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const ScrollToStart: React.FC = () => {
    const trigger = useScrollTrigger({
        disableHysteresis: false,
        threshold: 100,
    });


    return (
        <Zoom in={trigger}>
            <Fab onClick={() => window.scrollTo(0, 0)}
                 role="presentation"
                 sx={{position: 'fixed', bottom: 16, right: 16, cursor: 'pointer'}} color="error" size="small"
                 aria-label="scroll back to top">
                <KeyboardArrowUpIcon/>
            </Fab>
        </Zoom>
    );
};

export default ScrollToStart;
