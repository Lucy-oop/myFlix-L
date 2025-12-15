import React, { useState } from 'react'
import './Login.css';
import logo from '../../assets/logo.png';
import { login, signup } from '../../firebase'
import netflix_spinner from '../../assets/netflix_spinner.gif';


const Login = () => {
    const [signState, setSignState] = useState("Sign In");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);


    const user_auth = async (event) => { /* function for user authentication */
        event.preventDefault(); /* prevent default form submission behavior */
        setLoading(true); /* set loading to true to show spinner */

        if (signState === "Sign In") {
            await login(email, password);
        } else {
            await signup(name, email, password);
        }
        setLoading(false); /* set loading to false to hide spinner */
    }


    return (

        loading ? <div className='login-spinner'>
            <img src={netflix_spinner} alt="" />
        </div> :
            <div className='login'>
                <img src={logo} className='login-logo' alt="" />
                <p className="login-disclaimer">
                    This is a <strong>Netflix-style UI clone</strong> for learning only.
                    Not affiliated with Netflix. Please don&apos;t use your real Netflix password.
                </p>
                <div className='login-form'>
                    <h1>{signState}</h1>
                    <form>

                        {signState === 'Sign Up' ?
                            <input value={name} onChange={(e) => { setName(e.target.value) }}
                                type='text' placeholder='Your name' /> :
                            <></>}

                        <input type="email" onChange={(e) => { setEmail(e.target.value) }} placeholder='Email' />
                        <input type="password" onChange={(e) => { setPassword(e.target.value) }} placeholder='Password' />
                        <button onClick={user_auth} type='submit'>{signState}</button>
                        <div className='form-help'>
                            <div className='remember'>
                                <input type="checkbox" />
                                <label htmlFor="">Remember Me</label>
                            </div>
                            <p>Need Help?</p>
                        </div>
                    </form>

                    <div className='form-switch'>

                        {signState === 'Sign In' ?
                            <p>New to Netflix?<span onClick={() => {
                                setSignState("Sign Up")
                            }}>Sign Up Now</span></p> :
                            <p>Already have account?<span onClick={() => {
                                setSignState("Sign In")
                            }}>Sign In Now</span></p>
                        }


                    </div>
                </div>
            </div>
    )
}
export default Login;
