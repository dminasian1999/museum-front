import {Link} from "react-router-dom";

export default function PrivacyPolicy() {
    return <article className="reading section">
        <h1>Privacy policy</h1>
        <p>You can browse the collections and visitor information without creating an account.</p>
        <h2>Accounts and comments</h2>
        <p>When you register, the museum uses your name, email address and password to create your account. The server stores a password hash. The site uses your sign-in details to authenticate changes to your profile and comments.</p>
        <p>Comments appear publicly with the name on the account at the time of posting. Please keep personal information out of your messages.</p>
        <h2>On your device</h2>
        <p>The site remembers your light or dark appearance preference in this browser. Your signed-in account is held in memory until you sign out, refresh or close the page.</p>
        <h2>Other services</h2>
        <p>The contact page loads a map from OpenStreetMap. The virtual tour loads from Matterport when you start it. These providers receive technical information such as your IP address when their content loads.</p>
        <p>The contact form opens your own email app. The museum receives your email address and message when you send the draft.</p>
        <h2>Your information</h2>
        <p>You can edit your profile and change your password in your account. <Link to="/contact">Contact the museum</Link> with questions about your information.</p>
    </article>;
}
