import {createRoot} from 'react-dom/client';
import {Provider} from 'react-redux';
import {BrowserRouter} from 'react-router-dom';
import {store} from './app/store';
import '@fontsource-variable/roboto/wght.css';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import 'bootstrap/dist/css/bootstrap-reboot.min.css';
import './assets/css/style.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <Provider store={store}><App/></Provider>
    </BrowserRouter>
);
